export type PhoneFinishVariant =
  | "violet"
  | "sky"
  | "obsidian"
  | "mint"
  | "sand"
  | "cobalt";

export interface PhoneVariant {
  id: string;
  label: string;
  resaleValue: number;
}

export interface PhoneModelItem {
  id: string;
  name: string;
  series: string;
  specs: string;
  variant: PhoneFinishVariant;
  imageUrl?: string | null;
  variants: PhoneVariant[];
}

export interface BrandModelCatalog {
  seriesTabs: string[];
  models: PhoneModelItem[];
}

export const PHONE_MODELS_BY_BRAND: Record<string, BrandModelCatalog> = {
  apple: {
    seriesTabs: [
      "iPhone 16 Series",
      "iPhone 15 Series",
      "iPhone 14 & 13",
      "iPhone SE & Older",
    ],
    models: [
      {
        id: "iphone-16-pro-max",
        name: "iPhone 16 Pro Max",
        series: "iPhone 16 Series",
        specs: "5G · 256GB – 1TB",
        variant: "sand",
        variants: [
          { id: "256gb", label: "256 GB", resaleValue: 88500 },
          { id: "512gb", label: "512 GB", resaleValue: 96000 },
          { id: "1tb", label: "1 TB", resaleValue: 105000 },
        ],
      },
      {
        id: "iphone-16-pro",
        name: "iPhone 16 Pro",
        series: "iPhone 16 Series",
        specs: "5G · 128GB – 1TB",
        variant: "obsidian",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 75500 },
          { id: "256gb", label: "256 GB", resaleValue: 81500 },
          { id: "512gb", label: "512 GB", resaleValue: 89000 },
          { id: "1tb", label: "1 TB", resaleValue: 96500 },
        ],
      },
      {
        id: "iphone-16-plus",
        name: "iPhone 16 Plus",
        series: "iPhone 16 Series",
        specs: "5G · 128GB – 512GB",
        variant: "cobalt",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 55000 },
          { id: "256gb", label: "256 GB", resaleValue: 60500 },
          { id: "512gb", label: "512 GB", resaleValue: 66000 },
        ],
      },
      {
        id: "iphone-16",
        name: "iPhone 16",
        series: "iPhone 16 Series",
        specs: "5G · 128GB – 512GB",
        variant: "mint",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 49500 },
          { id: "256gb", label: "256 GB", resaleValue: 54500 },
          { id: "512gb", label: "512 GB", resaleValue: 60000 },
        ],
      },
      {
        id: "iphone-16e",
        name: "iPhone 16e",
        series: "iPhone 16 Series",
        specs: "5G · 128GB – 512GB",
        variant: "obsidian",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 38500 },
          { id: "256gb", label: "256 GB", resaleValue: 42500 },
          { id: "512gb", label: "512 GB", resaleValue: 47000 },
        ],
      },
      {
        id: "iphone-15-pro-max",
        name: "iPhone 15 Pro Max",
        series: "iPhone 15 Series",
        specs: "5G · 256GB – 1TB",
        variant: "sky",
        variants: [
          { id: "256gb", label: "256 GB", resaleValue: 71500 },
          { id: "512gb", label: "512 GB", resaleValue: 77500 },
          { id: "1tb", label: "1 TB", resaleValue: 83500 },
        ],
      },
      {
        id: "iphone-15-pro",
        name: "iPhone 15 Pro",
        series: "iPhone 15 Series",
        specs: "5G · 128GB – 1TB",
        variant: "sand",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 60500 },
          { id: "256gb", label: "256 GB", resaleValue: 65500 },
          { id: "512gb", label: "512 GB", resaleValue: 71000 },
          { id: "1tb", label: "1 TB", resaleValue: 76500 },
        ],
      },
      {
        id: "iphone-15-plus",
        name: "iPhone 15 Plus",
        series: "iPhone 15 Series",
        specs: "5G · 128GB – 512GB",
        variant: "mint",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 42500 },
          { id: "256gb", label: "256 GB", resaleValue: 46500 },
          { id: "512gb", label: "512 GB", resaleValue: 51000 },
        ],
      },
      {
        id: "iphone-15",
        name: "iPhone 15",
        series: "iPhone 15 Series",
        specs: "5G · 128GB – 512GB",
        variant: "sky",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 39500 },
          { id: "256gb", label: "256 GB", resaleValue: 43500 },
          { id: "512gb", label: "512 GB", resaleValue: 47500 },
        ],
      },
      {
        id: "iphone-14-pro-max",
        name: "iPhone 14 Pro Max",
        series: "iPhone 14 & 13",
        specs: "5G · 128GB – 1TB",
        variant: "violet",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 53500 },
          { id: "256gb", label: "256 GB", resaleValue: 57500 },
          { id: "512gb", label: "512 GB", resaleValue: 62000 },
          { id: "1tb", label: "1 TB", resaleValue: 66500 },
        ],
      },
      {
        id: "iphone-14-pro",
        name: "iPhone 14 Pro",
        series: "iPhone 14 & 13",
        specs: "5G · 128GB – 1TB",
        variant: "violet",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 46500 },
          { id: "256gb", label: "256 GB", resaleValue: 50500 },
          { id: "512gb", label: "512 GB", resaleValue: 54500 },
          { id: "1tb", label: "1 TB", resaleValue: 58500 },
        ],
      },
      {
        id: "iphone-14",
        name: "iPhone 14",
        series: "iPhone 14 & 13",
        specs: "5G · 128GB – 512GB",
        variant: "sky",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 30500 },
          { id: "256gb", label: "256 GB", resaleValue: 33500 },
          { id: "512gb", label: "512 GB", resaleValue: 36500 },
        ],
      },
      {
        id: "iphone-13-pro",
        name: "iPhone 13 Pro",
        series: "iPhone 14 & 13",
        specs: "5G · 128GB – 1TB",
        variant: "cobalt",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 37500 },
          { id: "256gb", label: "256 GB", resaleValue: 41000 },
          { id: "512gb", label: "512 GB", resaleValue: 44500 },
          { id: "1tb", label: "1 TB", resaleValue: 47500 },
        ],
      },
      {
        id: "iphone-13",
        name: "iPhone 13",
        series: "iPhone 14 & 13",
        specs: "5G · 128GB – 512GB",
        variant: "mint",
        variants: [
          { id: "128gb", label: "128 GB", resaleValue: 25500 },
          { id: "256gb", label: "256 GB", resaleValue: 28000 },
          { id: "512gb", label: "512 GB", resaleValue: 30500 },
        ],
      },
      {
        id: "iphone-se-3",
        name: "iPhone SE (3rd Gen)",
        series: "iPhone SE & Older",
        specs: "5G · 64GB – 256GB",
        variant: "obsidian",
        variants: [
          { id: "64gb", label: "64 GB", resaleValue: 14500 },
          { id: "128gb", label: "128 GB", resaleValue: 16800 },
          { id: "256gb", label: "256 GB", resaleValue: 18900 },
        ],
      },
      {
        id: "iphone-12",
        name: "iPhone 12",
        series: "iPhone SE & Older",
        specs: "5G · 64GB – 256GB",
        variant: "violet",
        variants: [
          { id: "64gb", label: "64 GB", resaleValue: 16500 },
          { id: "128gb", label: "128 GB", resaleValue: 18800 },
          { id: "256gb", label: "256 GB", resaleValue: 21000 },
        ],
      },
    ],
  },
  samsung: {
    seriesTabs: [
      "Galaxy S Series",
      "Galaxy Z Series",
      "Galaxy A Series",
      "Galaxy M & F Series",
    ],
    models: [
      {
        id: "galaxy-s25-ultra",
        name: "Galaxy S25 Ultra",
        series: "Galaxy S Series",
        specs: "5G · 12GB + 256GB",
        variant: "cobalt",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 78500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 85000 },
          { id: "12-1tb", label: "12 GB / 1 TB", resaleValue: 93000 },
        ],
      },
      {
        id: "galaxy-s25-plus",
        name: "Galaxy S25+",
        series: "Galaxy S Series",
        specs: "5G · 12GB + 256GB",
        variant: "sky",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 60500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 66500 },
        ],
      },
      {
        id: "galaxy-s25",
        name: "Galaxy S25",
        series: "Galaxy S Series",
        specs: "5G · 12GB + 128GB",
        variant: "mint",
        variants: [
          { id: "12-128", label: "12 GB / 128 GB", resaleValue: 48500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 53000 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 58000 },
        ],
      },
      {
        id: "galaxy-s24-ultra",
        name: "Galaxy S24 Ultra",
        series: "Galaxy S Series",
        specs: "5G · 12GB + 256GB",
        variant: "sand",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 62000 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 67500 },
          { id: "12-1tb", label: "12 GB / 1 TB", resaleValue: 74000 },
        ],
      },
      {
        id: "galaxy-s24-fe",
        name: "Galaxy S24 FE",
        series: "Galaxy S Series",
        specs: "5G · 8GB + 128GB",
        variant: "mint",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 30500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 33500 },
        ],
      },
      {
        id: "galaxy-s23-ultra",
        name: "Galaxy S23 Ultra",
        series: "Galaxy S Series",
        specs: "5G · 12GB + 256GB",
        variant: "obsidian",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 45500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 49500 },
          { id: "12-1tb", label: "12 GB / 1 TB", resaleValue: 54000 },
        ],
      },
      {
        id: "galaxy-z-fold6",
        name: "Galaxy Z Fold6",
        series: "Galaxy Z Series",
        specs: "5G · 12GB + 256GB",
        variant: "cobalt",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 79000 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 85000 },
          { id: "12-1tb", label: "12 GB / 1 TB", resaleValue: 92000 },
        ],
      },
      {
        id: "galaxy-z-flip6",
        name: "Galaxy Z Flip6",
        series: "Galaxy Z Series",
        specs: "5G · 12GB + 256GB",
        variant: "mint",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 47500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 52000 },
        ],
      },
      {
        id: "galaxy-a55-5g",
        name: "Galaxy A55 5G",
        series: "Galaxy A Series",
        specs: "5G · 8GB + 256GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 19500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 21500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 23500 },
        ],
      },
      {
        id: "galaxy-a35-5g",
        name: "Galaxy A35 5G",
        series: "Galaxy A Series",
        specs: "5G · 8GB + 128GB",
        variant: "violet",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 14800 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 16500 },
        ],
      },
      {
        id: "galaxy-a54-5g",
        name: "Galaxy A54 5G",
        series: "Galaxy A Series",
        specs: "5G · 8GB + 128GB",
        variant: "mint",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 14200 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 15900 },
        ],
      },
      {
        id: "galaxy-m35-5g",
        name: "Galaxy M35 5G",
        series: "Galaxy M & F Series",
        specs: "5G · 6GB + 128GB",
        variant: "sky",
        variants: [
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 10200 },
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 11400 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 12800 },
        ],
      },
      {
        id: "galaxy-f55-5g",
        name: "Galaxy F55 5G",
        series: "Galaxy M & F Series",
        specs: "5G · 8GB + 128GB",
        variant: "sand",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 12500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 14000 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 15400 },
        ],
      },
    ],
  },
  oneplus: {
    seriesTabs: [
      "OnePlus Flagship",
      "OnePlus R Series",
      "OnePlus Nord",
      "OnePlus Open",
    ],
    models: [
      {
        id: "oneplus-13",
        name: "OnePlus 13",
        series: "OnePlus Flagship",
        specs: "5G · 12GB + 256GB",
        variant: "cobalt",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 47500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 52500 },
          { id: "24-1tb", label: "24 GB / 1 TB", resaleValue: 59000 },
        ],
      },
      {
        id: "oneplus-13r",
        name: "OnePlus 13R",
        series: "OnePlus R Series",
        specs: "5G · 12GB + 256GB",
        variant: "sand",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 28500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 32000 },
        ],
      },
      {
        id: "oneplus-12",
        name: "OnePlus 12",
        series: "OnePlus Flagship",
        specs: "5G · 12GB + 256GB",
        variant: "mint",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 34500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 38500 },
        ],
      },
      {
        id: "oneplus-12r",
        name: "OnePlus 12R",
        series: "OnePlus R Series",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 22500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 24500 },
          { id: "16-256", label: "16 GB / 256 GB", resaleValue: 26800 },
        ],
      },
      {
        id: "oneplus-11-5g",
        name: "OnePlus 11 5G",
        series: "OnePlus Flagship",
        specs: "5G · 8GB + 128GB",
        variant: "obsidian",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 22000 },
          { id: "16-256", label: "16 GB / 256 GB", resaleValue: 25500 },
        ],
      },
      {
        id: "oneplus-11r-5g",
        name: "OnePlus 11R 5G",
        series: "OnePlus R Series",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 16800 },
          { id: "16-256", label: "16 GB / 256 GB", resaleValue: 19200 },
        ],
      },
      {
        id: "oneplus-nord-4",
        name: "OnePlus Nord 4",
        series: "OnePlus Nord",
        specs: "5G · 8GB + 256GB",
        variant: "mint",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 17500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 19200 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 21000 },
        ],
      },
      {
        id: "oneplus-nord-ce-4",
        name: "OnePlus Nord CE 4",
        series: "OnePlus Nord",
        specs: "5G · 8GB + 128GB",
        variant: "mint",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 13800 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 15200 },
        ],
      },
      {
        id: "oneplus-nord-ce-4-lite",
        name: "OnePlus Nord CE 4 Lite",
        series: "OnePlus Nord",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 10500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 11800 },
        ],
      },
      {
        id: "oneplus-open",
        name: "OnePlus Open",
        series: "OnePlus Open",
        specs: "5G · 16GB + 512GB",
        variant: "obsidian",
        variants: [
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 64000 },
        ],
      },
    ],
  },
  google: {
    seriesTabs: [
      "Pixel 9 Series",
      "Pixel 8 Series",
      "Pixel 7 & 6 Series",
      "Pixel Fold",
    ],
    models: [
      {
        id: "pixel-9-pro-xl",
        name: "Pixel 9 Pro XL",
        series: "Pixel 9 Series",
        specs: "5G · 16GB + 256GB",
        variant: "obsidian",
        variants: [
          { id: "16-256", label: "16 GB / 256 GB", resaleValue: 64500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 70000 },
        ],
      },
      {
        id: "pixel-9-pro",
        name: "Pixel 9 Pro",
        series: "Pixel 9 Series",
        specs: "5G · 16GB + 256GB",
        variant: "sand",
        variants: [
          { id: "16-256", label: "16 GB / 256 GB", resaleValue: 56500 },
        ],
      },
      {
        id: "pixel-9",
        name: "Pixel 9",
        series: "Pixel 9 Series",
        specs: "5G · 12GB + 256GB",
        variant: "mint",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 42500 },
        ],
      },
      {
        id: "pixel-9-pro-fold",
        name: "Pixel 9 Pro Fold",
        series: "Pixel Fold",
        specs: "5G · 16GB + 256GB",
        variant: "obsidian",
        variants: [
          { id: "16-256", label: "16 GB / 256 GB", resaleValue: 84000 },
        ],
      },
      {
        id: "pixel-8-pro",
        name: "Pixel 8 Pro",
        series: "Pixel 8 Series",
        specs: "5G · 12GB + 128GB",
        variant: "sky",
        variants: [
          { id: "12-128", label: "12 GB / 128 GB", resaleValue: 33500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 36500 },
        ],
      },
      {
        id: "pixel-8",
        name: "Pixel 8",
        series: "Pixel 8 Series",
        specs: "5G · 8GB + 128GB",
        variant: "sand",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 27500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 30200 },
        ],
      },
      {
        id: "pixel-8a",
        name: "Pixel 8a",
        series: "Pixel 8 Series",
        specs: "5G · 8GB + 128GB",
        variant: "cobalt",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 23500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 26000 },
        ],
      },
      {
        id: "pixel-7-pro",
        name: "Pixel 7 Pro",
        series: "Pixel 7 & 6 Series",
        specs: "5G · 12GB + 128GB",
        variant: "sand",
        variants: [
          { id: "12-128", label: "12 GB / 128 GB", resaleValue: 24500 },
        ],
      },
      {
        id: "pixel-7",
        name: "Pixel 7",
        series: "Pixel 7 & 6 Series",
        specs: "5G · 8GB + 128GB",
        variant: "mint",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 19500 },
        ],
      },
      {
        id: "pixel-7a",
        name: "Pixel 7a",
        series: "Pixel 7 & 6 Series",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 16500 },
        ],
      },
      {
        id: "pixel-6a",
        name: "Pixel 6a",
        series: "Pixel 7 & 6 Series",
        specs: "5G · 6GB + 128GB",
        variant: "obsidian",
        variants: [
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 12200 },
        ],
      },
    ],
  },
  xiaomi: {
    seriesTabs: [
      "Xiaomi Number Series",
      "Xiaomi Civi",
      "Xiaomi Pro & Ultra",
      "Other",
    ],
    models: [
      {
        id: "xiaomi-15-ultra",
        name: "Xiaomi 15 Ultra",
        series: "Xiaomi Pro & Ultra",
        specs: "5G · 16GB + 512GB",
        variant: "obsidian",
        variants: [
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 66500 },
        ],
      },
      {
        id: "xiaomi-15",
        name: "Xiaomi 15",
        series: "Xiaomi Number Series",
        specs: "5G · 12GB + 512GB",
        variant: "mint",
        variants: [
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 42500 },
        ],
      },
      {
        id: "xiaomi-14-ultra",
        name: "Xiaomi 14 Ultra",
        series: "Xiaomi Pro & Ultra",
        specs: "5G · 16GB + 512GB",
        variant: "obsidian",
        variants: [
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 49500 },
        ],
      },
      {
        id: "xiaomi-14",
        name: "Xiaomi 14",
        series: "Xiaomi Number Series",
        specs: "5G · 12GB + 512GB",
        variant: "mint",
        variants: [
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 34500 },
        ],
      },
      {
        id: "xiaomi-14-civi",
        name: "Xiaomi 14 Civi",
        series: "Xiaomi Civi",
        specs: "5G · 8GB + 256GB",
        variant: "sky",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 21500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 24500 },
        ],
      },
      {
        id: "xiaomi-13-pro",
        name: "Xiaomi 13 Pro",
        series: "Xiaomi Pro & Ultra",
        specs: "5G · 12GB + 256GB",
        variant: "sand",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 28500 },
        ],
      },
      {
        id: "xiaomi-12-pro",
        name: "Xiaomi 12 Pro",
        series: "Xiaomi Pro & Ultra",
        specs: "5G · 8GB + 256GB",
        variant: "violet",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 17500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 19200 },
        ],
      },
      {
        id: "xiaomi-11i-hypercharge",
        name: "Xiaomi 11i HyperCharge",
        series: "Other",
        specs: "5G · 6GB + 128GB",
        variant: "sky",
        variants: [
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 8800 },
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 9600 },
        ],
      },
    ],
  },
  redmi: {
    seriesTabs: [
      "Redmi Note",
      "Redmi Number Series",
      "Redmi A",
      "Other",
    ],
    models: [
      {
        id: "redmi-note-14-pro-plus",
        name: "Redmi Note 14 Pro+ 5G",
        series: "Redmi Note",
        specs: "5G · 8GB + 256GB",
        variant: "violet",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 17500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 19200 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 21500 },
        ],
      },
      {
        id: "redmi-note-14-pro",
        name: "Redmi Note 14 Pro 5G",
        series: "Redmi Note",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 14200 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 15800 },
        ],
      },
      {
        id: "redmi-note-13-pro-plus",
        name: "Redmi Note 13 Pro+",
        series: "Redmi Note",
        specs: "5G · 12GB + 256GB",
        variant: "violet",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 14500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 15800 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 17400 },
        ],
      },
      {
        id: "redmi-note-13-pro",
        name: "Redmi Note 13 Pro",
        series: "Redmi Note",
        specs: "5G · 8GB + 256GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 11800 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 13100 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 14300 },
        ],
      },
      {
        id: "redmi-note-13",
        name: "Redmi Note 13",
        series: "Redmi Note",
        specs: "5G · 8GB + 128GB",
        variant: "obsidian",
        variants: [
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 8900 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 10200 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 11200 },
        ],
      },
      {
        id: "redmi-note-12-5g",
        name: "Redmi Note 12 5G",
        series: "Redmi Note",
        specs: "5G · 6GB + 128GB",
        variant: "violet",
        variants: [
          { id: "4-128", label: "4 GB / 128 GB", resaleValue: 7100 },
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 7800 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 8900 },
        ],
      },
      {
        id: "redmi-13-5g",
        name: "Redmi 13 5G",
        series: "Redmi Number Series",
        specs: "5G · 8GB + 256GB",
        variant: "sky",
        variants: [
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 7600 },
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 8400 },
        ],
      },
      {
        id: "redmi-12",
        name: "Redmi 12",
        series: "Redmi Number Series",
        specs: "4G · 4GB + 128GB",
        variant: "sky",
        variants: [
          { id: "4-128", label: "4 GB / 128 GB", resaleValue: 5200 },
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 5800 },
        ],
      },
      {
        id: "redmi-12-5g",
        name: "Redmi 12 5G",
        series: "Redmi Number Series",
        specs: "5G · 6GB + 128GB",
        variant: "mint",
        variants: [
          { id: "4-128", label: "4 GB / 128 GB", resaleValue: 6200 },
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 6900 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 7900 },
        ],
      },
      {
        id: "redmi-11-prime",
        name: "Redmi 11 Prime",
        series: "Redmi Number Series",
        specs: "4G · 4GB + 64GB",
        variant: "sand",
        variants: [
          { id: "4-64", label: "4 GB / 64 GB", resaleValue: 4300 },
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 5100 },
        ],
      },
      {
        id: "redmi-a3",
        name: "Redmi A3",
        series: "Redmi A",
        specs: "4G · 4GB + 64GB",
        variant: "mint",
        variants: [
          { id: "3-64", label: "3 GB / 64 GB", resaleValue: 3400 },
          { id: "4-128", label: "4 GB / 128 GB", resaleValue: 4100 },
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 4600 },
        ],
      },
      {
        id: "redmi-a2",
        name: "Redmi A2",
        series: "Redmi A",
        specs: "4G · 2GB + 64GB",
        variant: "sky",
        variants: [
          { id: "2-32", label: "2 GB / 32 GB", resaleValue: 2600 },
          { id: "2-64", label: "2 GB / 64 GB", resaleValue: 2950 },
          { id: "4-64", label: "4 GB / 64 GB", resaleValue: 3400 },
        ],
      },
      {
        id: "redmi-k50i",
        name: "Redmi K50i 5G",
        series: "Other",
        specs: "5G · 6GB + 128GB",
        variant: "cobalt",
        variants: [
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 9200 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 10600 },
        ],
      },
    ],
  },
  vivo: {
    seriesTabs: [
      "Vivo X Series",
      "Vivo V Series",
      "Vivo T Series",
      "Vivo Y Series",
    ],
    models: [
      {
        id: "vivo-x200-pro",
        name: "Vivo X200 Pro",
        series: "Vivo X Series",
        specs: "5G · 16GB + 512GB",
        variant: "cobalt",
        variants: [
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 61000 },
        ],
      },
      {
        id: "vivo-x200",
        name: "Vivo X200",
        series: "Vivo X Series",
        specs: "5G · 12GB + 256GB",
        variant: "mint",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 42500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 47000 },
        ],
      },
      {
        id: "vivo-x100-pro",
        name: "Vivo X100 Pro",
        series: "Vivo X Series",
        specs: "5G · 16GB + 512GB",
        variant: "obsidian",
        variants: [
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 43500 },
        ],
      },
      {
        id: "vivo-v40-pro",
        name: "Vivo V40 Pro",
        series: "Vivo V Series",
        specs: "5G · 8GB + 256GB",
        variant: "sky",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 29500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 33500 },
        ],
      },
      {
        id: "vivo-v40",
        name: "Vivo V40",
        series: "Vivo V Series",
        specs: "5G · 8GB + 128GB",
        variant: "violet",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 20500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 22200 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 25000 },
        ],
      },
      {
        id: "vivo-v30-pro",
        name: "Vivo V30 Pro",
        series: "Vivo V Series",
        specs: "5G · 8GB + 256GB",
        variant: "mint",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 22500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 25500 },
        ],
      },
      {
        id: "vivo-t3-ultra",
        name: "Vivo T3 Ultra",
        series: "Vivo T Series",
        specs: "5G · 8GB + 128GB",
        variant: "mint",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 18500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 20200 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 21800 },
        ],
      },
      {
        id: "vivo-t3-5g",
        name: "Vivo T3 5G",
        series: "Vivo T Series",
        specs: "5G · 8GB + 128GB",
        variant: "cobalt",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 11200 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 12600 },
        ],
      },
      {
        id: "vivo-y200-5g",
        name: "Vivo Y200 5G",
        series: "Vivo Y Series",
        specs: "5G · 8GB + 128GB",
        variant: "sand",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 10800 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 12000 },
        ],
      },
      {
        id: "vivo-y28-5g",
        name: "Vivo Y28 5G",
        series: "Vivo Y Series",
        specs: "5G · 6GB + 128GB",
        variant: "violet",
        variants: [
          { id: "4-128", label: "4 GB / 128 GB", resaleValue: 7400 },
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 8200 },
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 9100 },
        ],
      },
    ],
  },
  oppo: {
    seriesTabs: [
      "OPPO Find Series",
      "OPPO Reno Series",
      "OPPO F Series",
      "OPPO A Series",
    ],
    models: [
      {
        id: "oppo-find-x8-pro",
        name: "OPPO Find X8 Pro",
        series: "OPPO Find Series",
        specs: "5G · 16GB + 512GB",
        variant: "obsidian",
        variants: [
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 62500 },
        ],
      },
      {
        id: "oppo-find-x8",
        name: "OPPO Find X8",
        series: "OPPO Find Series",
        specs: "5G · 12GB + 256GB",
        variant: "sand",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 44500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 49500 },
        ],
      },
      {
        id: "oppo-reno-13-pro",
        name: "OPPO Reno 13 Pro",
        series: "OPPO Reno Series",
        specs: "5G · 12GB + 256GB",
        variant: "violet",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 31500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 34500 },
        ],
      },
      {
        id: "oppo-reno-13",
        name: "OPPO Reno 13",
        series: "OPPO Reno Series",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 22500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 24500 },
        ],
      },
      {
        id: "oppo-reno-12-pro",
        name: "OPPO Reno 12 Pro",
        series: "OPPO Reno Series",
        specs: "5G · 12GB + 256GB",
        variant: "sand",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 20500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 22800 },
        ],
      },
      {
        id: "oppo-reno-11-5g",
        name: "OPPO Reno 11 5G",
        series: "OPPO Reno Series",
        specs: "5G · 8GB + 128GB",
        variant: "mint",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 14500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 16200 },
        ],
      },
      {
        id: "oppo-f27-pro-plus",
        name: "OPPO F27 Pro+",
        series: "OPPO F Series",
        specs: "5G · 8GB + 128GB",
        variant: "cobalt",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 14800 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 16500 },
        ],
      },
      {
        id: "oppo-f25-pro-5g",
        name: "OPPO F25 Pro 5G",
        series: "OPPO F Series",
        specs: "5G · 8GB + 128GB",
        variant: "violet",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 12200 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 13600 },
        ],
      },
      {
        id: "oppo-a3-pro-5g",
        name: "OPPO A3 Pro 5G",
        series: "OPPO A Series",
        specs: "5G · 8GB + 128GB",
        variant: "obsidian",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 9800 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 11200 },
        ],
      },
    ],
  },
  realme: {
    seriesTabs: [
      "Realme GT Series",
      "Realme Number Series",
      "Realme Narzo",
      "Realme P & C Series",
    ],
    models: [
      {
        id: "realme-gt-7-pro",
        name: "Realme GT 7 Pro",
        series: "Realme GT Series",
        specs: "5G · 12GB + 256GB",
        variant: "sand",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 34500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 39000 },
        ],
      },
      {
        id: "realme-gt-6",
        name: "Realme GT 6",
        series: "Realme GT Series",
        specs: "5G · 8GB + 256GB",
        variant: "mint",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 22500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 24500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 27200 },
        ],
      },
      {
        id: "realme-gt-6t",
        name: "Realme GT 6T",
        series: "Realme GT Series",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 16800 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 18400 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 20500 },
        ],
      },
      {
        id: "realme-14-pro-plus",
        name: "Realme 14 Pro+ 5G",
        series: "Realme Number Series",
        specs: "5G · 8GB + 256GB",
        variant: "sand",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 18500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 20200 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 22000 },
        ],
      },
      {
        id: "realme-13-pro-plus",
        name: "Realme 13 Pro+ 5G",
        series: "Realme Number Series",
        specs: "5G · 8GB + 256GB",
        variant: "mint",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 17500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 19000 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 20800 },
        ],
      },
      {
        id: "realme-12-pro-plus",
        name: "Realme 12 Pro+ 5G",
        series: "Realme Number Series",
        specs: "5G · 8GB + 128GB",
        variant: "cobalt",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 14500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 15900 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 17200 },
        ],
      },
      {
        id: "realme-narzo-70-pro",
        name: "Realme Narzo 70 Pro",
        series: "Realme Narzo",
        specs: "5G · 8GB + 128GB",
        variant: "mint",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 10500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 11800 },
        ],
      },
      {
        id: "realme-p2-pro-5g",
        name: "Realme P2 Pro 5G",
        series: "Realme P & C Series",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 12400 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 14200 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 15600 },
        ],
      },
      {
        id: "realme-c65-5g",
        name: "Realme C65 5G",
        series: "Realme P & C Series",
        specs: "5G · 6GB + 128GB",
        variant: "obsidian",
        variants: [
          { id: "4-64", label: "4 GB / 64 GB", resaleValue: 5600 },
          { id: "4-128", label: "4 GB / 128 GB", resaleValue: 6300 },
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 7100 },
        ],
      },
    ],
  },
  motorola: {
    seriesTabs: [
      "Motorola Razr",
      "Motorola Edge",
      "Moto G Series",
      "Other",
    ],
    models: [
      {
        id: "motorola-razr-50-ultra",
        name: "Motorola Razr 50 Ultra",
        series: "Motorola Razr",
        specs: "5G · 12GB + 512GB",
        variant: "cobalt",
        variants: [
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 49500 },
        ],
      },
      {
        id: "motorola-razr-50",
        name: "Motorola Razr 50",
        series: "Motorola Razr",
        specs: "5G · 8GB + 256GB",
        variant: "sand",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 31500 },
        ],
      },
      {
        id: "motorola-edge-50-ultra",
        name: "Motorola Edge 50 Ultra",
        series: "Motorola Edge",
        specs: "5G · 12GB + 512GB",
        variant: "obsidian",
        variants: [
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 32500 },
        ],
      },
      {
        id: "motorola-edge-50-pro",
        name: "Motorola Edge 50 Pro",
        series: "Motorola Edge",
        specs: "5G · 8GB + 256GB",
        variant: "violet",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 18500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 20500 },
        ],
      },
      {
        id: "motorola-edge-50-fusion",
        name: "Motorola Edge 50 Fusion",
        series: "Motorola Edge",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 13200 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 14900 },
        ],
      },
      {
        id: "motorola-edge-50",
        name: "Motorola Edge 50",
        series: "Motorola Edge",
        specs: "5G · 8GB + 256GB",
        variant: "mint",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 15800 },
        ],
      },
      {
        id: "moto-g85-5g",
        name: "Moto G85 5G",
        series: "Moto G Series",
        specs: "5G · 8GB + 128GB",
        variant: "cobalt",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 10200 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 11800 },
        ],
      },
      {
        id: "moto-g64-5g",
        name: "Moto G64 5G",
        series: "Moto G Series",
        specs: "5G · 8GB + 128GB",
        variant: "mint",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 8200 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 9600 },
        ],
      },
      {
        id: "moto-g45-5g",
        name: "Moto G45 5G",
        series: "Other",
        specs: "5G · 4GB + 128GB",
        variant: "sky",
        variants: [
          { id: "4-128", label: "4 GB / 128 GB", resaleValue: 6100 },
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 7100 },
        ],
      },
    ],
  },
  nothing: {
    seriesTabs: ["Nothing Phone", "CMF by Nothing"],
    models: [
      {
        id: "nothing-phone-3a-pro",
        name: "Nothing Phone (3a) Pro",
        series: "Nothing Phone",
        specs: "5G · 8GB + 128GB",
        variant: "obsidian",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 19500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 21500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 23500 },
        ],
      },
      {
        id: "nothing-phone-3a",
        name: "Nothing Phone (3a)",
        series: "Nothing Phone",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 16200 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 17800 },
        ],
      },
      {
        id: "nothing-phone-2",
        name: "Nothing Phone (2)",
        series: "Nothing Phone",
        specs: "5G · 12GB + 256GB",
        variant: "obsidian",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 19500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 22000 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 24500 },
        ],
      },
      {
        id: "nothing-phone-2a-plus",
        name: "Nothing Phone (2a) Plus",
        series: "Nothing Phone",
        specs: "5G · 8GB + 256GB",
        variant: "sand",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 15800 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 17400 },
        ],
      },
      {
        id: "nothing-phone-2a",
        name: "Nothing Phone (2a)",
        series: "Nothing Phone",
        specs: "5G · 8GB + 128GB",
        variant: "obsidian",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 13200 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 14500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 15800 },
        ],
      },
      {
        id: "nothing-phone-1",
        name: "Nothing Phone (1)",
        series: "Nothing Phone",
        specs: "5G · 8GB + 128GB",
        variant: "sky",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 11200 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 12400 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 13500 },
        ],
      },
      {
        id: "cmf-phone-1",
        name: "CMF Phone 1",
        series: "CMF by Nothing",
        specs: "5G · 6GB + 128GB",
        variant: "mint",
        variants: [
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 9400 },
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 10500 },
        ],
      },
    ],
  },
  other: {
    seriesTabs: ["iQOO", "POCO", "ASUS & ROG", "Other Brands"],
    models: [
      {
        id: "iqoo-13",
        name: "iQOO 13",
        series: "iQOO",
        specs: "5G · 12GB + 256GB",
        variant: "obsidian",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 37500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 41500 },
        ],
      },
      {
        id: "iqoo-neo-9-pro",
        name: "iQOO Neo 9 Pro",
        series: "iQOO",
        specs: "5G · 8GB + 256GB",
        variant: "cobalt",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 20500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 22200 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 24000 },
        ],
      },
      {
        id: "iqoo-z9s-pro",
        name: "iQOO Z9s Pro",
        series: "iQOO",
        specs: "5G · 8GB + 128GB",
        variant: "sand",
        variants: [
          { id: "8-128", label: "8 GB / 128 GB", resaleValue: 14500 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 16000 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 17500 },
        ],
      },
      {
        id: "poco-f6",
        name: "POCO F6",
        series: "POCO",
        specs: "5G · 8GB + 256GB",
        variant: "obsidian",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 17500 },
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 19200 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 21000 },
        ],
      },
      {
        id: "poco-x6-pro",
        name: "POCO X6 Pro",
        series: "POCO",
        specs: "5G · 8GB + 256GB",
        variant: "sand",
        variants: [
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 14500 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 16800 },
        ],
      },
      {
        id: "poco-m6-pro-5g",
        name: "POCO M6 Pro 5G",
        series: "POCO",
        specs: "5G · 6GB + 128GB",
        variant: "sky",
        variants: [
          { id: "4-64", label: "4 GB / 64 GB", resaleValue: 5400 },
          { id: "4-128", label: "4 GB / 128 GB", resaleValue: 6100 },
          { id: "6-128", label: "6 GB / 128 GB", resaleValue: 6800 },
          { id: "8-256", label: "8 GB / 256 GB", resaleValue: 7800 },
        ],
      },
      {
        id: "rog-phone-8",
        name: "ROG Phone 8",
        series: "ASUS & ROG",
        specs: "5G · 12GB + 256GB",
        variant: "obsidian",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 49500 },
          { id: "16-512", label: "16 GB / 512 GB", resaleValue: 55000 },
        ],
      },
      {
        id: "sony-xperia-1-vi",
        name: "Sony Xperia 1 VI",
        series: "Other Brands",
        specs: "5G · 12GB + 256GB",
        variant: "mint",
        variants: [
          { id: "12-256", label: "12 GB / 256 GB", resaleValue: 52000 },
          { id: "12-512", label: "12 GB / 512 GB", resaleValue: 57000 },
        ],
      },
    ],
  },
};
