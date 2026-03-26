import fs from 'fs';
import path from 'path';

const filePath = path.resolve('./generatedProducts.ts');

const marker = 'export const mockProducts: CategoryProducts = ';
const raw = fs.readFileSync(filePath, 'utf8');
const markerIndex = raw.indexOf(marker);

if (markerIndex === -1) {
  throw new Error('Unable to locate mockProducts export in generatedProducts.ts');
}

const prefix = raw.slice(0, markerIndex);
const remainder = raw.slice(markerIndex + marker.length);
const closingIndex = remainder.lastIndexOf('};');

if (closingIndex === -1) {
  throw new Error('Unable to locate closing syntax for mockProducts object.');
}

const objectLiteral = remainder.slice(0, closingIndex + 1);
const mockProducts = Function(`"use strict"; return (${objectLiteral});`)();

const randomChoice = (values) => values[Math.floor(Math.random() * values.length)];
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomAvailability = () => Math.random() < 0.7;

const SKU_BASE = 0;
let skuCounter = 1;

const generateSKU = () => {
  return String(SKU_BASE + skuCounter++);
};

const toTitleCase = (value) =>
  value
    .toLowerCase()
    .replace(/\b\w/g, (match) => match.toUpperCase());

const formatColorForImage = (color) =>
  toTitleCase(color)
    .replace(/[^A-Za-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

Object.values(mockProducts).forEach((products) => {
  products.forEach((product) => {
    // Fallback to a single empty string if lists are missing or empty
    const colors = product.colorList && product.colorList.length > 0 ? product.colorList : [''];
    const sizes = product.sizeList && product.sizeList.length > 0 ? product.sizeList : [''];
    const widths = product.shoeWidthList && product.shoeWidthList.length > 0 ? product.shoeWidthList : [''];
    const hands = product.hand && product.hand.length > 0 ? product.hand : [''];
    const lofts = product.loft && product.loft.length > 0 ? product.loft : [''];
    const flexes = product.flex && product.flex.length > 0 ? product.flex : [''];
    const lengths = product.length && product.length.length > 0 ? product.length : [''];
    const amounts = product.amount && product.amount.length > 0 ? product.amount : [''];
    const flavors = product.flavor && product.flavor.length > 0 ? product.flavor : [''];
    const forms = product.form && product.form.length > 0 ? product.form : [''];

    const maxPrice = Math.max(...product.offerPriceRange);

    const variants = [];

    colors.forEach((color) => {
      sizes.forEach((size) => {
        widths.forEach((width) => {
          hands.forEach((hand) => {
            lofts.forEach((loft) => {
              flexes.forEach((flex) => {
                lengths.forEach((length) => {
                  amounts.forEach((amount) => {
                    flavors.forEach((flavor) => {
                      forms.forEach((form) => {
                        const formattedColor = color ? `_${formatColorForImage(color)}` : '';

                        const variant = {
                          sku: generateSKU(),
                          image: `https://dks.scene7.com/is/image/dkscdn/${product.eCode}${formattedColor}/?hei=300&wid=300&op_sharpen=1`,
                          listPrice: maxPrice,
                          offerPrice: randomChoice(product.offerPriceRange),
                          inventory: randomInt(0, 30),
                          shippingAvailable: randomAvailability(),
                          pickupAvailable: randomAvailability(),
                          samedaydeliveryAvailable: randomAvailability()
                        };

                        // Only add attributes if they are not empty
                        if (color) variant.color = color;
                        if (size) variant.size = size;
                        if (width) variant.shoeWidth = width;
                        if (hand) variant.hand = hand;
                        if (loft) variant.loft = loft;
                        if (flex) variant.flex = flex;
                        if (length) variant.length = length;
                        if (amount) variant.amount = amount;
                        if (flavor) variant.flavor = flavor;
                        if (form) variant.form = form;

                        variants.push(variant);
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });

    product.variants = variants;
  });
});

const updatedContent = `${prefix}${marker}${JSON.stringify(mockProducts, null, 2)};\n`;

fs.writeFileSync(filePath, updatedContent, 'utf8');

console.log(`Updated variants for all products. Total SKUs: ${skuCounter - 1}`);

