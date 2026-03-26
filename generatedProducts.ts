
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

export const mockProducts: CategoryProducts = {
  "Golf": [
    {
      "eCode": "23CWYMCG24MXDRVCYDRV",
      "name": "Callaway Paradym Ai Smoke MAX Driver",
      "offerPriceRange": [
        399.99,
        399.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "1",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "2",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "3",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "4",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "5",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 26,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "6",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "7",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "8",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 10,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "9",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "10",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 2,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "11",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "12",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "13",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "14",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 3,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "15",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 17,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "16",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "17",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "18",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 17,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.6796,
      "reviewCount": 412,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°",
        "12.0°"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "20TYMMSM2MXDRVRKRDRV",
      "name": "TaylorMade SIM2 Max Driver",
      "offerPriceRange": [
        349.99,
        349.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "19",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXDRVRKRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "20",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXDRVRKRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "21",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXDRVRKRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 29,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "22",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXDRVRKRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "23",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXDRVRKRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "24",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXDRVRKRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "25",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXDRVRKRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "26",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXDRVRKRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.7689,
      "reviewCount": 1497,
      "badge": "TopSeller",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex"
      ]
    },
    {
      "eCode": "22PNGMG430MXDRLTCDRV",
      "name": "PING G430 MAX Driver",
      "offerPriceRange": [
        419,
        649
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "27",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 16,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Tour Flex"
        },
        {
          "sku": "28",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "29",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "30",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 13,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "31",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 21,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Tour Flex"
        },
        {
          "sku": "32",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "33",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 16,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "34",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "35",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 14,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Tour Flex"
        },
        {
          "sku": "36",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "37",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "38",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "39",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Tour Flex"
        },
        {
          "sku": "40",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "41",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "42",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 0,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "43",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Tour Flex"
        },
        {
          "sku": "44",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 12,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "45",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "46",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 11,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "47",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 18,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Tour Flex"
        },
        {
          "sku": "48",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "49",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "50",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430MXDRLTCDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 419,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "PING",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.7358,
      "reviewCount": 159,
      "badge": "TopSeller",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°",
        "12.0°"
      ],
      "flex": [
        "Tour Flex",
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "23CWYMCG24MXDRVCYDRV",
      "name": "Callaway Paradym Ai Smoke MAX Driver",
      "offerPriceRange": [
        399.99,
        399.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "51",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 29,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "52",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 1,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "53",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "54",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "55",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "56",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "57",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 19,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "58",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "59",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 17,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "60",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "61",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 26,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "62",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "63",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 21,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "64",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 26,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "65",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "66",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 8,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "67",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "68",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24MXDRVCYDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 399.99,
          "offerPrice": 399.99,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.6796,
      "reviewCount": 412,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°",
        "12.0°"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "25PINMGOLFG440KDVRKFQ",
      "name": "PING G440 K Driver",
      "offerPriceRange": [
        649,
        649
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "69",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "70",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "71",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "72",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "73",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 22,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "74",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "75",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 29,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "76",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "77",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 10,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "78",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "79",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "80",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "81",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "82",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 22,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "83",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 18,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "84",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "85",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "86",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "87",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "88",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "89",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 7,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "90",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "91",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "92",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PINMGOLFG440KDVRKFQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 4,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "PING",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 19,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°",
        "12.0°"
      ],
      "flex": [
        "Extra Stiff Flex",
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "23CBRMDRKSPDXDRVLDRV",
      "name": "Cobra DARKSPEED X Driver",
      "offerPriceRange": [
        299.99,
        299.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "93",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CBRMDRKSPDXDRVLDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 18,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "94",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CBRMDRKSPDXDRVLDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "95",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CBRMDRKSPDXDRVLDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "96",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CBRMDRKSPDXDRVLDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 28,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "97",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CBRMDRKSPDXDRVLDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "98",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CBRMDRKSPDXDRVLDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 12,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Cobra",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.6125,
      "reviewCount": 80,
      "hand": [
        "Right Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "25CALMGOLFQNTMTDMXJHS",
      "name": "Callaway Quantum Triple Diamond Max Driver",
      "offerPriceRange": [
        699.99,
        699.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "99",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMTDMXJHS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 699.99,
          "offerPrice": 699.99,
          "inventory": 26,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "100",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMTDMXJHS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 699.99,
          "offerPrice": 699.99,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "101",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMTDMXJHS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 699.99,
          "offerPrice": 699.99,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "102",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMTDMXJHS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 699.99,
          "offerPrice": 699.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "103",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMTDMXJHS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 699.99,
          "offerPrice": 699.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "104",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMTDMXJHS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 699.99,
          "offerPrice": 699.99,
          "inventory": 13,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "105",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMTDMXJHS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 699.99,
          "offerPrice": 699.99,
          "inventory": 28,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "106",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMTDMXJHS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 699.99,
          "offerPrice": 699.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.9487,
      "reviewCount": 39,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°"
      ],
      "flex": [
        "Extra Stiff Flex",
        "Stiff Flex"
      ]
    },
    {
      "eCode": "25TAYMGOLFQ4DMXDVRZRS",
      "name": "TaylorMade Qi4D MAX Driver",
      "offerPriceRange": [
        649.99,
        649.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "107",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 12,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "108",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "109",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "110",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 28,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "111",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 16,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "112",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "113",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "114",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 30,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "115",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 3,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "116",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "117",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "118",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 27,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "119",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "120",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 0,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "121",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 1,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "122",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "123",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "124",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DMXDVRZRS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.8947,
      "reviewCount": 38,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°",
        "12.0°"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "24CBRMDSDPTMXKDVRDRV",
      "name": "Cobra DS-ADAPT MAX K Driver",
      "offerPriceRange": [
        349,
        349
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "125",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "126",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 20,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "127",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 9,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "128",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "129",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 29,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "130",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 29,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "131",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 1,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "132",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 28,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "133",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "134",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "135",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "136",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "137",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "138",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 28,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "139",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "140",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 18,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "141",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "142",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 0,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "143",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "144",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "145",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "146",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "147",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "148",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CBRMDSDPTMXKDVRDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349,
          "offerPrice": 349,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Cobra",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 9,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°",
        "12.0°"
      ],
      "flex": [
        "Extra Stiff Flex",
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "22PNGMG430DRVRMXCSPW",
      "name": "PING G430 MAX Custom Driver",
      "offerPriceRange": [
        419,
        419
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "149",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430DRVRMXCSPW/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 419,
          "offerPrice": 419,
          "inventory": 29,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true
        }
      ],
      "brand": "PING",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.7273,
      "reviewCount": 154,
      "badge": "CustomizeIt"
    },
    {
      "eCode": "25TAYMGOLFQ4DDVRRXZPE",
      "name": "TaylorMade Qi4D Driver",
      "offerPriceRange": [
        649.99,
        649.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "150",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "8.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "151",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 8,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "8.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "152",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "8.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "153",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "8.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "154",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "155",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "156",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "157",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 15,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "158",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "159",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "160",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "161",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "162",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 14,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "8.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "163",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "8.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "164",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "8.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "165",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 30,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "8.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "166",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "167",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "168",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "169",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "170",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "171",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 1,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "172",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 24,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "173",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQ4DDVRRXZPE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 10,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.971,
      "reviewCount": 138,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "8.0°",
        "9.0°",
        "10.5°"
      ],
      "flex": [
        "Extra Stiff Flex",
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "24TYMMNVMXDVRRSPDDRV",
      "name": "TaylorMade Qi35 Max Driver",
      "offerPriceRange": [
        499.99,
        499.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "174",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Tour Flex"
        },
        {
          "sku": "175",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 15,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "176",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 2,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "177",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 26,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "178",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Tour Flex"
        },
        {
          "sku": "179",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "180",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "181",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "182",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Tour Flex"
        },
        {
          "sku": "183",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "184",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "185",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "186",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Tour Flex"
        },
        {
          "sku": "187",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "188",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "189",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "190",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Tour Flex"
        },
        {
          "sku": "191",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "192",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 15,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "193",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "194",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Tour Flex"
        },
        {
          "sku": "195",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "196",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "197",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMNVMXDVRRSPDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 21,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.8583,
      "reviewCount": 374,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°",
        "12.0°"
      ],
      "flex": [
        "Tour Flex",
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "26PINMGOLFG430MX10EEC",
      "name": "PING G430 MAX 10K Driver - Used Demo",
      "offerPriceRange": [
        429.99,
        429.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "198",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "199",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 14,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "200",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "201",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 26,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "202",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 6,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "203",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "204",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "205",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "206",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "207",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "208",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "209",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "210",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "211",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "212",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 2,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "213",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 14,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "214",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "215",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 15,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "216",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "217",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.5°",
          "flex": "Senior Flex"
        },
        {
          "sku": "218",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 20,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "219",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 19,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "220",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 8,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "221",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINMGOLFG430MX10EEC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 429.99,
          "offerPrice": 429.99,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "12.0°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "PING",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 1,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "9.0°",
        "10.5°",
        "12.0°"
      ],
      "flex": [
        "Extra Stiff Flex",
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "24TTLMGT2TNS1KBLDDRV",
      "name": "Titleist GT2 Driver",
      "offerPriceRange": [
        449.99,
        649.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "222",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 17,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "8.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "223",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "8.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "224",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 21,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "8.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "225",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "8.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "226",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "227",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 0,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "228",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "229",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 22,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "230",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "231",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 13,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "232",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 2,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "233",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "234",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 16,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "11.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "235",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "11.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "236",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "11.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "237",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "11.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "238",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "8.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "239",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 30,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "8.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "240",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "8.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "241",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 22,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "8.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "242",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "243",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 21,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "244",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "245",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "9.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "246",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 4,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "247",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 12,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "248",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 13,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "10.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "249",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 4,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "10.0°",
          "flex": "Senior Flex"
        },
        {
          "sku": "250",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "loft": "11.0°",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "251",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 2,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "11.0°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "252",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 449.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "11.0°",
          "flex": "Regular Flex"
        },
        {
          "sku": "253",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2TNS1KBLDDRV/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "loft": "11.0°",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.6585,
      "reviewCount": 41,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "loft": [
        "8.0°",
        "9.0°",
        "10.0°",
        "11.0°"
      ],
      "flex": [
        "Extra Stiff Flex",
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "25COBMGOLFKNGTCMNDOQE",
      "name": "Cobra KING TEC Mini Driver",
      "offerPriceRange": [
        479,
        479
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "254",
          "image": "https://dks.scene7.com/is/image/dkscdn/25COBMGOLFKNGTCMNDOQE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 479,
          "offerPrice": 479,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "13.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "255",
          "image": "https://dks.scene7.com/is/image/dkscdn/25COBMGOLFKNGTCMNDOQE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 479,
          "offerPrice": 479,
          "inventory": 27,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "13.5°",
          "flex": "Regular Flex"
        }
      ],
      "brand": "Cobra",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand"
      ],
      "loft": [
        "13.5°"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex"
      ]
    },
    {
      "eCode": "26PINWGOLFGL4DVRLRYCG",
      "name": "PING Women's G Le 4 Driver",
      "offerPriceRange": [
        599,
        599
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "256",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PINWGOLFGL4DVRLRYCG/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 599,
          "offerPrice": 599,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "11.5°",
          "flex": "Ladies Flex"
        }
      ],
      "brand": "PING",
      "gender": [
        "Women's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "badge": "NewArrivals",
      "hand": [
        "Right Hand"
      ],
      "loft": [
        "11.5°"
      ],
      "flex": [
        "Ladies Flex"
      ]
    },
    {
      "eCode": "25PNGMG440KDVRCSTSPW",
      "name": "PING G440 K Custom Driver",
      "offerPriceRange": [
        649,
        649
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "257",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PNGMG440KDVRCSTSPW/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649,
          "offerPrice": 649,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true
        }
      ],
      "brand": "PING",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 3,
      "badge": "CustomizeIt"
    },
    {
      "eCode": "24TTLMGT2DRVRCSTMSPW",
      "name": "Titleist GT2 Custom Driver",
      "offerPriceRange": [
        449.99,
        449.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "258",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TTLMGT2DRVRCSTMSPW/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 0,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "CustomizeIt"
    },
    {
      "eCode": "25CWYMQNTMMXDVRCSSPW",
      "name": "Callaway Quantum Max Custom Driver",
      "offerPriceRange": [
        649.99,
        649.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "259",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CWYMQNTMMXDVRCSSPW/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.5,
      "reviewCount": 2,
      "badge": "CustomizeIt"
    },
    {
      "eCode": "26MIZMGOLFSTMX230DBDF",
      "name": "Mizuno ST-MAX 230 Driver - Used Demo",
      "offerPriceRange": [
        219.99,
        219.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "260",
          "image": "https://dks.scene7.com/is/image/dkscdn/26MIZMGOLFSTMX230DBDF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 219.99,
          "offerPrice": 219.99,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "9.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "261",
          "image": "https://dks.scene7.com/is/image/dkscdn/26MIZMGOLFSTMX230DBDF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 219.99,
          "offerPrice": 219.99,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "loft": "9.5°",
          "flex": "Regular Flex"
        },
        {
          "sku": "262",
          "image": "https://dks.scene7.com/is/image/dkscdn/26MIZMGOLFSTMX230DBDF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 219.99,
          "offerPrice": 219.99,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Stiff Flex"
        },
        {
          "sku": "263",
          "image": "https://dks.scene7.com/is/image/dkscdn/26MIZMGOLFSTMX230DBDF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 219.99,
          "offerPrice": 219.99,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "loft": "10.5°",
          "flex": "Regular Flex"
        }
      ],
      "brand": "Mizuno",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Drivers"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 1,
      "reviewCount": 1,
      "hand": [
        "Right Hand"
      ],
      "loft": [
        "9.5°",
        "10.5°"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex"
      ]
    },
    {
      "eCode": "25PNGMG440GPHCSTMSPI",
      "name": "PING G440 Custom Irons",
      "offerPriceRange": [
        164.25,
        1570
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "264",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PNGMG440GPHCSTMSPI/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1570,
          "offerPrice": 164.25,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false
        }
      ],
      "brand": "PING",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Steel"
      ],
      "ironQuantity": [
        "Iron Sets",
        "Individual Irons"
      ],
      "rating": 4.6667,
      "reviewCount": 15,
      "badge": "CustomizeIt"
    },
    {
      "eCode": "20TYMMSM2MXSTL5PWIRN",
      "name": "TaylorMade SIM2 Max Irons",
      "offerPriceRange": [
        649.99,
        649.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "265",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXSTL5PWIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 22,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "266",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TYMMSM2MXSTL5PWIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 649.99,
          "offerPrice": 649.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "flex": "Regular"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Graphite"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.731,
      "reviewCount": 922,
      "badge": "TopSeller",
      "hand": [
        "Right Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular"
      ]
    },
    {
      "eCode": "26TTLMT250CSTLXXXSPI",
      "name": "Titleist T250 Oil Can Custom Irons",
      "offerPriceRange": [
        285.71,
        2571.39
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "267",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TTLMT250CSTLXXXSPI/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 2571.39,
          "offerPrice": 285.71,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Player's Distance"
      ],
      "ironQuantity": [
        "Iron Sets",
        "Individual Irons"
      ],
      "badge": "CustomizeIt"
    },
    {
      "eCode": "21TYMMTYLRMD22STLIRN",
      "name": "TaylorMade 2022 Stealth Irons",
      "offerPriceRange": [
        699.99,
        799.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "268",
          "image": "https://dks.scene7.com/is/image/dkscdn/21TYMMTYLRMD22STLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 799.99,
          "offerPrice": 699.99,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "269",
          "image": "https://dks.scene7.com/is/image/dkscdn/21TYMMTYLRMD22STLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 799.99,
          "offerPrice": 799.99,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "270",
          "image": "https://dks.scene7.com/is/image/dkscdn/21TYMMTYLRMD22STLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 799.99,
          "offerPrice": 799.99,
          "inventory": 28,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Senior Flex"
        },
        {
          "sku": "271",
          "image": "https://dks.scene7.com/is/image/dkscdn/21TYMMTYLRMD22STLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 799.99,
          "offerPrice": 799.99,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "272",
          "image": "https://dks.scene7.com/is/image/dkscdn/21TYMMTYLRMD22STLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 799.99,
          "offerPrice": 699.99,
          "inventory": 30,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "273",
          "image": "https://dks.scene7.com/is/image/dkscdn/21TYMMTYLRMD22STLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 799.99,
          "offerPrice": 799.99,
          "inventory": 17,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Senior Flex"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Steel"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.8045,
      "reviewCount": 1836,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "26PNGM540GPHXXXXXSPI",
      "name": "PING i540 Custom Irons",
      "offerPriceRange": [
        214.25,
        1928.25
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "274",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PNGM540GPHXXXXXSPI/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1928.25,
          "offerPrice": 1928.25,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true
        }
      ],
      "brand": "PING",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Player's Distance"
      ],
      "ironQuantity": [
        "Iron Sets",
        "Individual Irons"
      ],
      "badge": "CustomizeIt"
    },
    {
      "eCode": "23TYMMTM24STL4PWXIRN",
      "name": "TaylorMade Qi Irons",
      "offerPriceRange": [
        899.99,
        999.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "275",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMMTM24STL4PWXIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 999.99,
          "offerPrice": 999.99,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "276",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMMTM24STL4PWXIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 999.99,
          "offerPrice": 899.99,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "277",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMMTM24STL4PWXIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 999.99,
          "offerPrice": 999.99,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Senior Flex"
        },
        {
          "sku": "278",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMMTM24STL4PWXIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 999.99,
          "offerPrice": 999.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "279",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMMTM24STL4PWXIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 999.99,
          "offerPrice": 999.99,
          "inventory": 16,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "280",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMMTM24STL4PWXIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 999.99,
          "offerPrice": 999.99,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Senior Flex"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Graphite"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.866,
      "reviewCount": 985,
      "badge": "TopSeller",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "25TYMMP790KBSSTL4IRN",
      "name": "TaylorMade P790 Irons",
      "offerPriceRange": [
        1399.99,
        1499.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "281",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TYMMP790KBSSTL4IRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1499.99,
          "offerPrice": 1499.99,
          "inventory": 17,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "282",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TYMMP790KBSSTL4IRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1499.99,
          "offerPrice": 1399.99,
          "inventory": 3,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "283",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TYMMP790KBSSTL4IRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1499.99,
          "offerPrice": 1399.99,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "284",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TYMMP790KBSSTL4IRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1499.99,
          "offerPrice": 1399.99,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "flex": "Extra Stiff Flex"
        },
        {
          "sku": "285",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TYMMP790KBSSTL4IRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1499.99,
          "offerPrice": 1499.99,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "286",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TYMMP790KBSSTL4IRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1499.99,
          "offerPrice": 1399.99,
          "inventory": 10,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Regular Flex"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Player's Distance"
      ],
      "ironShaftMaterial": [
        "Steel"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.8897,
      "reviewCount": 680,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "flex": [
        "Extra Stiff Flex",
        "Stiff Flex",
        "Regular Flex"
      ]
    },
    {
      "eCode": "26TTLMT150CSTLXXXSPI",
      "name": "Titleist T150 Oil Can Custom Irons",
      "offerPriceRange": [
        285.71,
        2571.39
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "287",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TTLMT150CSTLXXXSPI/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 2571.39,
          "offerPrice": 2571.39,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Player"
      ],
      "ironQuantity": [
        "Iron Sets",
        "Individual Irons"
      ],
      "badge": "CustomizeIt"
    },
    {
      "eCode": "26TTLMT350CSTLXXXSPI",
      "name": "Titleist T350 Oil Can Custom Irons",
      "offerPriceRange": [
        285.71,
        2571.39
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "288",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TTLMT350CSTLXXXSPI/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 2571.39,
          "offerPrice": 2571.39,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironQuantity": [
        "Individual Irons",
        "Iron Sets"
      ],
      "badge": "CustomizeIt"
    },
    {
      "eCode": "26PNGMG740GPHXXXXSPI",
      "name": "PING G740 Custom Irons",
      "offerPriceRange": [
        185.75,
        1671.75
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "289",
          "image": "https://dks.scene7.com/is/image/dkscdn/26PNGMG740GPHXXXXSPI/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1671.75,
          "offerPrice": 185.75,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false
        }
      ],
      "brand": "PING",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Super Game-Improvement"
      ],
      "ironQuantity": [
        "Individual Irons",
        "Iron Sets"
      ],
      "badge": "CustomizeIt"
    },
    {
      "eCode": "25TAYMGOLFQMXSTL4PRHF",
      "name": "TaylorMade Qi MAX Irons",
      "offerPriceRange": [
        1099.99,
        1199.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "290",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQMXSTL4PRHF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1099.99,
          "inventory": 26,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "291",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQMXSTL4PRHF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1199.99,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "292",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQMXSTL4PRHF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1099.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "flex": "Senior Flex"
        },
        {
          "sku": "293",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQMXSTL4PRHF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1099.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "294",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQMXSTL4PRHF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1199.99,
          "inventory": 30,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "295",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFQMXSTL4PRHF/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1099.99,
          "inventory": 20,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Senior Flex"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Steel"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.96,
      "reviewCount": 25,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "22PNGMG430GPH4PWLIRN",
      "name": "PING G430 Irons",
      "offerPriceRange": [
        949,
        1049
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "296",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430GPH4PWLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1049,
          "offerPrice": 1049,
          "inventory": 21,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "297",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430GPH4PWLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1049,
          "offerPrice": 949,
          "inventory": 20,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "298",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430GPH4PWLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1049,
          "offerPrice": 949,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "299",
          "image": "https://dks.scene7.com/is/image/dkscdn/22PNGMG430GPH4PWLIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1049,
          "offerPrice": 1049,
          "inventory": 7,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "flex": "Regular Flex"
        }
      ],
      "brand": "PING",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Steel"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.6471,
      "reviewCount": 85,
      "badge": "TopSeller",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex"
      ]
    },
    {
      "eCode": "23TTLMT35023STL5PIRN",
      "name": "Titleist T350 Irons",
      "offerPriceRange": [
        942.84,
        1099.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "300",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TTLMT35023STL5PIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1099.99,
          "offerPrice": 1099.99,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "301",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TTLMT35023STL5PIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1099.99,
          "offerPrice": 1099.99,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "302",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TTLMT35023STL5PIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1099.99,
          "offerPrice": 1099.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "flex": "Senior Flex"
        },
        {
          "sku": "303",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TTLMT35023STL5PIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1099.99,
          "offerPrice": 942.84,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "304",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TTLMT35023STL5PIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1099.99,
          "offerPrice": 942.84,
          "inventory": 18,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "305",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TTLMT35023STL5PIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1099.99,
          "offerPrice": 1099.99,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.8,
      "reviewCount": 10,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "21CBRMRXSTL5GWXXXIRN",
      "name": "Cobra 2022 AIR-X Irons",
      "offerPriceRange": [
        499.99,
        499.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Chrome/Blue"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/21CBRMRXSTL5GWXXXIRN_Chrome_Blue_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "306",
          "image": "https://dks.scene7.com/is/image/dkscdn/21CBRMRXSTL5GWXXXIRN_Chrome_Blue/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 6,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Chrome/Blue",
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "307",
          "image": "https://dks.scene7.com/is/image/dkscdn/21CBRMRXSTL5GWXXXIRN_Chrome_Blue/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 8,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Chrome/Blue",
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "308",
          "image": "https://dks.scene7.com/is/image/dkscdn/21CBRMRXSTL5GWXXXIRN_Chrome_Blue/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Chrome/Blue",
          "hand": "Right Hand",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Cobra",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Super Game-Improvement"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.8667,
      "reviewCount": 15,
      "hand": [
        "Right Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "24MIZMJPX925HTMTLIRN",
      "name": "Mizuno JPX925 Hot Metal Irons",
      "offerPriceRange": [
        1155,
        1155
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Chrome",
        "Black"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Chrome_swatch",
        "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Black_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "309",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Chrome/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1155,
          "offerPrice": 1155,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Chrome",
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "310",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Chrome/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1155,
          "offerPrice": 1155,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Chrome",
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "311",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Chrome/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1155,
          "offerPrice": 1155,
          "inventory": 10,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Chrome",
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "312",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Chrome/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1155,
          "offerPrice": 1155,
          "inventory": 20,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Chrome",
          "hand": "Left Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "313",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1155,
          "offerPrice": 1155,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Black",
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "314",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1155,
          "offerPrice": 1155,
          "inventory": 29,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Black",
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "315",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1155,
          "offerPrice": 1155,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black",
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "316",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MIZMJPX925HTMTLIRN_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1155,
          "offerPrice": 1155,
          "inventory": 8,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Black",
          "hand": "Left Hand",
          "flex": "Regular Flex"
        }
      ],
      "brand": "Mizuno",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Steel"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.8571,
      "reviewCount": 14,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex"
      ]
    },
    {
      "eCode": "23CWYMCG24G4PWWSWIRN",
      "name": "Callaway Paradym Ai Smoke Irons",
      "offerPriceRange": [
        799.99,
        899.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "317",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24G4PWWSWIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 899.99,
          "offerPrice": 899.99,
          "inventory": 3,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "318",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24G4PWWSWIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 899.99,
          "offerPrice": 899.99,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "319",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24G4PWWSWIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 899.99,
          "offerPrice": 799.99,
          "inventory": 23,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "flex": "Senior Flex"
        },
        {
          "sku": "320",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24G4PWWSWIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 899.99,
          "offerPrice": 899.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "321",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24G4PWWSWIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 899.99,
          "offerPrice": 899.99,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "322",
          "image": "https://dks.scene7.com/is/image/dkscdn/23CWYMCG24G4PWWSWIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 899.99,
          "offerPrice": 899.99,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Graphite"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.5931,
      "reviewCount": 204,
      "badge": "TopSeller",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "26CLEMZX5BLKGPHXXIRN",
      "name": "Srixon ZXi5 Black Custom Irons",
      "offerPriceRange": [
        1599.99,
        1599.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "323",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CLEMZX5BLKGPHXXIRN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1599.99,
          "offerPrice": 1599.99,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true
        }
      ],
      "brand": "Cleveland",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Player's Distance"
      ],
      "ironQuantity": [
        "Individual Irons",
        "Iron Sets"
      ],
      "badge": "CustomizeIt"
    },
    {
      "eCode": "25CALMGOLFQNTMMXSSELQ",
      "name": "Callaway Quantum Max OS Irons",
      "offerPriceRange": [
        1099.99,
        1199.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "324",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMMXSSELQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1099.99,
          "inventory": 13,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "325",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMMXSSELQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1099.99,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "326",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMMXSSELQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1199.99,
          "inventory": 23,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Senior Flex"
        },
        {
          "sku": "327",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMMXSSELQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1099.99,
          "inventory": 30,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "328",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMMXSSELQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1099.99,
          "inventory": 19,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "329",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMMXSSELQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1199.99,
          "offerPrice": 1199.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Super Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Steel"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "rating": 4.5556,
      "reviewCount": 9,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "25CALMGOLFQNTMMXSTWWC",
      "name": "Callaway Quantum Max Hybrid/Irons",
      "offerPriceRange": [
        1229.99,
        1329.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "330",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMMXSTWWC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1329.99,
          "offerPrice": 1229.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        },
        {
          "sku": "331",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMMXSTWWC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1329.99,
          "offerPrice": 1229.99,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Regular Flex"
        },
        {
          "sku": "332",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALMGOLFQNTMMXSTWWC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1329.99,
          "offerPrice": 1329.99,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Senior Flex"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Game-Improvement"
      ],
      "ironShaftMaterial": [
        "Steel"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "badge": "NewArrivals",
      "hand": [
        "Right Hand"
      ],
      "flex": [
        "Stiff Flex",
        "Regular Flex",
        "Senior Flex"
      ]
    },
    {
      "eCode": "26CLEMGOLFZX7BLKSTIQY",
      "name": "Srixon ZXi7 Black Irons",
      "offerPriceRange": [
        1599.99,
        1599.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "333",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CLEMGOLFZX7BLKSTIQY/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1599.99,
          "offerPrice": 1599.99,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "flex": "Stiff Flex"
        }
      ],
      "brand": "Srixon",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Irons"
      ],
      "activity": [
        "Golf"
      ],
      "golfIronType": [
        "Player"
      ],
      "ironShaftMaterial": [
        "Steel"
      ],
      "ironQuantity": [
        "Iron Sets"
      ],
      "hand": [
        "Right Hand"
      ],
      "flex": [
        "Stiff Flex"
      ]
    },
    {
      "eCode": "26SCOAGOLF26PHNTM9WLE",
      "name": "Scotty Cameron 2026 Phantom 9.2R Putter",
      "offerPriceRange": [
        499.99,
        499.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "334",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "33 inch"
        },
        {
          "sku": "335",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "336",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "337",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "33 inch"
        },
        {
          "sku": "338",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "34 inch"
        },
        {
          "sku": "339",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "35 inch"
        }
      ],
      "brand": "Scotty Cameron",
      "gender": [
        "Unisex",
        "Women's",
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "33 inch",
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "24TYMMSPDRTRXBLCKPTRA",
      "name": "TaylorMade Spider Tour X Black #3 Putter",
      "offerPriceRange": [
        349.99,
        349.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "340",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTRXBLCKPTRA/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 2,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "341",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTRXBLCKPTRA/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "35 inch"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 4.8785,
      "reviewCount": 214,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "35 inch"
      ]
    },
    {
      "eCode": "25TAYMGOLFSPDRZTBLZND",
      "name": "TaylorMade Spider 5K-ZT Black CB Putter",
      "offerPriceRange": [
        499.99,
        499.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "342",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZTBLZND/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "36 inch"
        },
        {
          "sku": "343",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZTBLZND/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 9,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "38 inch"
        },
        {
          "sku": "344",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZTBLZND/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 14,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "length": "36 inch"
        },
        {
          "sku": "345",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZTBLZND/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 19,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "38 inch"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Counterbalanced"
      ],
      "rating": 4.9126,
      "reviewCount": 183,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "36 inch",
        "38 inch"
      ]
    },
    {
      "eCode": "26SCOAGOLF26PHNTM9WLE",
      "name": "Scotty Cameron 2026 Phantom 9.2R Putter",
      "offerPriceRange": [
        499.99,
        499.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "346",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 3,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "33 inch"
        },
        {
          "sku": "347",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 14,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "348",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 1,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "349",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "length": "33 inch"
        },
        {
          "sku": "350",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 14,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "34 inch"
        },
        {
          "sku": "351",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM9WLE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "length": "35 inch"
        }
      ],
      "brand": "Scotty Cameron",
      "gender": [
        "Unisex",
        "Women's",
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "33 inch",
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "26TTLM26PHNTMCSTMPTR",
      "name": "Scotty Cameron 2026 Phantom Custom Putter",
      "offerPriceRange": [
        499.99,
        499.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "352",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TTLM26PHNTMCSTMPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true
        }
      ],
      "brand": "Scotty Cameron",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "badge": "CustomizeIt"
    },
    {
      "eCode": "26COBMGOLFMMNV30SVQJY",
      "name": "Cobra MIM Nova-30 Putter",
      "offerPriceRange": [
        279.99,
        279.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "353",
          "image": "https://dks.scene7.com/is/image/dkscdn/26COBMGOLFMMNV30SVQJY/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 279.99,
          "offerPrice": 279.99,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        }
      ],
      "brand": "Cobra",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "badge": "NewArrivals",
      "hand": [
        "Right Hand"
      ],
      "length": [
        "35 inch"
      ]
    },
    {
      "eCode": "25TAYMGOLFSPDRZRTRBOM",
      "name": "TaylorMade Spider 5K-ZT Putter",
      "offerPriceRange": [
        449.99,
        449.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "354",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZRTRBOM/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 22,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "length": "33 inch"
        },
        {
          "sku": "355",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZRTRBOM/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 17,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "356",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZRTRBOM/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 26,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "357",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZRTRBOM/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 24,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "length": "33 inch"
        },
        {
          "sku": "358",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZRTRBOM/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 8,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "length": "34 inch"
        },
        {
          "sku": "359",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZRTRBOM/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 29,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "35 inch"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 4.9343,
      "reviewCount": 274,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "33 inch",
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "25TAYMGOLFSPDRZTBLEIE",
      "name": "TaylorMade Spider 5K-ZT Black Putter",
      "offerPriceRange": [
        449.99,
        449.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "360",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZTBLEIE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 29,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "361",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZTBLEIE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "362",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZTBLEIE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 15,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "34 inch"
        },
        {
          "sku": "363",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TAYMGOLFSPDRZTBLEIE/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "length": "35 inch"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 4.9443,
      "reviewCount": 305,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "24TYMMSPDRTRBLCKCPTR",
      "name": "TaylorMade Spider Tour Black Custom Putter",
      "offerPriceRange": [
        349.99,
        349.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "364",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTRBLCKCPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 14,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "badge": "CustomizeIt"
    },
    {
      "eCode": "26LABMGOLFLNK21STCJBW",
      "name": "L.A.B. Golf LINK 2.1 Putter",
      "offerPriceRange": [
        499.99,
        499.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "365",
          "image": "https://dks.scene7.com/is/image/dkscdn/26LABMGOLFLNK21STCJBW/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 12,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "length": "33 inch"
        },
        {
          "sku": "366",
          "image": "https://dks.scene7.com/is/image/dkscdn/26LABMGOLFLNK21STCJBW/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "367",
          "image": "https://dks.scene7.com/is/image/dkscdn/26LABMGOLFLNK21STCJBW/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        }
      ],
      "brand": "L.A.B. Golf",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Blade"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "badge": "NewArrivals",
      "hand": [
        "Right Hand"
      ],
      "length": [
        "33 inch",
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "24ODYMNCRSRJLBRDDPTR",
      "name": "Odyssey Ai-One Cruiser Jailbird DB OS Putter",
      "offerPriceRange": [
        299.99,
        299.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "368",
          "image": "https://dks.scene7.com/is/image/dkscdn/24ODYMNCRSRJLBRDDPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 26,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "38 inch"
        }
      ],
      "brand": "Odyssey",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Counterbalanced"
      ],
      "rating": 4.7404,
      "reviewCount": 104,
      "badge": "TopSeller",
      "hand": [
        "Right Hand"
      ],
      "length": [
        "38 inch"
      ]
    },
    {
      "eCode": "25MIZMGOLFMCRFTTKYOHE",
      "name": "Mizuno M.CRAFT Tokyo S Putter",
      "offerPriceRange": [
        299.99,
        299.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Grey Ion",
        "Nickel"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/25MIZMGOLFMCRFTTKYOHE_Grey_Ion_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25MIZMGOLFMCRFTTKYOHE_Nickel_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "369",
          "image": "https://dks.scene7.com/is/image/dkscdn/25MIZMGOLFMCRFTTKYOHE_Grey_Ion/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Grey Ion",
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "370",
          "image": "https://dks.scene7.com/is/image/dkscdn/25MIZMGOLFMCRFTTKYOHE_Grey_Ion/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Grey Ion",
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "371",
          "image": "https://dks.scene7.com/is/image/dkscdn/25MIZMGOLFMCRFTTKYOHE_Nickel/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Nickel",
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "372",
          "image": "https://dks.scene7.com/is/image/dkscdn/25MIZMGOLFMCRFTTKYOHE_Nickel/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Nickel",
          "hand": "Right Hand",
          "length": "35 inch"
        }
      ],
      "brand": "Mizuno",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "NewArrivals",
      "hand": [
        "Right Hand"
      ],
      "length": [
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "24TYMMSPDRTRSBLCKPTR",
      "name": "TaylorMade Spider Tour S Black Counter Balance Putter",
      "offerPriceRange": [
        349.99,
        349.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "373",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTRSBLCKPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 5,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "38 inch"
        },
        {
          "sku": "374",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTRSBLCKPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "38 inch"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Counterbalanced"
      ],
      "rating": 4.918,
      "reviewCount": 122,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "38 inch"
      ]
    },
    {
      "eCode": "24TYMMSPDRTR24RDDPTR",
      "name": "TaylorMade 2024 Spider Tour DB Putter",
      "offerPriceRange": [
        249.99,
        249.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Ghost White",
        "Red"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Ghost_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Red_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "375",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Ghost_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 249.99,
          "offerPrice": 249.99,
          "inventory": 22,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Ghost White",
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "376",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Ghost_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 249.99,
          "offerPrice": 249.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Ghost White",
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "377",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Ghost_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 249.99,
          "offerPrice": 249.99,
          "inventory": 24,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Ghost White",
          "hand": "Left Hand",
          "length": "34 inch"
        },
        {
          "sku": "378",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Ghost_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 249.99,
          "offerPrice": 249.99,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Ghost White",
          "hand": "Left Hand",
          "length": "35 inch"
        },
        {
          "sku": "379",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 249.99,
          "offerPrice": 249.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Red",
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "380",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 249.99,
          "offerPrice": 249.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Red",
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "381",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 249.99,
          "offerPrice": 249.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Red",
          "hand": "Left Hand",
          "length": "34 inch"
        },
        {
          "sku": "382",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTR24RDDPTR_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 249.99,
          "offerPrice": 249.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Red",
          "hand": "Left Hand",
          "length": "35 inch"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 4.9018,
      "reviewCount": 112,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "24GMSMDF3STCKXXXXPTR",
      "name": "L.A.B. Golf DF3 Putter",
      "offerPriceRange": [
        449.99,
        449.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Black"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/24GMSMDF3STCKXXXXPTR_Black_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "383",
          "image": "https://dks.scene7.com/is/image/dkscdn/24GMSMDF3STCKXXXXPTR_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Black",
          "hand": "Right Hand",
          "length": "33 inch"
        },
        {
          "sku": "384",
          "image": "https://dks.scene7.com/is/image/dkscdn/24GMSMDF3STCKXXXXPTR_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 27,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Black",
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "385",
          "image": "https://dks.scene7.com/is/image/dkscdn/24GMSMDF3STCKXXXXPTR_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 14,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black",
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "386",
          "image": "https://dks.scene7.com/is/image/dkscdn/24GMSMDF3STCKXXXXPTR_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 3,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Black",
          "hand": "Left Hand",
          "length": "33 inch"
        },
        {
          "sku": "387",
          "image": "https://dks.scene7.com/is/image/dkscdn/24GMSMDF3STCKXXXXPTR_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 13,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Black",
          "hand": "Left Hand",
          "length": "34 inch"
        },
        {
          "sku": "388",
          "image": "https://dks.scene7.com/is/image/dkscdn/24GMSMDF3STCKXXXXPTR_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 449.99,
          "offerPrice": 449.99,
          "inventory": 20,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black",
          "hand": "Left Hand",
          "length": "35 inch"
        }
      ],
      "brand": "L.A.B. Golf",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 4.8431,
      "reviewCount": 102,
      "badge": "TopSeller",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "33 inch",
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "23TYMMSPDRXTRDBLHPTR",
      "name": "TaylorMade Spider Tour X Double Bend Putter",
      "offerPriceRange": [
        349.99,
        349.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "389",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMMSPDRXTRDBLHPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 2,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "390",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMMSPDRXTRDBLHPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "length": "35 inch"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 4.9346,
      "reviewCount": 107,
      "hand": [
        "Right Hand"
      ],
      "length": [
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "24TYMMSPDRTRX1XXXPTR",
      "name": "TaylorMade Spider Tour X #1 L-Neck Putter",
      "offerPriceRange": [
        349,
        349.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "391",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTRX1XXXPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349.99,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "392",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTRX1XXXPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349,
          "inventory": 4,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "393",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTRX1XXXPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349,
          "inventory": 26,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "length": "34 inch"
        },
        {
          "sku": "394",
          "image": "https://dks.scene7.com/is/image/dkscdn/24TYMMSPDRTRX1XXXPTR/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 349.99,
          "offerPrice": 349,
          "inventory": 28,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "35 inch"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "rating": 4.8406,
      "reviewCount": 389,
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "25SWAMGOLFSWGDFCDLIZS",
      "name": "SWAG Defaced Lincoln Handsome One Putter",
      "offerPriceRange": [
        999.99,
        999.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "395",
          "image": "https://dks.scene7.com/is/image/dkscdn/25SWAMGOLFSWGDFCDLIZS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 999.99,
          "offerPrice": 999.99,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        }
      ],
      "brand": "SWAG",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Blade"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "hand": [
        "Right Hand"
      ],
      "length": [
        "35 inch"
      ]
    },
    {
      "eCode": "26SCOAGOLF26PHNTM5QIG",
      "name": "Scotty Cameron 2026 Phantom 5.2 Putter",
      "offerPriceRange": [
        499.99,
        499.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "396",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM5QIG/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "length": "33 inch"
        },
        {
          "sku": "397",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM5QIG/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 26,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "398",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM5QIG/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 15,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        }
      ],
      "brand": "Scotty Cameron",
      "gender": [
        "Women's",
        "Unisex",
        "Men's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "badge": "NewArrivals",
      "hand": [
        "Right Hand"
      ],
      "length": [
        "33 inch",
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "26SCOAGOLF26PHNTM5QGC",
      "name": "Scotty Cameron 2026 Phantom 5.5 Putter",
      "offerPriceRange": [
        499.99,
        499.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "399",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM5QGC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "33 inch"
        },
        {
          "sku": "400",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM5QGC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "34 inch"
        },
        {
          "sku": "401",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM5QGC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 23,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "hand": "Right Hand",
          "length": "35 inch"
        },
        {
          "sku": "402",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM5QGC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "hand": "Left Hand",
          "length": "33 inch"
        },
        {
          "sku": "403",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM5QGC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "length": "34 inch"
        },
        {
          "sku": "404",
          "image": "https://dks.scene7.com/is/image/dkscdn/26SCOAGOLF26PHNTM5QGC/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 499.99,
          "offerPrice": 499.99,
          "inventory": 25,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "hand": "Left Hand",
          "length": "35 inch"
        }
      ],
      "brand": "Scotty Cameron",
      "gender": [
        "Men's",
        "Unisex",
        "Women's"
      ],
      "productType": [
        "Golf Putters"
      ],
      "activity": [
        "Golf"
      ],
      "putterType": [
        "Mallet"
      ],
      "putterCounterbalanced": [
        "Not Counterbalanced"
      ],
      "badge": "NewArrivals",
      "hand": [
        "Right Hand",
        "Left Hand"
      ],
      "length": [
        "33 inch",
        "34 inch",
        "35 inch"
      ]
    },
    {
      "eCode": "26CALUGOLF2026CHRMNAQ",
      "name": "Callaway 2026 Chrome Tour April Major 360 Stripe Golf Balls",
      "offerPriceRange": [
        59.99,
        59.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26CALUGOLF2026CHRMNAQ_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "405",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALUGOLF2026CHRMNAQ_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 59.99,
          "offerPrice": 59.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "12-pack"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Unisex",
        "Men's",
        "Women's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Feel",
        "Novelty"
      ],
      "construction": [
        "4-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "NewArrivals"
    },
    {
      "eCode": "26CALUGOLF2026CHRMNAQ",
      "name": "Callaway 2026 Chrome Tour April Major 360 Stripe Golf Balls",
      "offerPriceRange": [
        59.99,
        59.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26CALUGOLF2026CHRMNAQ_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "406",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALUGOLF2026CHRMNAQ_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 59.99,
          "offerPrice": 59.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "12-pack"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Unisex",
        "Men's",
        "Women's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Feel",
        "Novelty"
      ],
      "construction": [
        "4-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "NewArrivals"
    },
    {
      "eCode": "26TAYUGOLF2026TP5XSUQ",
      "name": "TaylorMade 2026 TP5x Golf Balls",
      "offerPriceRange": [
        57.99,
        57.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White",
        "Yellow"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5XSUQ_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5XSUQ_Yellow_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "407",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5XSUQ_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 9,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "White",
          "amount": "12-pack"
        },
        {
          "sku": "408",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5XSUQ_Yellow/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Yellow",
          "amount": "12-pack"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Tour",
        "Distance"
      ],
      "construction": [
        "5-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 4.7436,
      "reviewCount": 39,
      "badge": "NewArrivals"
    },
    {
      "eCode": "25TTLU2025TTLSTPRGBL",
      "name": "Titleist 2025 Pro V1 Golf Balls",
      "offerPriceRange": [
        57.99,
        57.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White",
        "Yellow"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/25TTLU2025TTLSTPRGBL_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25TTLU2025TTLSTPRGBL_Yellow_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "409",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TTLU2025TTLSTPRGBL_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "12-pack"
        },
        {
          "sku": "410",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TTLU2025TTLSTPRGBL_Yellow/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 25,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Yellow",
          "amount": "12-pack"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Women's",
        "Unisex",
        "Men's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Tour",
        "Distance",
        "Feel"
      ],
      "construction": [
        "3-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 4.9488,
      "reviewCount": 332,
      "badge": "TopSeller"
    },
    {
      "eCode": "26TITUGOLF2026PRV1BVC",
      "name": "Titleist 2026 Pro V1x Left Dash Golf Balls - 4 Dozen Loyalty Rewarded",
      "offerPriceRange": [
        173.98,
        173.98
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026PRV1BVC_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "411",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026PRV1BVC_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 173.98,
          "offerPrice": 173.98,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "48-pack"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Distance"
      ],
      "construction": [
        "4-piece"
      ],
      "amount": [
        "48-pack"
      ]
    },
    {
      "eCode": "26TAYUGOLF2026TP5HZIC",
      "name": "TaylorMade 2026 TP5 Flamingo Golf Balls",
      "offerPriceRange": [
        64.99,
        64.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Multi"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5HZIC_Multi_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "412",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5HZIC_Multi/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 64.99,
          "offerPrice": 64.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Multi",
          "amount": "12-pack"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Novelty",
        "Feel"
      ],
      "construction": [
        "5-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "26TAYUGOLF2026TP5WDKD",
      "name": "TaylorMade 2026 TP5 Golf Balls",
      "offerPriceRange": [
        57.99,
        57.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White",
        "Yellow"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5WDKD_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5WDKD_Yellow_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "413",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5WDKD_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "White",
          "amount": "12-pack"
        },
        {
          "sku": "414",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5WDKD_Yellow/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Yellow",
          "amount": "12-pack"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Women's",
        "Unisex",
        "Men's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Tour",
        "Feel"
      ],
      "construction": [
        "5-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 4.7872,
      "reviewCount": 47,
      "badge": "NewArrivals"
    },
    {
      "eCode": "26TITUGOLF2026PRV1BZQ",
      "name": "Titleist 2025 Pro V1x Enhanced Alignment Golf Balls - 4 Dozen Loyalty Rewarded",
      "offerPriceRange": [
        173.98,
        173.98
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026PRV1BZQ_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "415",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026PRV1BZQ_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 173.98,
          "offerPrice": 173.98,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "48-pack"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Women's",
        "Men's",
        "Unisex"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Distance"
      ],
      "construction": [
        "4-piece"
      ],
      "amount": [
        "48-pack"
      ]
    },
    {
      "eCode": "26BRIUGOLF2026TRBXAYW",
      "name": "Bridgestone 2026 Tour B X Golf Balls",
      "offerPriceRange": [
        54.99,
        54.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White",
        "Yellow"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26BRIUGOLF2026TRBXAYW_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26BRIUGOLF2026TRBXAYW_Yellow_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "416",
          "image": "https://dks.scene7.com/is/image/dkscdn/26BRIUGOLF2026TRBXAYW_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 54.99,
          "offerPrice": 54.99,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "12-pack"
        },
        {
          "sku": "417",
          "image": "https://dks.scene7.com/is/image/dkscdn/26BRIUGOLF2026TRBXAYW_Yellow/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 54.99,
          "offerPrice": 54.99,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Yellow",
          "amount": "12-pack"
        }
      ],
      "brand": "Bridgestone",
      "gender": [
        "Unisex",
        "Women's",
        "Men's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Tour",
        "Distance"
      ],
      "construction": [
        "3-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 5,
      "reviewCount": 5,
      "badge": "NewArrivals"
    },
    {
      "eCode": "24MAXUMXFLTRXB3G1GBL",
      "name": "Maxfli Tour X Golf Balls - 48 Pack",
      "offerPriceRange": [
        119.98,
        119.98
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/24MAXUMXFLTRXB3G1GBL_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "418",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MAXUMXFLTRXB3G1GBL_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 119.98,
          "offerPrice": 119.98,
          "inventory": 19,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "White",
          "amount": "48-pack"
        }
      ],
      "brand": "Maxfli",
      "gender": [
        "Men's",
        "Unisex",
        "Women's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Distance",
        "Tour"
      ],
      "construction": [
        "5-piece"
      ],
      "amount": [
        "48-pack"
      ],
      "rating": 4.8857,
      "reviewCount": 210,
      "badge": "TopSeller"
    },
    {
      "eCode": "26TAYUGOLF2026TP5XHXI",
      "name": "TaylorMade 2026 TP5x Stripe Golf Balls",
      "offerPriceRange": [
        57.99,
        57.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5XHXI_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "419",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5XHXI_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 3,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "12-pack"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Women's",
        "Unisex",
        "Men's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Tour",
        "Distance"
      ],
      "construction": [
        "5-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 4.7143,
      "reviewCount": 35,
      "badge": "NewArrivals"
    },
    {
      "eCode": "26TITUGOLF2026VXB3PPO",
      "name": "Titleist 2026 AVX Golf Balls - 4 Dozen Loyalty Rewarded",
      "offerPriceRange": [
        149.98,
        149.98
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White",
        "Yellow"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026VXB3PPO_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026VXB3PPO_Yellow_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "420",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026VXB3PPO_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 149.98,
          "offerPrice": 149.98,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "48-pack"
        },
        {
          "sku": "421",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026VXB3PPO_Yellow/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 149.98,
          "offerPrice": 149.98,
          "inventory": 10,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Yellow",
          "amount": "48-pack"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Unisex",
        "Women's",
        "Men's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Distance"
      ],
      "construction": [
        "3-piece"
      ],
      "amount": [
        "48-pack"
      ]
    },
    {
      "eCode": "26TAYUGOLF2026TP5XYTS",
      "name": "TaylorMade 2026 TP5x Flamingo Golf Balls",
      "offerPriceRange": [
        64.99,
        64.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Multi"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5XYTS_Multi_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "422",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5XYTS_Multi/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 64.99,
          "offerPrice": 64.99,
          "inventory": 17,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Multi",
          "amount": "12-pack"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Women's",
        "Unisex",
        "Men's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Novelty",
        "Distance"
      ],
      "construction": [
        "5-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "26TAYUGOLF2026TP5SNDW",
      "name": "TaylorMade 2026 TP5 Stripe Golf Balls",
      "offerPriceRange": [
        57.99,
        57.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5SNDW_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "423",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TAYUGOLF2026TP5SNDW_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 9,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "12-pack"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Tour",
        "Feel"
      ],
      "construction": [
        "5-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 4.8222,
      "reviewCount": 45,
      "badge": "NewArrivals"
    },
    {
      "eCode": "20TTLU2019PRV1XLFGBL",
      "name": "Titleist Pro V1x Left Dash Golf Balls",
      "offerPriceRange": [
        49.99,
        49.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/20TTLU2019PRV1XLFGBL_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "424",
          "image": "https://dks.scene7.com/is/image/dkscdn/20TTLU2019PRV1XLFGBL_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 49.99,
          "offerPrice": 49.99,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "White",
          "amount": "12-pack"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Women's",
        "Men's",
        "Unisex"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Tour",
        "Feel",
        "Distance"
      ],
      "construction": [
        "4-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 4.9048,
      "reviewCount": 168
    },
    {
      "eCode": "25CALUGOLF2026CHRMAVA",
      "name": "Callaway 2026 Chrome Tour Golf Balls",
      "offerPriceRange": [
        57.99,
        57.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White",
        "Yellow"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/25CALUGOLF2026CHRMAVA_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25CALUGOLF2026CHRMAVA_Yellow_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "425",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALUGOLF2026CHRMAVA_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "12-pack"
        },
        {
          "sku": "426",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALUGOLF2026CHRMAVA_Yellow/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 4,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Yellow",
          "amount": "12-pack"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Tour",
        "Distance",
        "Feel"
      ],
      "construction": [
        "4-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 4.3333,
      "reviewCount": 3,
      "badge": "NewArrivals"
    },
    {
      "eCode": "25CALUGOLF2026CHRMNAE",
      "name": "Callaway 2026 Chrome Tour Triple Track Golf Balls",
      "offerPriceRange": [
        57.99,
        57.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White",
        "Yellow"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/25CALUGOLF2026CHRMNAE_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25CALUGOLF2026CHRMNAE_Yellow_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "427",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALUGOLF2026CHRMNAE_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 14,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "White",
          "amount": "12-pack"
        },
        {
          "sku": "428",
          "image": "https://dks.scene7.com/is/image/dkscdn/25CALUGOLF2026CHRMNAE_Yellow/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 57.99,
          "offerPrice": 57.99,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Yellow",
          "amount": "12-pack"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Unisex",
        "Men's",
        "Women's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Feel"
      ],
      "construction": [
        "4-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 5,
      "reviewCount": 8,
      "badge": "NewArrivals"
    },
    {
      "eCode": "26TITUGOLF2026PRV1ZAS",
      "name": "Titleist 2026 Pro V1x Left Dash AIM Enhanced Golf Balls - 4 Dozen Loyalty Rewarded",
      "offerPriceRange": [
        173.98,
        173.98
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026PRV1ZAS_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "429",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026PRV1ZAS_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 173.98,
          "offerPrice": 173.98,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "White",
          "amount": "48-pack"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Unisex",
        "Women's",
        "Men's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Distance"
      ],
      "construction": [
        "4-piece"
      ],
      "amount": [
        "48-pack"
      ]
    },
    {
      "eCode": "26TITUGOLF2026VXMXYWI",
      "name": "Titleist 2026 AVX AIM 360 Golf Balls",
      "offerPriceRange": [
        49.99,
        49.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026VXMXYWI_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "430",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITUGOLF2026VXMXYWI_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 49.99,
          "offerPrice": 49.99,
          "inventory": 24,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "12-pack"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Unisex",
        "Women's",
        "Men's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Feel"
      ],
      "construction": [
        "3-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "24MAXUMXFLTRXWHTDGBL",
      "name": "Maxfli Tour X Golf Balls",
      "offerPriceRange": [
        39.99,
        39.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "White",
        "Yellow"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/24MAXUMXFLTRXWHTDGBL_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/24MAXUMXFLTRXWHTDGBL_Yellow_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "431",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MAXUMXFLTRXWHTDGBL_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 39.99,
          "offerPrice": 39.99,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White",
          "amount": "12-pack"
        },
        {
          "sku": "432",
          "image": "https://dks.scene7.com/is/image/dkscdn/24MAXUMXFLTRXWHTDGBL_Yellow/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 39.99,
          "offerPrice": 39.99,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Yellow",
          "amount": "12-pack"
        }
      ],
      "brand": "Maxfli",
      "gender": [
        "Unisex",
        "Women's",
        "Men's"
      ],
      "productType": [
        "Golf Balls"
      ],
      "activity": [
        "Golf"
      ],
      "golfBallType": [
        "Tour",
        "Distance"
      ],
      "construction": [
        "5-piece"
      ],
      "amount": [
        "12-pack"
      ],
      "rating": 4.8273,
      "reviewCount": 249,
      "badge": "TopSeller"
    },
    {
      "eCode": "26TITAGOLFTTLST202FTA",
      "name": "Titleist 2026 Players S4 Stand Bag",
      "offerPriceRange": [
        270,
        270
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Blue Bird/Navy/White",
        "Cypress/Black/Black",
        "Eucalyptus/Marble/White",
        "Gray/Crimson/Marble",
        "Marble/Charcoal/Charcoal",
        "Monterey/Black/Black",
        "Pale Pink/Gray/White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Blue_Bird_Navy_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Cypress_Black_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Eucalyptus_Marble_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Gray_Crimson_Marble_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Marble_Charcoal_Charcoal_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Monterey_Black_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Pale_Pink_Gray_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "433",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Blue_Bird_Navy_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 10,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Blue Bird/Navy/White"
        },
        {
          "sku": "434",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Cypress_Black_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 9,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Cypress/Black/Black"
        },
        {
          "sku": "435",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Eucalyptus_Marble_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 0,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Eucalyptus/Marble/White"
        },
        {
          "sku": "436",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Gray_Crimson_Marble/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 22,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Gray/Crimson/Marble"
        },
        {
          "sku": "437",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Marble_Charcoal_Charcoal/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Marble/Charcoal/Charcoal"
        },
        {
          "sku": "438",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Monterey_Black_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Monterey/Black/Black"
        },
        {
          "sku": "439",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Pale_Pink_Gray_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 22,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Pale Pink/Gray/White"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "19BGYUNTRNPSHCRTXCRT",
      "name": "Bag Boy Nitron Auto-Open Push Cart",
      "offerPriceRange": [
        279.95,
        319.95
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Pink/Wine",
        "Black/Red",
        "Black/Slate",
        "Graphite/Black",
        "Green/Black",
        "Ice Blue",
        "Navy/Charcoal"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Pink_Wine_swatch",
        "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Black_Red_swatch",
        "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Black_Slate_swatch",
        "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Graphite_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Green_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Ice_Blue_swatch",
        "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Navy_Charcoal_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "440",
          "image": "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Pink_Wine/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 319.95,
          "offerPrice": 279.95,
          "inventory": 14,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Pink/Wine"
        },
        {
          "sku": "441",
          "image": "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Black_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 319.95,
          "offerPrice": 279.95,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Black/Red"
        },
        {
          "sku": "442",
          "image": "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Black_Slate/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 319.95,
          "offerPrice": 279.95,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black/Slate"
        },
        {
          "sku": "443",
          "image": "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Graphite_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 319.95,
          "offerPrice": 319.95,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Graphite/Black"
        },
        {
          "sku": "444",
          "image": "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Green_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 319.95,
          "offerPrice": 279.95,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Green/Black"
        },
        {
          "sku": "445",
          "image": "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Ice_Blue/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 319.95,
          "offerPrice": 279.95,
          "inventory": 3,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Ice Blue"
        },
        {
          "sku": "446",
          "image": "https://dks.scene7.com/is/image/dkscdn/19BGYUNTRNPSHCRTXCRT_Navy_Charcoal/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 319.95,
          "offerPrice": 319.95,
          "inventory": 21,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Navy/Charcoal"
        }
      ],
      "brand": "Bag Boy",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Golf Push Carts"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.7634,
      "reviewCount": 372,
      "badge": "TopSeller"
    },
    {
      "eCode": "26CLIUGOLFCLCGRCRTQSJ",
      "name": "Clicgear Model 4.5 Golf Push Cart",
      "offerPriceRange": [
        339,
        339
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Navy",
        "Pink",
        "Slate Grey",
        "White",
        "Black"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_Navy_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_Pink_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_Slate_Grey_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_Black_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "447",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_Navy/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 339,
          "offerPrice": 339,
          "inventory": 27,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Navy"
        },
        {
          "sku": "448",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_Pink/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 339,
          "offerPrice": 339,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Pink"
        },
        {
          "sku": "449",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_Slate_Grey/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 339,
          "offerPrice": 339,
          "inventory": 19,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Slate Grey"
        },
        {
          "sku": "450",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 339,
          "offerPrice": 339,
          "inventory": 28,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "White"
        },
        {
          "sku": "451",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CLIUGOLFCLCGRCRTQSJ_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 339,
          "offerPrice": 339,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black"
        }
      ],
      "brand": "Clicgear",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Golf Push Carts"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "NewArrivals"
    },
    {
      "eCode": "26TITAGOLFTTLSTPLYECQ",
      "name": "Titleist 2026 Players S4 Limited Edition Tee Time Stand Bag",
      "offerPriceRange": [
        300,
        300
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Pine/White/Gold"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLSTPLYECQ_Pine_White_Gold_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "452",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLSTPLYECQ_Pine_White_Gold/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 300,
          "offerPrice": 300,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Pine/White/Gold"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 1,
      "reviewCount": 1,
      "badge": "NewArrivals"
    },
    {
      "eCode": "26TITAGOLFTTLST202FTA",
      "name": "Titleist 2026 Players S4 Stand Bag",
      "offerPriceRange": [
        270,
        270
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Blue Bird/Navy/White",
        "Cypress/Black/Black",
        "Eucalyptus/Marble/White",
        "Gray/Crimson/Marble",
        "Marble/Charcoal/Charcoal",
        "Monterey/Black/Black",
        "Pale Pink/Gray/White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Blue_Bird_Navy_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Cypress_Black_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Eucalyptus_Marble_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Gray_Crimson_Marble_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Marble_Charcoal_Charcoal_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Monterey_Black_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Pale_Pink_Gray_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "453",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Blue_Bird_Navy_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Blue Bird/Navy/White"
        },
        {
          "sku": "454",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Cypress_Black_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Cypress/Black/Black"
        },
        {
          "sku": "455",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Eucalyptus_Marble_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Eucalyptus/Marble/White"
        },
        {
          "sku": "456",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Gray_Crimson_Marble/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Gray/Crimson/Marble"
        },
        {
          "sku": "457",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Marble_Charcoal_Charcoal/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 27,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Marble/Charcoal/Charcoal"
        },
        {
          "sku": "458",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Monterey_Black_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 3,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Monterey/Black/Black"
        },
        {
          "sku": "459",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202FTA_Pale_Pink_Gray_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 270,
          "offerPrice": 270,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Pale Pink/Gray/White"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "23TYMU2023PRSTNDBBAG",
      "name": "TaylorMade 2023 Pro Stand Bag",
      "offerPriceRange": [
        219.99,
        219.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Charcoal",
        "Navy/Red",
        "White",
        "Black"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/23TYMU2023PRSTNDBBAG_Charcoal_swatch",
        "https://dks.scene7.com/is/image/dkscdn/23TYMU2023PRSTNDBBAG_Navy_Red_swatch",
        "https://dks.scene7.com/is/image/dkscdn/23TYMU2023PRSTNDBBAG_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/23TYMU2023PRSTNDBBAG_Black_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "460",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMU2023PRSTNDBBAG_Charcoal/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 219.99,
          "offerPrice": 219.99,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Charcoal"
        },
        {
          "sku": "461",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMU2023PRSTNDBBAG_Navy_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 219.99,
          "offerPrice": 219.99,
          "inventory": 29,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Navy/Red"
        },
        {
          "sku": "462",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMU2023PRSTNDBBAG_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 219.99,
          "offerPrice": 219.99,
          "inventory": 16,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White"
        },
        {
          "sku": "463",
          "image": "https://dks.scene7.com/is/image/dkscdn/23TYMU2023PRSTNDBBAG_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 219.99,
          "offerPrice": 219.99,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black"
        }
      ],
      "brand": "TaylorMade",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.747,
      "reviewCount": 83,
      "badge": "TopSeller"
    },
    {
      "eCode": "26MAXMGOLFMXFLMDRNEDF",
      "name": "Maxfli 2026 Modern Classic Stand Bag",
      "offerPriceRange": [
        329.99,
        329.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Clay/Tan",
        "Blue/White",
        "Brown",
        "White/Green",
        "Black"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_Clay_Tan_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_Blue_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_Brown_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_White_Green_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_Black_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "464",
          "image": "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_Clay_Tan/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 329.99,
          "offerPrice": 329.99,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Clay/Tan"
        },
        {
          "sku": "465",
          "image": "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_Blue_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 329.99,
          "offerPrice": 329.99,
          "inventory": 30,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Blue/White"
        },
        {
          "sku": "466",
          "image": "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_Brown/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 329.99,
          "offerPrice": 329.99,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Brown"
        },
        {
          "sku": "467",
          "image": "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_White_Green/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 329.99,
          "offerPrice": 329.99,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "White/Green"
        },
        {
          "sku": "468",
          "image": "https://dks.scene7.com/is/image/dkscdn/26MAXMGOLFMXFLMDRNEDF_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 329.99,
          "offerPrice": 329.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Black"
        }
      ],
      "brand": "Maxfli",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "DicksExclusive"
    },
    {
      "eCode": "26GHOAGOLF25GT14CBWFH",
      "name": "Ghost Golf Patrons Only GT-14 Cart Bag",
      "offerPriceRange": [
        575,
        575
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Forest Green/White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26GHOAGOLF25GT14CBWFH_Forest_Green_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "469",
          "image": "https://dks.scene7.com/is/image/dkscdn/26GHOAGOLF25GT14CBWFH_Forest_Green_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 575,
          "offerPrice": 575,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Forest Green/White"
        }
      ],
      "brand": "GHOST GOLF",
      "gender": [
        "Men's",
        "Unisex",
        "Women's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "26CALAGOLF2026CLLWKJH",
      "name": "Callaway 2026 Fairway 14 Stand Bag",
      "offerPriceRange": [
        299.99,
        299.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Hardgoods",
        "Ice Pink/Heather",
        "Silver/Cardinal",
        "White/Jungle",
        "Iron",
        "Navy",
        "Black"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Hardgoods_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Ice_Pink_Heather_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Silver_Cardinal_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_White_Jungle_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Iron_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Navy_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Black_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "470",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Hardgoods/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 22,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Hardgoods"
        },
        {
          "sku": "471",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Ice_Pink_Heather/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 14,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Ice Pink/Heather"
        },
        {
          "sku": "472",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Silver_Cardinal/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 1,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Silver/Cardinal"
        },
        {
          "sku": "473",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_White_Jungle/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 23,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White/Jungle"
        },
        {
          "sku": "474",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Iron/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Iron"
        },
        {
          "sku": "475",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Navy/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Navy"
        },
        {
          "sku": "476",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWKJH_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 7,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Black"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Women's",
        "Men's",
        "Unisex"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 11,
      "badge": "NewArrivals"
    },
    {
      "eCode": "24VVZUMGZPNVGTR1XCRT",
      "name": "MGI Zip Navigator 1 Electric Golf Caddy",
      "offerPriceRange": [
        1495,
        1495
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Black Matte Gloss"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/24VVZUMGZPNVGTR1XCRT_Black_Matte_Gloss_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "477",
          "image": "https://dks.scene7.com/is/image/dkscdn/24VVZUMGZPNVGTR1XCRT_Black_Matte_Gloss/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 1495,
          "offerPrice": 1495,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black Matte Gloss"
        }
      ],
      "brand": "MGI",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Golf Push Carts"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.5,
      "reviewCount": 8,
      "badge": "TopSeller"
    },
    {
      "eCode": "25TITMGOLF2025HYBRCDA",
      "name": "Titleist Hybrid 14 Stand Bag",
      "offerPriceRange": [
        300,
        300
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Cypress/Black/White",
        "Navy/Marble",
        "Black/Black/Red",
        "Black/Graphite",
        "Graphite/Black",
        "Navy/White/Red",
        "White/Black"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Cypress_Black_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Navy_Marble_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Black_Black_Red_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Black_Graphite_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Graphite_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Navy_White_Red_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_White_Black_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "478",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Cypress_Black_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 300,
          "offerPrice": 300,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Cypress/Black/White"
        },
        {
          "sku": "479",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Navy_Marble/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 300,
          "offerPrice": 300,
          "inventory": 20,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Navy/Marble"
        },
        {
          "sku": "480",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Black_Black_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 300,
          "offerPrice": 300,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Black/Black/Red"
        },
        {
          "sku": "481",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Black_Graphite/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 300,
          "offerPrice": 300,
          "inventory": 6,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black/Graphite"
        },
        {
          "sku": "482",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Graphite_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 300,
          "offerPrice": 300,
          "inventory": 11,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Graphite/Black"
        },
        {
          "sku": "483",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_Navy_White_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 300,
          "offerPrice": 300,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Navy/White/Red"
        },
        {
          "sku": "484",
          "image": "https://dks.scene7.com/is/image/dkscdn/25TITMGOLF2025HYBRCDA_White_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 300,
          "offerPrice": 300,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White/Black"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's",
        "Women's",
        "Unisex"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.4444,
      "reviewCount": 9,
      "badge": "NewArrivals"
    },
    {
      "eCode": "26GHOAGOLF25NYDY14ZAK",
      "name": "Ghost Golf Patrons Only Anyday 14-Way Stand Bag",
      "offerPriceRange": [
        515,
        515
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Forest Green/White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26GHOAGOLF25NYDY14ZAK_Forest_Green_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "485",
          "image": "https://dks.scene7.com/is/image/dkscdn/26GHOAGOLF25NYDY14ZAK_Forest_Green_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 515,
          "offerPrice": 515,
          "inventory": 29,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Forest Green/White"
        }
      ],
      "brand": "GHOST GOLF",
      "gender": [
        "Unisex",
        "Women's",
        "Men's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "23OETULCMNSTNDBGXBAG",
      "name": "Sunday Golf El Camino Stand Bag",
      "offerPriceRange": [
        189.99,
        199.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Toasted Almond",
        "Black/White",
        "Pink/White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/23OETULCMNSTNDBGXBAG_Toasted_Almond_swatch",
        "https://dks.scene7.com/is/image/dkscdn/23OETULCMNSTNDBGXBAG_Black_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/23OETULCMNSTNDBGXBAG_Pink_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "486",
          "image": "https://dks.scene7.com/is/image/dkscdn/23OETULCMNSTNDBGXBAG_Toasted_Almond/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 199.99,
          "inventory": 2,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Toasted Almond"
        },
        {
          "sku": "487",
          "image": "https://dks.scene7.com/is/image/dkscdn/23OETULCMNSTNDBGXBAG_Black_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 189.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Black/White"
        },
        {
          "sku": "488",
          "image": "https://dks.scene7.com/is/image/dkscdn/23OETULCMNSTNDBGXBAG_Pink_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 199.99,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Pink/White"
        }
      ],
      "brand": "Sunday Golf",
      "gender": [
        "Unisex",
        "Women's",
        "Men's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 2,
      "badge": "NewArrivals"
    },
    {
      "eCode": "25PVMA2025GT14CRTBAG",
      "name": "Ghost Golf 2025 GT-14 Cart Bag",
      "offerPriceRange": [
        475,
        475
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Black/Carbon Fiber",
        "Black/Brown",
        "Black/White",
        "Navy",
        "Navy/White",
        "White",
        "Black"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Black_Carbon_Fiber_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Black_Brown_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Black_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Navy_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Navy_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Black_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "489",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Black_Carbon_Fiber/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 475,
          "offerPrice": 475,
          "inventory": 13,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black/Carbon Fiber"
        },
        {
          "sku": "490",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Black_Brown/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 475,
          "offerPrice": 475,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black/Brown"
        },
        {
          "sku": "491",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Black_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 475,
          "offerPrice": 475,
          "inventory": 24,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Black/White"
        },
        {
          "sku": "492",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Navy/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 475,
          "offerPrice": 475,
          "inventory": 6,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Navy"
        },
        {
          "sku": "493",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Navy_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 475,
          "offerPrice": 475,
          "inventory": 6,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Navy/White"
        },
        {
          "sku": "494",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 475,
          "offerPrice": 475,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White"
        },
        {
          "sku": "495",
          "image": "https://dks.scene7.com/is/image/dkscdn/25PVMA2025GT14CRTBAG_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 475,
          "offerPrice": 475,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Black"
        }
      ],
      "brand": "GHOST GOLF",
      "gender": [
        "Women's",
        "Unisex",
        "Men's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.9,
      "reviewCount": 30,
      "badge": "TopSeller"
    },
    {
      "eCode": "26CALAGOLF2026CLLWDJS",
      "name": "Callaway 2026 Fairway 14 Stand Bag",
      "offerPriceRange": [
        299.99,
        299.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Black/Field Camo",
        "Gray/Palm Breeze",
        "Lime/Silver",
        "Navy/Sunset Palms",
        "Silver/Neptune",
        "Surf Spray/Silver",
        "White/Marine/Red Flag"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Black_Field_Camo_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Gray_Palm_Breeze_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Lime_Silver_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Navy_Sunset_Palms_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Silver_Neptune_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Surf_Spray_Silver_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_White_Marine_Red_Flag_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "496",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Black_Field_Camo/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black/Field Camo"
        },
        {
          "sku": "497",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Gray_Palm_Breeze/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Gray/Palm Breeze"
        },
        {
          "sku": "498",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Lime_Silver/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 5,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Lime/Silver"
        },
        {
          "sku": "499",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Navy_Sunset_Palms/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Navy/Sunset Palms"
        },
        {
          "sku": "500",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Silver_Neptune/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Silver/Neptune"
        },
        {
          "sku": "501",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_Surf_Spray_Silver/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Surf Spray/Silver"
        },
        {
          "sku": "502",
          "image": "https://dks.scene7.com/is/image/dkscdn/26CALAGOLF2026CLLWDJS_White_Marine_Red_Flag/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299.99,
          "offerPrice": 299.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White/Marine/Red Flag"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's",
        "Unisex",
        "Women's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 5,
      "reviewCount": 8,
      "badge": "NewArrivals"
    },
    {
      "eCode": "24CWYA2024XSRSCRTBAG",
      "name": "Callaway 2024 X-Series Cart Bag",
      "offerPriceRange": [
        199.99,
        199.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Gray",
        "Olive",
        "Black Camo",
        "Navy/Red/White",
        "Red",
        "White",
        "Black"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Gray_swatch",
        "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Olive_swatch",
        "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Black_Camo_swatch",
        "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Navy_Red_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Red_swatch",
        "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Black_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "503",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Gray/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 199.99,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Gray"
        },
        {
          "sku": "504",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Olive/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 199.99,
          "inventory": 23,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Olive"
        },
        {
          "sku": "505",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Black_Camo/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 199.99,
          "inventory": 28,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Black Camo"
        },
        {
          "sku": "506",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Navy_Red_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 199.99,
          "inventory": 30,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Navy/Red/White"
        },
        {
          "sku": "507",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 199.99,
          "inventory": 5,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Red"
        },
        {
          "sku": "508",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 199.99,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "White"
        },
        {
          "sku": "509",
          "image": "https://dks.scene7.com/is/image/dkscdn/24CWYA2024XSRSCRTBAG_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 199.99,
          "offerPrice": 199.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Black"
        }
      ],
      "brand": "Callaway",
      "gender": [
        "Men's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.6102,
      "reviewCount": 59,
      "badge": "TopSeller"
    },
    {
      "eCode": "26TITAGOLFTTLST202MRU",
      "name": "Titleist 2026 Players S5 Stand Bag",
      "offerPriceRange": [
        310,
        310
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Cypress/Black/Black",
        "Marble/Black/White",
        "Monterey/Black/Black",
        "Pale Pink/Marble/White",
        "White/Marble/Navy",
        "Black/Black/White",
        "Black/Red/White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Cypress_Black_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Marble_Black_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Monterey_Black_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Pale_Pink_Marble_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_White_Marble_Navy_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Black_Black_White_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Black_Red_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "510",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Cypress_Black_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 310,
          "offerPrice": 310,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Cypress/Black/Black"
        },
        {
          "sku": "511",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Marble_Black_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 310,
          "offerPrice": 310,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Marble/Black/White"
        },
        {
          "sku": "512",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Monterey_Black_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 310,
          "offerPrice": 310,
          "inventory": 18,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Monterey/Black/Black"
        },
        {
          "sku": "513",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Pale_Pink_Marble_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 310,
          "offerPrice": 310,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Pale Pink/Marble/White"
        },
        {
          "sku": "514",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_White_Marble_Navy/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 310,
          "offerPrice": 310,
          "inventory": 26,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "White/Marble/Navy"
        },
        {
          "sku": "515",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Black_Black_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 310,
          "offerPrice": 310,
          "inventory": 21,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Black/Black/White"
        },
        {
          "sku": "516",
          "image": "https://dks.scene7.com/is/image/dkscdn/26TITAGOLFTTLST202MRU_Black_Red_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 310,
          "offerPrice": 310,
          "inventory": 29,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Black/Red/White"
        }
      ],
      "brand": "Titleist",
      "gender": [
        "Men's",
        "Unisex",
        "Women's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "22TFLWTPFLT22RCBXBAG",
      "name": "Top Flite Women's Aura Cart Bag",
      "offerPriceRange": [
        79.99,
        79.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Blue/Grey"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/22TFLWTPFLT22RCBXBAG_Blue_Grey_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "517",
          "image": "https://dks.scene7.com/is/image/dkscdn/22TFLWTPFLT22RCBXBAG_Blue_Grey/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 79.99,
          "offerPrice": 79.99,
          "inventory": 4,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Blue/Grey"
        }
      ],
      "brand": "Top Flite",
      "gender": [
        "Women's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.5,
      "reviewCount": 8,
      "badge": "DicksExclusive"
    },
    {
      "eCode": "26GHOAGOLF26PTRNSXDUU",
      "name": "Ghost Golf Patrons Only Staff Bag",
      "offerPriceRange": [
        675,
        675
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Forest Green/White"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26GHOAGOLF26PTRNSXDUU_Forest_Green_White_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "518",
          "image": "https://dks.scene7.com/is/image/dkscdn/26GHOAGOLF26PTRNSXDUU_Forest_Green_White/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 675,
          "offerPrice": 675,
          "inventory": 5,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Forest Green/White"
        }
      ],
      "brand": "GHOST GOLF",
      "gender": [
        "Women's",
        "Unisex",
        "Men's"
      ],
      "productType": [
        "Golf Bags"
      ],
      "activity": [
        "Golf"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "20CCGUCLCGRMDL40XCRT",
      "name": "Clicgear 4.0 Golf Push Cart",
      "offerPriceRange": [
        299,
        299
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Black",
        "Silver"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/20CCGUCLCGRMDL40XCRT_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/20CCGUCLCGRMDL40XCRT_Silver_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "519",
          "image": "https://dks.scene7.com/is/image/dkscdn/20CCGUCLCGRMDL40XCRT_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299,
          "offerPrice": 299,
          "inventory": 27,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "Black"
        },
        {
          "sku": "520",
          "image": "https://dks.scene7.com/is/image/dkscdn/20CCGUCLCGRMDL40XCRT_Silver/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 299,
          "offerPrice": 299,
          "inventory": 22,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Silver"
        }
      ],
      "brand": "Clicgear",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Golf Push Carts"
      ],
      "activity": [
        "Golf"
      ],
      "rating": 4.6339,
      "reviewCount": 112,
      "badge": "TopSeller"
    }
  ],
  "Nutrition & Supplements": [
    {
      "eCode": "26YETUHYDRYNDR27ZSITG",
      "name": "YETI Yonder Shaker Bottle",
      "offerPriceRange": [
        22,
        25
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Rescue Red",
        "Charcoal",
        "Clear",
        "Navy"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Rescue_Red_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Charcoal_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Clear_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Navy_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "521",
          "image": "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Rescue_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 25,
          "offerPrice": 25,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Rescue Red"
        },
        {
          "sku": "522",
          "image": "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Charcoal/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 25,
          "offerPrice": 25,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Charcoal"
        },
        {
          "sku": "523",
          "image": "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Clear/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 25,
          "offerPrice": 22,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Clear"
        },
        {
          "sku": "524",
          "image": "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Navy/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 25,
          "offerPrice": 22,
          "inventory": 24,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Navy"
        }
      ],
      "brand": "YETI",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Water Bottles"
      ],
      "activity": [
        "Hydration"
      ],
      "rating": 4.5243,
      "reviewCount": 206
    },
    {
      "eCode": "26YETUHYDRYNDR27ZSITG",
      "name": "YETI Yonder Shaker Bottle",
      "offerPriceRange": [
        22,
        25
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Rescue Red",
        "Charcoal",
        "Clear",
        "Navy"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Rescue_Red_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Charcoal_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Clear_swatch",
        "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Navy_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "525",
          "image": "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Rescue_Red/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 25,
          "offerPrice": 22,
          "inventory": 27,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Rescue Red"
        },
        {
          "sku": "526",
          "image": "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Charcoal/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 25,
          "offerPrice": 22,
          "inventory": 22,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Charcoal"
        },
        {
          "sku": "527",
          "image": "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Clear/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 25,
          "offerPrice": 25,
          "inventory": 17,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Clear"
        },
        {
          "sku": "528",
          "image": "https://dks.scene7.com/is/image/dkscdn/26YETUHYDRYNDR27ZSITG_Navy/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 25,
          "offerPrice": 22,
          "inventory": 8,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Navy"
        }
      ],
      "brand": "YETI",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Water Bottles"
      ],
      "activity": [
        "Hydration"
      ],
      "rating": 4.5243,
      "reviewCount": 206
    },
    {
      "eCode": "16ONUUCRTNPWDR600GAA",
      "name": "Optimum Nutrition Creatine Powder 120 Servings",
      "offerPriceRange": [
        28.99,
        28.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "529",
          "image": "https://dks.scene7.com/is/image/dkscdn/16ONUUCRTNPWDR600GAA/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 28.99,
          "offerPrice": 28.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "flavor": "Unflavored",
          "form": "Powder"
        }
      ],
      "brand": "Optimum Nutrition",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "form": [
        "Powder"
      ],
      "flavor": [
        "Unflavored"
      ],
      "rating": 4.5194,
      "reviewCount": 258,
      "badge": "More Flavors Available"
    },
    {
      "eCode": "18ONUUCRTN2500100GEN",
      "name": "Optimum Nutrition Creatine 2500 100 Capsules",
      "offerPriceRange": [
        24.99,
        24.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "530",
          "image": "https://dks.scene7.com/is/image/dkscdn/18ONUUCRTN2500100GEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 24.99,
          "offerPrice": 24.99,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "flavor": "Unflavored",
          "form": "Capsule"
        }
      ],
      "brand": "Optimum Nutrition",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "form": [
        "Capsule"
      ],
      "flavor": [
        "Unflavored"
      ],
      "rating": 4.5286,
      "reviewCount": 70,
      "badge": "More Flavors Available"
    },
    {
      "eCode": "26RAWAFITNSSNTLPR3CLG",
      "name": "RAW CBUM Essential Pre-Workout - 30 Servings",
      "offerPriceRange": [
        23.99,
        23.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "531",
          "image": "https://dks.scene7.com/is/image/dkscdn/26RAWAFITNSSNTLPR3CLG/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 23.99,
          "offerPrice": 23.99,
          "inventory": 18,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "flavor": "Creamsicle"
        }
      ],
      "brand": "RAW",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories",
        "Exercise & Fitness"
      ],
      "rating": 5,
      "reviewCount": 1,
      "badge": "NewArrivals",
      "flavor": [
        "Creamsicle"
      ]
    },
    {
      "eCode": "25WARAFITNBTTLDNSNGAA",
      "name": "WARD Smelling Salts Bottled Insanity Ammonia-Based Smelling Salts",
      "offerPriceRange": [
        17.99,
        17.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "532",
          "image": "https://dks.scene7.com/is/image/dkscdn/25WARAFITNBTTLDNSNGAA/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 17.99,
          "offerPrice": 17.99,
          "inventory": 28,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "form": "Powder"
        }
      ],
      "brand": "WARD Smelling Salts",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Exercise & Fitness"
      ],
      "form": [
        "Powder"
      ],
      "badge": "NewArrivals"
    },
    {
      "eCode": "18ONUUCRTNPWDR300GEN",
      "name": "Optimum Nutrition Creatine Powder 60 Servings",
      "offerPriceRange": [
        21.99,
        21.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "533",
          "image": "https://dks.scene7.com/is/image/dkscdn/18ONUUCRTNPWDR300GEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 21.99,
          "offerPrice": 21.99,
          "inventory": 24,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "flavor": "Unflavored",
          "form": "Powder"
        }
      ],
      "brand": "Optimum Nutrition",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "form": [
        "Powder"
      ],
      "flavor": [
        "Unflavored"
      ],
      "rating": 4.5294,
      "reviewCount": 289
    },
    {
      "eCode": "25STAUHYDR20ZCTVTSFDC",
      "name": "Stanley 20 oz. Vitalize Shaker Bottle",
      "offerPriceRange": [
        40,
        40
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [
        "Chalk",
        "Chili Black",
        "Sage Grey",
        "black",
        "Twilight",
        "DRIED PINE",
        "Rose Quartz"
      ],
      "colorSwatchAsset": [
        "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Chalk_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Chili_Black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Sage_Grey_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_black_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Twilight_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_DRIED_PINE_swatch",
        "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Rose_Quartz_swatch"
      ],
      "promoMsg": "",
      "variants": [
        {
          "sku": "534",
          "image": "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Chalk/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 40,
          "offerPrice": 40,
          "inventory": 15,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Chalk"
        },
        {
          "sku": "535",
          "image": "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Chili_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 40,
          "offerPrice": 40,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Chili Black"
        },
        {
          "sku": "536",
          "image": "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Sage_Grey/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 40,
          "offerPrice": 40,
          "inventory": 20,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "color": "Sage Grey"
        },
        {
          "sku": "537",
          "image": "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Black/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 40,
          "offerPrice": 40,
          "inventory": 23,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "color": "black"
        },
        {
          "sku": "538",
          "image": "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Twilight/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 40,
          "offerPrice": 40,
          "inventory": 5,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "color": "Twilight"
        },
        {
          "sku": "539",
          "image": "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Dried_Pine/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 40,
          "offerPrice": 40,
          "inventory": 2,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "DRIED PINE"
        },
        {
          "sku": "540",
          "image": "https://dks.scene7.com/is/image/dkscdn/25STAUHYDR20ZCTVTSFDC_Rose_Quartz/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 40,
          "offerPrice": 40,
          "inventory": 16,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "color": "Rose Quartz"
        }
      ],
      "brand": "Stanley",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Water Bottles"
      ],
      "activity": [
        "Hydration"
      ],
      "rating": 4.3892,
      "reviewCount": 167,
      "badge": "NewColor"
    },
    {
      "eCode": "26BUCUCASUCRTCNDY1FEY",
      "name": "Bucked Up Creatine Candy - 120 Chewable Tablets",
      "offerPriceRange": [
        34.99,
        34.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "541",
          "image": "https://dks.scene7.com/is/image/dkscdn/26BUCUCASUCRTCNDY1FEY/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 34.99,
          "offerPrice": 34.99,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "flavor": "Blue Raspberry"
        }
      ],
      "brand": "Bucked Up",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories",
        "Casual"
      ],
      "badge": "NewArrivals",
      "flavor": [
        "Blue Raspberry"
      ]
    },
    {
      "eCode": "26RAWUSPORPLS30SRVJTS",
      "name": "RAW EAA Plus - 30 Servings",
      "offerPriceRange": [
        34.99,
        34.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "542",
          "image": "https://dks.scene7.com/is/image/dkscdn/26RAWUSPORPLS30SRVJTS/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 34.99,
          "offerPrice": 34.99,
          "inventory": 14,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "flavor": "Watermelon Wave"
        }
      ],
      "brand": "RAW",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "badge": "NewArrivals",
      "flavor": [
        "Watermelon Wave"
      ]
    },
    {
      "eCode": "25GATUCHWSNRGYCLBGEN",
      "name": "Gatorade Energy Chews – Bag",
      "offerPriceRange": [
        13.99,
        13.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "543",
          "image": "https://dks.scene7.com/is/image/dkscdn/25GATUCHWSNRGYCLBGEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 13.99,
          "offerPrice": 13.99,
          "inventory": 8,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": true,
          "flavor": "Cool Blue, Fruit Punch",
          "form": "Chew"
        }
      ],
      "brand": "Gatorade",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "form": [
        "Chew"
      ],
      "rating": 4.55,
      "reviewCount": 80,
      "badge": "More Flavors Available",
      "flavor": [
        "Cool Blue, Fruit Punch"
      ]
    },
    {
      "eCode": "16ONUUNSRSMSSBNN6GAA",
      "name": "Optimum Nutrition ON Serious Mass 6lb Protein Powder",
      "offerPriceRange": [
        51.99,
        71.99
      ],
      "sale": true,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "544",
          "image": "https://dks.scene7.com/is/image/dkscdn/16ONUUNSRSMSSBNN6GAA/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 71.99,
          "offerPrice": 71.99,
          "inventory": 30,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "flavor": "Fruit",
          "form": "Powder"
        },
        {
          "sku": "545",
          "image": "https://dks.scene7.com/is/image/dkscdn/16ONUUNSRSMSSBNN6GAA/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 71.99,
          "offerPrice": 51.99,
          "inventory": 4,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "flavor": "Banana, Chocolate, Chocolate Peanut Butter, Vanilla",
          "form": "Powder"
        }
      ],
      "brand": "Optimum Nutrition",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "form": [
        "Powder"
      ],
      "flavor": [
        "Fruit",
        "Banana, Chocolate, Chocolate Peanut Butter, Vanilla"
      ],
      "rating": 4.6996,
      "reviewCount": 243,
      "badge": "More Flavors Available"
    },
    {
      "eCode": "25MVYURWCRTNXXXXXGEN",
      "name": "RAW Creatine Monohydrate - 30 Servings",
      "offerPriceRange": [
        15.99,
        15.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "546",
          "image": "https://dks.scene7.com/is/image/dkscdn/25MVYURWCRTNXXXXXGEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 15.99,
          "offerPrice": 15.99,
          "inventory": 29,
          "shippingAvailable": false,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false
        }
      ],
      "brand": "RAW",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "rating": 4.7,
      "reviewCount": 20,
      "badge": "NewArrivals"
    },
    {
      "eCode": "24NSBURDBLLSFMBRDGEN",
      "name": "Red Bull Sugarfree Amber Edition - 8.4 oz.",
      "offerPriceRange": [
        3.59,
        3.59
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "547",
          "image": "https://dks.scene7.com/is/image/dkscdn/24NSBURDBLLSFMBRDGEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 3.59,
          "offerPrice": 3.59,
          "inventory": 2,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": false,
          "flavor": "Strawberry Apricot",
          "form": "Ready To Drink"
        }
      ],
      "brand": "Red Bull",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "form": [
        "Ready To Drink"
      ],
      "rating": 4.9,
      "reviewCount": 10,
      "flavor": [
        "Strawberry Apricot"
      ]
    },
    {
      "eCode": "18ONUU100WHYGLDDBGEN",
      "name": "Optimum Nutrition 100% Whey Gold Standard - 5lbs.",
      "offerPriceRange": [
        84.99,
        84.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "548",
          "image": "https://dks.scene7.com/is/image/dkscdn/18ONUU100WHYGLDDBGEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 84.99,
          "offerPrice": 84.99,
          "inventory": 15,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "flavor": "Chocolate",
          "form": "Powder"
        },
        {
          "sku": "549",
          "image": "https://dks.scene7.com/is/image/dkscdn/18ONUU100WHYGLDDBGEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 84.99,
          "offerPrice": 84.99,
          "inventory": 12,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "flavor": "Double Rich Chocolate, Vanilla Ice Cream",
          "form": "Powder"
        }
      ],
      "brand": "Optimum Nutrition",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "form": [
        "Powder"
      ],
      "flavor": [
        "Chocolate",
        "Double Rich Chocolate, Vanilla Ice Cream"
      ],
      "dietAndNutrition": [
        "Gluten Free"
      ],
      "rating": 4.6514,
      "reviewCount": 588,
      "badge": "More Flavors Available"
    },
    {
      "eCode": "26OPTAFITNMPLFRV2CSPW",
      "name": "Optimum Nutrition Pre-Workout Amplifier Powder - 20 Servings",
      "offerPriceRange": [
        24.99,
        24.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "550",
          "image": "https://dks.scene7.com/is/image/dkscdn/26OPTAFITNMPLFRV2CSPW/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 24.99,
          "offerPrice": 24.99,
          "inventory": 12,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "flavor": "Citrus Medley"
        }
      ],
      "brand": "Optimum Nutrition",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Exercise & Fitness",
        "Sports Accessories"
      ],
      "badge": "NewArrivals",
      "flavor": [
        "Citrus Medley"
      ]
    },
    {
      "eCode": "26GORUCASUCRTNHCL1YXQ",
      "name": "Gorilla Mind Creatine HCL - 100 Servings",
      "offerPriceRange": [
        49.99,
        49.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "551",
          "image": "https://dks.scene7.com/is/image/dkscdn/26GORUCASUCRTNHCL1YXQ/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 49.99,
          "offerPrice": 49.99,
          "inventory": 30,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "flavor": "Unflavored"
        }
      ],
      "brand": "Gorilla Mind",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Casual",
        "Sports Accessories"
      ],
      "badge": "NewArrivals",
      "flavor": [
        "Unflavored"
      ]
    },
    {
      "eCode": "26GORAFITNMDNTRCPWVBI",
      "name": "Gorilla Mind Gorilla Mode Nitric Stimulant Free Pre-Workout - 40 Servings",
      "offerPriceRange": [
        47.99,
        47.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "552",
          "image": "https://dks.scene7.com/is/image/dkscdn/26GORAFITNMDNTRCPWVBI/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 47.99,
          "offerPrice": 47.99,
          "inventory": 6,
          "shippingAvailable": true,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "flavor": "Cherry"
        }
      ],
      "brand": "Gorilla Mind",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Exercise & Fitness",
        "Sports Accessories"
      ],
      "badge": "NewArrivals",
      "flavor": [
        "Cherry"
      ]
    },
    {
      "eCode": "23LNXURYSBCKLD30SGEN",
      "name": "RYSE Element BCAA",
      "offerPriceRange": [
        19.99,
        19.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "553",
          "image": "https://dks.scene7.com/is/image/dkscdn/23LNXURYSBCKLD30SGEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 19.99,
          "offerPrice": 19.99,
          "inventory": 0,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "flavor": "Country Time Lemonade, Kool-Aid",
          "form": "Powder"
        }
      ],
      "brand": "RYSE",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "form": [
        "Powder"
      ],
      "dietAndNutrition": [
        "Gluten Free"
      ],
      "rating": 3.6667,
      "reviewCount": 9,
      "badge": "More Flavors Available",
      "flavor": [
        "Country Time Lemonade, Kool-Aid"
      ]
    },
    {
      "eCode": "22KOUUGHSTWHY2LBNGEN",
      "name": "GHOST Whey 2lb Protein Powder",
      "offerPriceRange": [
        49.99,
        49.99
      ],
      "sale": false,
      "defaultImage": "../assets/placeholder.svg",
      "colorList": [],
      "colorSwatchAsset": [],
      "promoMsg": "",
      "variants": [
        {
          "sku": "554",
          "image": "https://dks.scene7.com/is/image/dkscdn/22KOUUGHSTWHY2LBNGEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 49.99,
          "offerPrice": 49.99,
          "inventory": 9,
          "shippingAvailable": true,
          "pickupAvailable": false,
          "samedaydeliveryAvailable": false,
          "flavor": "Dessert",
          "form": "Powder"
        },
        {
          "sku": "555",
          "image": "https://dks.scene7.com/is/image/dkscdn/22KOUUGHSTWHY2LBNGEN/?hei=300&wid=300&op_sharpen=1",
          "listPrice": 49.99,
          "offerPrice": 49.99,
          "inventory": 26,
          "shippingAvailable": false,
          "pickupAvailable": true,
          "samedaydeliveryAvailable": true,
          "flavor": "Cereal Milk, Chips Ahoy, Cinnabon, Oreo",
          "form": "Powder"
        }
      ],
      "brand": "GHOST",
      "gender": [
        "Unisex"
      ],
      "productType": [
        "Dietary Supplements"
      ],
      "activity": [
        "Sports Accessories"
      ],
      "form": [
        "Powder"
      ],
      "flavor": [
        "Dessert",
        "Cereal Milk, Chips Ahoy, Cinnabon, Oreo"
      ],
      "dietAndNutrition": [
        "Gluten Free"
      ],
      "rating": 4.6986,
      "reviewCount": 73,
      "badge": "More Flavors Available"
    }
  ]
};
