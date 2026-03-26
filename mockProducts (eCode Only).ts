import puppeteer from 'puppeteer';
import fs from 'fs/promises';

// --- CONFIGURATION ---
const BASE_URL = 'https://caddyshack.dcsg.com/secure/products/';
const INPUT_FILE = 'eCodes.json';
const OUTPUT_FILE = 'generatedProducts.ts';

// Helper to pause execution (for manual login)
const wait = (ms) => new Promise(res => setTimeout(res, ms));

/**
 * Clicks a tab, scrapes the attributes revealed by it, and returns the raw key-value pairs.
 * Handles pagination by clicking through all pages if they exist.
 * @param {puppeteer.Page} page - The current Puppeteer page object.
 * @param {string} tabSelector - The CSS selector for the tab to click.
 * @param {number} nameIndex - The column index for the attribute Name (e.g., 0 or 1).
 * @param {number} valueIndex - The column index for the attribute Value (e.g., 3).
 * @returns {Array<{name: string, value: string}>} Array of scraped attributes from all pages.
 */
async function scrapeAttributesAfterClick(page, tabSelector, nameIndex, valueIndex) {
    // Selector for the rows within the MuiTableBody
    const ATTRIBUTE_ROW_SELECTOR = '.MuiTableBody-root .MuiTableRow-root.css-4w7lsa';
    // Common selectors for Material-UI pagination next button
    const NEXT_PAGE_SELECTORS = [
        'button[aria-label="Go to next page"]',
        'button[aria-label="Next page"]',
        '.MuiIconButton-root[aria-label*="next" i]',
        '.MuiIconButton-root[aria-label*="Next" i]',
        'button[title*="next" i]',
        'button[title*="Next" i]'
    ];

    try {
        // 1. Wait for and click the tab button
        await page.waitForSelector(tabSelector, { timeout: 5000 });
        await page.click(tabSelector);

        // 2. Wait for the content to load and appear
        await page.waitForSelector(ATTRIBUTE_ROW_SELECTOR, { timeout: 5000 });
        await wait(500);

        let allAttributes = [];
        let pageNumber = 1;
        let hasNextPage = true;

        // 3. Loop through all pages
        while (hasNextPage) {
            // Scrape the current page
            const pageAttributes = await page.evaluate((rowSelector, nameIndex, valueIndex) => {
                const rows = Array.from(document.querySelectorAll(rowSelector));
                const tabAttributes = [];

                for (const row of rows) {
                    const cells = Array.from(row.querySelectorAll('td'));
                    const nameCell = cells[nameIndex];
                    const valueCell = cells[valueIndex];

                    // Ensure both name and value cells exist
                    if (nameCell && valueCell) {
                        tabAttributes.push({
                            name: nameCell.innerText.trim(),
                            value: valueCell.innerText.trim()
                        });
                    }
                }
                return tabAttributes;
            }, ATTRIBUTE_ROW_SELECTOR, nameIndex, valueIndex);

            allAttributes.push(...pageAttributes);
            console.log(`   -> Page ${pageNumber}: Scraped ${pageAttributes.length} attributes.`);

            // 4. Check if there's a next page button and if it's enabled
            hasNextPage = false;
            for (const nextSelector of NEXT_PAGE_SELECTORS) {
                try {
                    const nextButton = await page.$(nextSelector);
                    if (nextButton) {
                        // Check if the button is disabled (no more pages)
                        const isDisabled = await page.evaluate((selector) => {
                            const btn = document.querySelector(selector);
                            return btn ? btn.disabled || btn.getAttribute('aria-disabled') === 'true' : true;
                        }, nextSelector);

                        if (!isDisabled) {
                            hasNextPage = true;
                            await nextButton.click();
                            await wait(500); // Wait for the next page to load
                            // Wait for the table to update
                            await page.waitForSelector(ATTRIBUTE_ROW_SELECTOR, { timeout: 5000 });
                            await wait(300); // Additional wait for content to stabilize
                            pageNumber++;
                            break; // Found and clicked next button, exit selector loop
                        }
                    }
                } catch (err) {
                    // This selector didn't work, try the next one
                    continue;
                }
            }

            // If no next button was found or all were disabled, we're done
            if (!hasNextPage) {
                break;
            }
        }

        console.log(`   -> Clicked ${tabSelector}. Total scraped: ${allAttributes.length} attributes from ${pageNumber} page(s).`);
        return allAttributes;

    } catch (error) {
        console.warn(`   ⚠️ Warning: Could not click tab ${tabSelector} or scrape content. Skipping. Error: ${error.message}`);
        return [];
    }
}

/**
 * Scrapes color names from the Color Faceout Pinning tab.
 * This tab contains mat-select-trigger elements with color names.
 * @param {puppeteer.Page} page - The current Puppeteer page object.
 * @returns {Array<string>} Array of color names.
 */
async function scrapeColorListFromTable(page) {
    // Selector for the color selections container
    const COLOR_CONTAINER_SELECTOR = '.color-selections-container';
    // Selector for mat-select-trigger elements containing color names
    const COLOR_TRIGGER_SELECTOR = 'mat-select-trigger';

    try {
        // Wait for the color container to appear after the tab is clicked
        await page.waitForSelector(COLOR_CONTAINER_SELECTOR, { timeout: 5000 });
        await wait(500);

        // Scrape the color names from mat-select-trigger elements
        const colorList = await page.evaluate((containerSelector, triggerSelector) => {
            const container = document.querySelector(containerSelector);
            if (!container) return [];

            const triggers = Array.from(container.querySelectorAll(triggerSelector));
            const colors = [];

            for (const trigger of triggers) {
                // Get the full text content of the mat-select-trigger element
                let fullText = trigger.innerText.trim();

                // Remove the text content of the swatch image's alt attribute (if present)
                const img = trigger.querySelector('img');
                if (img && img.alt) {
                    // Remove the alt text from the full text
                    fullText = fullText.replace(img.alt, '').trim();
                }

                // Clean up any extra whitespace
                const colorName = fullText.trim();

                // Only add non-empty color names
                if (colorName && colorName.length > 0) {
                    colors.push(colorName);
                }
            }
            return colors;
        }, COLOR_CONTAINER_SELECTOR, COLOR_TRIGGER_SELECTOR);

        console.log(`   -> Scraped ${colorList.length} colors from Color Faceout Pinning tab.`);
        return colorList;

    } catch (error) {
        console.warn(`   ⚠️ Warning: Could not scrape colors from Color Faceout Pinning tab. Error: ${error.message}`);
        return [];
    }
}

async function runScraper() {
    console.log('🚀 Starting Bot...');

    // 1. Load the eCodes
    let eCodesData;
    try {
        const rawData = await fs.readFile(INPUT_FILE, 'utf-8');
        eCodesData = JSON.parse(rawData);
        console.log(`✅ Loaded ${eCodesData.length} categories from ${INPUT_FILE}`);
    } catch (error) {
        console.error(`❌ Error reading ${INPUT_FILE}:`, error.message);
        return;
    }

    // 2. Launch Browser
    const browser = await puppeteer.launch({
        headless: false, // Set to false so you can see the browser and login
        defaultViewport: null,
        args: ['--start-maximized']
    });
    const page = await browser.newPage();

    // 3. Login Phase
    console.log('\n⚠️  ACTION REQUIRED: Please log in to the internal tool in the browser window.');
    console.log('   Navigating to base URL...');

    // Go to a generic page to trigger login prompt
    await page.goto('https://caddyshack.dcsg.com/secure/', { waitUntil: 'networkidle2' });

    // Wait for user to confirm they are logged in
    console.log('⏳ Waiting 30 seconds for you to log in manually...');
    await wait(30000); // Increased wait time for login
    console.log('✅ Resuming scraper (assuming login is complete)...');

    const finalOutput = {};

    // =========================================================================
    // 🛠️ TAB & ATTRIBUTE CONFIGURATION
    // The order is CRITICAL for prioritization: Defining (4) MUST be scraped after Descriptive (3).
    // =========================================================================
    const TAB_CONFIG = [
        {
            selector: '.MuiButtonBase-root:nth-of-type(3)', // Descriptive Attributes
            nameIndex: 0,
            valueIndex: 3
        },
        {
            selector: '.MuiButtonBase-root:nth-of-type(4)', // Defining Attributes
            nameIndex: 1,
            valueIndex: 3
        }
    ];

    const UNIVERSAL_ATTRIBUTES: Record<string, string> = {
        // Label in internal tool -> key name in JSON
        'Brand': 'brand',
        'Gender': 'gender',
        'Product Type': 'productType',
        'Activity': 'activity',
        'Features Overlay': 'badge',
        'Bazaar voie rating count override': 'rating',
        'Review Count': 'reviewCount',
        'Shoe Size': 'sizeList',
        'Shoe Width': 'shoeWidthList',
        // Running specific
        'Running Type': 'runningType',
        'Surface Type': 'surfaceType',
        'Cushioning': 'cushioning',
        'Footwear Features': 'footwearFeatures',
        // Golf specific
        'Hand': 'hand',
        'Loft': 'loft',
        'Flex': 'flex',
        'Hybrid Type': 'hybridType',
        'Iron Quantity': 'ironQuantity',
        'Iron Shaft Material': 'ironShaftMaterial',
        'Golf Iron Type': 'golfIronType',
        'Wedge Type': 'wedgeType',
        'Wedge Bounce': 'wedgeBounce',
        'Putter Type': 'putterType',
        'Putter Counterbalanced': 'putterCounterbalanced',
        'Length': 'length',
        'Amount': 'amount',
        'Golf Ball Type': 'golfBallType',
        'Construction': 'construction',
        // Nutrition specific
        'Form': 'form',
        'Flavor': 'flavor',
        'Diet & Nutrition': 'dietAndNutrition',
    };
    // =========================================================================

    // 4. Iterate Categories
    for (const categoryGroup of eCodesData) {
        const categoryName = categoryGroup.category; // e.g., "Men's Running Shoes"
        const codes = categoryGroup.codes;

        console.log(`\n📂 Processing Category: ${categoryName}`);
        finalOutput[categoryName] = [];

        // Iterate Codes
        for (const eCode of codes) {
            const productUrl = `${BASE_URL}${eCode}`;
            console.log(`   -> Scraping: ${eCode}`);

            try {
                await page.goto(productUrl, { waitUntil: 'domcontentloaded' });

                // ***************************************************************
                // FIX 1: Wait explicitly for the product name element to ensure 
                // the base page is fully rendered before running the extraction logic.
                // ***************************************************************

                // --- UPDATED SELECTOR FOR PRODUCT NAME ---
                const productTitleSelector = '.product-view-column:nth-of-type(1) div:nth-of-type(3) p.form-value';
                // --- SELECTOR FOR PRICE RANGE ---
                const offerPriceRangeSelector = '.product-view-column:nth-of-type(2) div:nth-of-type(4) p.form-value';

                await page.waitForSelector(productTitleSelector, { timeout: 15000 });
                console.log(`   -> Base page loaded and key element found for ${eCode}.`);

                // ***************************************************************
                // FIX 2: Click, Scrape, and Consolidate Attributes Immediately
                // ***************************************************************
                let allAttributes = [];

                // 1. Click Color Faceout Pinning tab and scrape colors from the table
                await page.click('.MuiButtonBase-root:nth-of-type(2)');
                const colorList = await scrapeColorListFromTable(page);

                // 2. Scrape Descriptive and Defining Attributes
                for (const config of TAB_CONFIG) {
                    const attributesFromTab = await scrapeAttributesAfterClick(page, config.selector, config.nameIndex, config.valueIndex);
                    allAttributes.push(...attributesFromTab);
                }

                // --- DATA EXTRACTION LOGIC (Now using the pre-scraped allAttributes array) ---
                // We pass allAttributes and colorList into the page.evaluate function to run the final mapping logic
                const productData = await page.evaluate((eCode, productTitleSelector, offerPriceRangeSelector, attributes, colors, attributeMapping) => {
                    // Helper to safely get text
                    const getText = (selector) => document.querySelector(selector)?.innerText?.trim() || '';

                    /**
                     * Parses price string into an array of numbers [min, max].
                     */
                    const parsePriceRange = (priceString) => {
                        if (!priceString) return [0, 0];
                        const cleanString = priceString.replace(/[$,]/g, '').trim();
                        const parts = cleanString.split(' - ').map(part => parseFloat(part));

                        if (parts.length === 2) { return [parts[0] || 0, parts[1] || 0]; }
                        if (parts.length === 1) { const singlePrice = parts[0] || 0; return [singlePrice, singlePrice]; }
                        return [0, 0];
                    };

                    /**
                     * Helper to clean color names for the Scene7 URL format.
                     */
                    const cleanColorName = (name) => {
                        return name.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_');
                    };

                    // --- Extraction Logic ---
                    const rawPriceText = getText(offerPriceRangeSelector);
                    const priceRange = parsePriceRange(rawPriceText);
                    const colorList = colors || [];
                    const colorSwatchAsset = colorList.map(colorName => {
                        const cleanedName = cleanColorName(colorName);
                        return `https://dks.scene7.com/is/image/dkscdn/${eCode}_${cleanedName}_swatch`;
                    });

                    // Define the basic product object with an index signature for dynamic collection
                    const product: any = {
                        eCode: eCode,
                        name: getText(productTitleSelector),
                        offerPriceRange: priceRange,
                        sale: priceRange[0] !== priceRange[1],
                        defaultImage: '../assets/placeholder.svg',
                        colorList: colorList,
                        colorSwatchAsset: colorSwatchAsset,
                        promoMsg: '',
                        variants: []
                    };

                    /**
                     * New Universal Collection Logic:
                     * Groups all attributes found in the tables and applies them to the product
                     * object if they exist in our attributeMapping.
                     */
                    attributes.forEach(attr => {
                        const key = attributeMapping[attr.name];
                        if (!key) return; // Skip attributes we don't care about

                        const rawValue = attr.value;

                        // Handle special mapping for different field types
                        if (key === 'rating') {
                            product.rating = parseFloat(rawValue) || 0;
                        } else if (key === 'reviewCount') {
                            product.reviewCount = parseInt(rawValue) || 0;
                        } else if (['sizeList', 'shoeWidthList', 'loft', 'flex', 'hand', 'length'].includes(key)) {
                            // These are usually comma-separated lists in the internal tool
                            product[key] = rawValue.split(',').map((s: string) => s.trim()).filter((s: string) => s);
                        } else if (Array.isArray(product[key])) {
                            // If it's already an array (like activity), push the value
                            if (!product[key].includes(rawValue)) {
                                product[key].push(rawValue);
                            }
                        } else if ([
                            'activity', 'runningType', 'surfaceType', 'cushioning', 'productType', 'gender', 'footwearFeatures',
                            'hybridType', 'ironQuantity', 'ironShaftMaterial', 'golfIronType', 'wedgeType', 'wedgeBounce',
                            'putterType', 'putterCounterbalanced', 'amount', 'golfBallType', 'construction',
                            'form', 'flavor', 'dietAndNutrition'
                        ].includes(key)) {
                            // Initialize as array for multi-value types
                            product[key] = [rawValue];
                        } else {
                            // Default string value (takes the latest found if multiple exist)
                            product[key] = rawValue;
                        }
                    });

                    return product;
                }, eCode, productTitleSelector, offerPriceRangeSelector, allAttributes, colorList, UNIVERSAL_ATTRIBUTES); // PASS UNIVERSAL_ATTRIBUTES HERE!

                // --- LOG THE SCRAPED DATA ---
                console.log(`   ✅ Data scraped for ${eCode}:`, productData);

                // Push to category array
                finalOutput[categoryName].push(productData);

            } catch (err) {
                console.error(`   ❌ Failed to scrape ${eCode}: ${err.message}`);
                // Push a placeholder so the code doesn't break
                finalOutput[categoryName].push({ eCode, name: "ERROR_SCRAPING" });
            }

            // Be polite to the server
            await wait(1000);
        }
    }

    // 5. Generate TypeScript File
    await generateTSFile(finalOutput);

    await browser.close();
    console.log('\n🎉 Done! Check generatedProducts.ts');
}

async function generateTSFile(data) {
    const fileContent = `
export interface Product {                                                                          
    eCode: string;                                                                                       
    name: string;                                                                                                                                                                
    brand: string;    
    offerPriceRange: number[];
    sale: boolean;                                                                                                                                                                                                                                                                                 
    defaultImage: string;
    colorList?: string[];
    sizeList?: string[];
    shoeWidthList?: string[];                                                  
    colorSwatchAsset?: string[];
    rating?: number;
    reviewCount?: number;   
    badge?: string;     
    promoMsg?: string;
    runningType?: string[];
    activity?: string[];
    surfaceType?: string[];
    cushioning?: string[];
    productType?: string[];
    gender?: string[];
    footwearFeatures?: string[];
    // Golf specific
    hand?: string[];
    loft?: string[];
    flex?: string[];
    hybridType?: string[];
    ironQuantity?: string[];
    ironShaftMaterial?: string[];
    golfIronType?: string[];
    wedgeType?: string[];
    wedgeBounce?: string[];
    putterType?: string[];
    putterCounterbalanced?: string[];
    length?: string[];
    amount?: string[];
    golfBallType?: string[];
    construction?: string[];
    // Nutrition specific
    form?: string[];
    flavor?: string[];
    dietAndNutrition?: string[];
    variants: any[];
}                                                                                                   

export type CategoryProducts = { [category: string]: Product[] };                                   

export const mockProducts: CategoryProducts = ${JSON.stringify(data, null, 2)};
  `;

    await fs.writeFile(OUTPUT_FILE, fileContent);
}

runScraper();