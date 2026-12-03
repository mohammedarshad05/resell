export type PhoneFinishVariant =
  | "violet"
  | "sky"
  | "obsidian"
  | "mint"
  | "sand"
  | "cobalt";

export interface PhoneModelItem {
  id: string;
  name: string;
  series: string;
  specs: string;
  variant: PhoneFinishVariant;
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
      { id: "iphone-16-pro-max", name: "iPhone 16 Pro Max", series: "iPhone 16 Series", specs: "5G · 256GB", variant: "sand" },
      { id: "iphone-16-pro", name: "iPhone 16 Pro", series: "iPhone 16 Series", specs: "5G · 128GB", variant: "obsidian" },
      { id: "iphone-16-plus", name: "iPhone 16 Plus", series: "iPhone 16 Series", specs: "5G · 128GB", variant: "cobalt" },
      { id: "iphone-16", name: "iPhone 16", series: "iPhone 16 Series", specs: "5G · 128GB", variant: "mint" },
      { id: "iphone-16e", name: "iPhone 16e", series: "iPhone 16 Series", specs: "5G · 128GB", variant: "obsidian" },
      { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max", series: "iPhone 15 Series", specs: "5G · 256GB", variant: "sky" },
      { id: "iphone-15-pro", name: "iPhone 15 Pro", series: "iPhone 15 Series", specs: "5G · 128GB", variant: "sand" },
      { id: "iphone-15-plus", name: "iPhone 15 Plus", series: "iPhone 15 Series", specs: "5G · 128GB", variant: "mint" },
      { id: "iphone-15", name: "iPhone 15", series: "iPhone 15 Series", specs: "5G · 128GB", variant: "sky" },
      { id: "iphone-14-pro-max", name: "iPhone 14 Pro Max", series: "iPhone 14 & 13", specs: "5G · 256GB", variant: "violet" },
      { id: "iphone-14-pro", name: "iPhone 14 Pro", series: "iPhone 14 & 13", specs: "5G · 128GB", variant: "violet" },
      { id: "iphone-14", name: "iPhone 14", series: "iPhone 14 & 13", specs: "5G · 128GB", variant: "sky" },
      { id: "iphone-13-pro", name: "iPhone 13 Pro", series: "iPhone 14 & 13", specs: "5G · 128GB", variant: "cobalt" },
      { id: "iphone-13", name: "iPhone 13", series: "iPhone 14 & 13", specs: "5G · 128GB", variant: "mint" },
      { id: "iphone-se-3", name: "iPhone SE (3rd Gen)", series: "iPhone SE & Older", specs: "5G · 64GB", variant: "obsidian" },
      { id: "iphone-12", name: "iPhone 12", series: "iPhone SE & Older", specs: "5G · 128GB", variant: "violet" },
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
      { id: "galaxy-s25-ultra", name: "Galaxy S25 Ultra", series: "Galaxy S Series", specs: "5G · 12GB + 256GB", variant: "cobalt" },
      { id: "galaxy-s25-plus", name: "Galaxy S25+", series: "Galaxy S Series", specs: "5G · 12GB + 256GB", variant: "sky" },
      { id: "galaxy-s25", name: "Galaxy S25", series: "Galaxy S Series", specs: "5G · 12GB + 128GB", variant: "mint" },
      { id: "galaxy-s24-ultra", name: "Galaxy S24 Ultra", series: "Galaxy S Series", specs: "5G · 12GB + 256GB", variant: "sand" },
      { id: "galaxy-s24-fe", name: "Galaxy S24 FE", series: "Galaxy S Series", specs: "5G · 8GB + 128GB", variant: "mint" },
      { id: "galaxy-s23-ultra", name: "Galaxy S23 Ultra", series: "Galaxy S Series", specs: "5G · 12GB + 256GB", variant: "obsidian" },
      { id: "galaxy-z-fold6", name: "Galaxy Z Fold6", series: "Galaxy Z Series", specs: "5G · 12GB + 256GB", variant: "cobalt" },
      { id: "galaxy-z-flip6", name: "Galaxy Z Flip6", series: "Galaxy Z Series", specs: "5G · 12GB + 256GB", variant: "mint" },
      { id: "galaxy-a55-5g", name: "Galaxy A55 5G", series: "Galaxy A Series", specs: "5G · 8GB + 256GB", variant: "sky" },
      { id: "galaxy-a35-5g", name: "Galaxy A35 5G", series: "Galaxy A Series", specs: "5G · 8GB + 128GB", variant: "violet" },
      { id: "galaxy-a54-5g", name: "Galaxy A54 5G", series: "Galaxy A Series", specs: "5G · 8GB + 128GB", variant: "mint" },
      { id: "galaxy-m35-5g", name: "Galaxy M35 5G", series: "Galaxy M & F Series", specs: "5G · 6GB + 128GB", variant: "sky" },
      { id: "galaxy-f55-5g", name: "Galaxy F55 5G", series: "Galaxy M & F Series", specs: "5G · 8GB + 128GB", variant: "sand" },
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
      { id: "oneplus-13", name: "OnePlus 13", series: "OnePlus Flagship", specs: "5G · 12GB + 256GB", variant: "cobalt" },
      { id: "oneplus-13r", name: "OnePlus 13R", series: "OnePlus R Series", specs: "5G · 12GB + 256GB", variant: "sand" },
      { id: "oneplus-12", name: "OnePlus 12", series: "OnePlus Flagship", specs: "5G · 12GB + 256GB", variant: "mint" },
      { id: "oneplus-12r", name: "OnePlus 12R", series: "OnePlus R Series", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "oneplus-11-5g", name: "OnePlus 11 5G", series: "OnePlus Flagship", specs: "5G · 8GB + 128GB", variant: "obsidian" },
      { id: "oneplus-11r-5g", name: "OnePlus 11R 5G", series: "OnePlus R Series", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "oneplus-nord-4", name: "OnePlus Nord 4", series: "OnePlus Nord", specs: "5G · 8GB + 256GB", variant: "mint" },
      { id: "oneplus-nord-ce-4", name: "OnePlus Nord CE 4", series: "OnePlus Nord", specs: "5G · 8GB + 128GB", variant: "mint" },
      { id: "oneplus-nord-ce-4-lite", name: "OnePlus Nord CE 4 Lite", series: "OnePlus Nord", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "oneplus-open", name: "OnePlus Open", series: "OnePlus Open", specs: "5G · 16GB + 512GB", variant: "obsidian" },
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
      { id: "pixel-9-pro-xl", name: "Pixel 9 Pro XL", series: "Pixel 9 Series", specs: "5G · 16GB + 256GB", variant: "obsidian" },
      { id: "pixel-9-pro", name: "Pixel 9 Pro", series: "Pixel 9 Series", specs: "5G · 16GB + 256GB", variant: "sand" },
      { id: "pixel-9", name: "Pixel 9", series: "Pixel 9 Series", specs: "5G · 12GB + 256GB", variant: "mint" },
      { id: "pixel-9-pro-fold", name: "Pixel 9 Pro Fold", series: "Pixel Fold", specs: "5G · 16GB + 256GB", variant: "obsidian" },
      { id: "pixel-8-pro", name: "Pixel 8 Pro", series: "Pixel 8 Series", specs: "5G · 12GB + 128GB", variant: "sky" },
      { id: "pixel-8", name: "Pixel 8", series: "Pixel 8 Series", specs: "5G · 8GB + 128GB", variant: "sand" },
      { id: "pixel-8a", name: "Pixel 8a", series: "Pixel 8 Series", specs: "5G · 8GB + 128GB", variant: "cobalt" },
      { id: "pixel-7-pro", name: "Pixel 7 Pro", series: "Pixel 7 & 6 Series", specs: "5G · 12GB + 128GB", variant: "sand" },
      { id: "pixel-7", name: "Pixel 7", series: "Pixel 7 & 6 Series", specs: "5G · 8GB + 128GB", variant: "mint" },
      { id: "pixel-7a", name: "Pixel 7a", series: "Pixel 7 & 6 Series", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "pixel-6a", name: "Pixel 6a", series: "Pixel 7 & 6 Series", specs: "5G · 6GB + 128GB", variant: "obsidian" },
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
      { id: "xiaomi-15-ultra", name: "Xiaomi 15 Ultra", series: "Xiaomi Pro & Ultra", specs: "5G · 16GB + 512GB", variant: "obsidian" },
      { id: "xiaomi-15", name: "Xiaomi 15", series: "Xiaomi Number Series", specs: "5G · 12GB + 512GB", variant: "mint" },
      { id: "xiaomi-14-ultra", name: "Xiaomi 14 Ultra", series: "Xiaomi Pro & Ultra", specs: "5G · 16GB + 512GB", variant: "obsidian" },
      { id: "xiaomi-14", name: "Xiaomi 14", series: "Xiaomi Number Series", specs: "5G · 12GB + 512GB", variant: "mint" },
      { id: "xiaomi-14-civi", name: "Xiaomi 14 Civi", series: "Xiaomi Civi", specs: "5G · 8GB + 256GB", variant: "sky" },
      { id: "xiaomi-13-pro", name: "Xiaomi 13 Pro", series: "Xiaomi Pro & Ultra", specs: "5G · 12GB + 256GB", variant: "sand" },
      { id: "xiaomi-12-pro", name: "Xiaomi 12 Pro", series: "Xiaomi Pro & Ultra", specs: "5G · 8GB + 256GB", variant: "violet" },
      { id: "xiaomi-11i-hypercharge", name: "Xiaomi 11i HyperCharge", series: "Other", specs: "5G · 6GB + 128GB", variant: "sky" },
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
      { id: "redmi-note-14-pro-plus", name: "Redmi Note 14 Pro+ 5G", series: "Redmi Note", specs: "5G · 8GB + 256GB", variant: "violet" },
      { id: "redmi-note-14-pro", name: "Redmi Note 14 Pro 5G", series: "Redmi Note", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "redmi-note-13-pro-plus", name: "Redmi Note 13 Pro+", series: "Redmi Note", specs: "5G · 12GB + 256GB", variant: "violet" },
      { id: "redmi-note-13-pro", name: "Redmi Note 13 Pro", series: "Redmi Note", specs: "5G · 8GB + 256GB", variant: "sky" },
      { id: "redmi-note-13", name: "Redmi Note 13", series: "Redmi Note", specs: "5G · 8GB + 128GB", variant: "obsidian" },
      { id: "redmi-note-12-5g", name: "Redmi Note 12 5G", series: "Redmi Note", specs: "5G · 6GB + 128GB", variant: "violet" },
      { id: "redmi-13-5g", name: "Redmi 13 5G", series: "Redmi Number Series", specs: "5G · 8GB + 256GB", variant: "sky" },
      { id: "redmi-12", name: "Redmi 12", series: "Redmi Number Series", specs: "4G · 128GB", variant: "sky" },
      { id: "redmi-12-5g", name: "Redmi 12 5G", series: "Redmi Number Series", specs: "5G · 6GB + 128GB", variant: "mint" },
      { id: "redmi-11-prime", name: "Redmi 11 Prime", series: "Redmi Number Series", specs: "4G · 64GB", variant: "sand" },
      { id: "redmi-a3", name: "Redmi A3", series: "Redmi A", specs: "4G · 64GB", variant: "mint" },
      { id: "redmi-a2", name: "Redmi A2", series: "Redmi A", specs: "4G · 64GB", variant: "sky" },
      { id: "redmi-k50i", name: "Redmi K50i 5G", series: "Other", specs: "5G · 6GB + 128GB", variant: "cobalt" },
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
      { id: "vivo-x200-pro", name: "Vivo X200 Pro", series: "Vivo X Series", specs: "5G · 16GB + 512GB", variant: "cobalt" },
      { id: "vivo-x200", name: "Vivo X200", series: "Vivo X Series", specs: "5G · 12GB + 256GB", variant: "mint" },
      { id: "vivo-x100-pro", name: "Vivo X100 Pro", series: "Vivo X Series", specs: "5G · 16GB + 512GB", variant: "obsidian" },
      { id: "vivo-v40-pro", name: "Vivo V40 Pro", series: "Vivo V Series", specs: "5G · 8GB + 256GB", variant: "sky" },
      { id: "vivo-v40", name: "Vivo V40", series: "Vivo V Series", specs: "5G · 8GB + 128GB", variant: "violet" },
      { id: "vivo-v30-pro", name: "Vivo V30 Pro", series: "Vivo V Series", specs: "5G · 8GB + 256GB", variant: "mint" },
      { id: "vivo-t3-ultra", name: "Vivo T3 Ultra", series: "Vivo T Series", specs: "5G · 8GB + 128GB", variant: "mint" },
      { id: "vivo-t3-5g", name: "Vivo T3 5G", series: "Vivo T Series", specs: "5G · 8GB + 128GB", variant: "cobalt" },
      { id: "vivo-y200-5g", name: "Vivo Y200 5G", series: "Vivo Y Series", specs: "5G · 8GB + 128GB", variant: "sand" },
      { id: "vivo-y28-5g", name: "Vivo Y28 5G", series: "Vivo Y Series", specs: "5G · 6GB + 128GB", variant: "violet" },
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
      { id: "oppo-find-x8-pro", name: "OPPO Find X8 Pro", series: "OPPO Find Series", specs: "5G · 16GB + 512GB", variant: "obsidian" },
      { id: "oppo-find-x8", name: "OPPO Find X8", series: "OPPO Find Series", specs: "5G · 12GB + 256GB", variant: "sand" },
      { id: "oppo-reno-13-pro", name: "OPPO Reno 13 Pro", series: "OPPO Reno Series", specs: "5G · 12GB + 256GB", variant: "violet" },
      { id: "oppo-reno-13", name: "OPPO Reno 13", series: "OPPO Reno Series", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "oppo-reno-12-pro", name: "OPPO Reno 12 Pro", series: "OPPO Reno Series", specs: "5G · 12GB + 256GB", variant: "sand" },
      { id: "oppo-reno-11-5g", name: "OPPO Reno 11 5G", series: "OPPO Reno Series", specs: "5G · 8GB + 128GB", variant: "mint" },
      { id: "oppo-f27-pro-plus", name: "OPPO F27 Pro+", series: "OPPO F Series", specs: "5G · 8GB + 128GB", variant: "cobalt" },
      { id: "oppo-f25-pro-5g", name: "OPPO F25 Pro 5G", series: "OPPO F Series", specs: "5G · 8GB + 128GB", variant: "violet" },
      { id: "oppo-a3-pro-5g", name: "OPPO A3 Pro 5G", series: "OPPO A Series", specs: "5G · 8GB + 128GB", variant: "obsidian" },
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
      { id: "realme-gt-7-pro", name: "Realme GT 7 Pro", series: "Realme GT Series", specs: "5G · 12GB + 256GB", variant: "sand" },
      { id: "realme-gt-6", name: "Realme GT 6", series: "Realme GT Series", specs: "5G · 8GB + 256GB", variant: "mint" },
      { id: "realme-gt-6t", name: "Realme GT 6T", series: "Realme GT Series", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "realme-14-pro-plus", name: "Realme 14 Pro+ 5G", series: "Realme Number Series", specs: "5G · 8GB + 256GB", variant: "sand" },
      { id: "realme-13-pro-plus", name: "Realme 13 Pro+ 5G", series: "Realme Number Series", specs: "5G · 8GB + 256GB", variant: "mint" },
      { id: "realme-12-pro-plus", name: "Realme 12 Pro+ 5G", series: "Realme Number Series", specs: "5G · 8GB + 128GB", variant: "cobalt" },
      { id: "realme-narzo-70-pro", name: "Realme Narzo 70 Pro", series: "Realme Narzo", specs: "5G · 8GB + 128GB", variant: "mint" },
      { id: "realme-p2-pro-5g", name: "Realme P2 Pro 5G", series: "Realme P & C Series", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "realme-c65-5g", name: "Realme C65 5G", series: "Realme P & C Series", specs: "5G · 6GB + 128GB", variant: "obsidian" },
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
      { id: "motorola-razr-50-ultra", name: "Motorola Razr 50 Ultra", series: "Motorola Razr", specs: "5G · 12GB + 512GB", variant: "cobalt" },
      { id: "motorola-razr-50", name: "Motorola Razr 50", series: "Motorola Razr", specs: "5G · 8GB + 256GB", variant: "sand" },
      { id: "motorola-edge-50-ultra", name: "Motorola Edge 50 Ultra", series: "Motorola Edge", specs: "5G · 12GB + 512GB", variant: "obsidian" },
      { id: "motorola-edge-50-pro", name: "Motorola Edge 50 Pro", series: "Motorola Edge", specs: "5G · 8GB + 256GB", variant: "violet" },
      { id: "motorola-edge-50-fusion", name: "Motorola Edge 50 Fusion", series: "Motorola Edge", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "motorola-edge-50", name: "Motorola Edge 50", series: "Motorola Edge", specs: "5G · 8GB + 256GB", variant: "mint" },
      { id: "moto-g85-5g", name: "Moto G85 5G", series: "Moto G Series", specs: "5G · 8GB + 128GB", variant: "cobalt" },
      { id: "moto-g64-5g", name: "Moto G64 5G", series: "Moto G Series", specs: "5G · 8GB + 128GB", variant: "mint" },
      { id: "moto-g45-5g", name: "Moto G45 5G", series: "Other", specs: "5G · 4GB + 128GB", variant: "sky" },
    ],
  },
  nothing: {
    seriesTabs: ["Nothing Phone", "CMF by Nothing"],
    models: [
      { id: "nothing-phone-3a-pro", name: "Nothing Phone (3a) Pro", series: "Nothing Phone", specs: "5G · 8GB + 128GB", variant: "obsidian" },
      { id: "nothing-phone-3a", name: "Nothing Phone (3a)", series: "Nothing Phone", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "nothing-phone-2", name: "Nothing Phone (2)", series: "Nothing Phone", specs: "5G · 12GB + 256GB", variant: "obsidian" },
      { id: "nothing-phone-2a-plus", name: "Nothing Phone (2a) Plus", series: "Nothing Phone", specs: "5G · 8GB + 256GB", variant: "sand" },
      { id: "nothing-phone-2a", name: "Nothing Phone (2a)", series: "Nothing Phone", specs: "5G · 8GB + 128GB", variant: "obsidian" },
      { id: "nothing-phone-1", name: "Nothing Phone (1)", series: "Nothing Phone", specs: "5G · 8GB + 128GB", variant: "sky" },
      { id: "cmf-phone-1", name: "CMF Phone 1", series: "CMF by Nothing", specs: "5G · 6GB + 128GB", variant: "mint" },
    ],
  },
  other: {
    seriesTabs: ["iQOO", "POCO", "ASUS & ROG", "Other Brands"],
    models: [
      { id: "iqoo-13", name: "iQOO 13", series: "iQOO", specs: "5G · 12GB + 256GB", variant: "obsidian" },
      { id: "iqoo-neo-9-pro", name: "iQOO Neo 9 Pro", series: "iQOO", specs: "5G · 8GB + 256GB", variant: "cobalt" },
      { id: "iqoo-z9s-pro", name: "iQOO Z9s Pro", series: "iQOO", specs: "5G · 8GB + 128GB", variant: "sand" },
      { id: "poco-f6", name: "POCO F6", series: "POCO", specs: "5G · 8GB + 256GB", variant: "obsidian" },
      { id: "poco-x6-pro", name: "POCO X6 Pro", series: "POCO", specs: "5G · 8GB + 256GB", variant: "sand" },
      { id: "poco-m6-pro-5g", name: "POCO M6 Pro 5G", series: "POCO", specs: "5G · 6GB + 128GB", variant: "sky" },
      { id: "rog-phone-8", name: "ROG Phone 8", series: "ASUS & ROG", specs: "5G · 12GB + 256GB", variant: "obsidian" },
      { id: "sony-xperia-1-vi", name: "Sony Xperia 1 VI", series: "Other Brands", specs: "5G · 12GB + 256GB", variant: "mint" },
    ],
  },
};
