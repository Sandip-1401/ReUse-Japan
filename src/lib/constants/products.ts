export const DEFAULT_CATEGORIES = [
   { slug: "electronics", name: "Electronics", jpName: "家電・スマホ", sortOrder: 1 },
   { slug: "fashion", name: "Fashion", jpName: "ファッション", sortOrder: 2 },
   { slug: "home-living", name: "Home & Living", jpName: "インテリア・生活", sortOrder: 3 },
   { slug: "books-media", name: "Books & Media", jpName: "本・音楽・ゲーム", sortOrder: 4 },
   { slug: "hobbies", name: "Hobbies & Collectibles", jpName: "ホビー・グッズ", sortOrder: 5 },
   { slug: "sports", name: "Sports & Outdoors", jpName: "スポーツ・アウトドア", sortOrder: 6 },
   { slug: "other", name: "Other", jpName: "その他", sortOrder: 7 },
] as const;

export const PRODUCT_CONDITIONS = [
   {
      value: "new_unused",
      label: "New / Unused",
      jpLabel: "新品・未使用",
      description: "Unopened or brand new with tags.",
   },
   {
      value: "like_new",
      label: "Like New",
      jpLabel: "未使用に近い",
      description: "Used once or twice with no visible wear.",
   },
   {
      value: "good",
      label: "Good",
      jpLabel: "目立った傷や汚れなし",
      description: "Normal light use, clean and fully functional.",
   },
   {
      value: "fair",
      label: "Fair",
      jpLabel: "やや傷や汚れあり",
      description: "Noticeable signs of use, scratches, or minor flaws.",
   },
   {
      value: "poor",
      label: "Poor",
      jpLabel: "傷や汚れあり",
      description: "Heavy wear or defects; priced accordingly.",
   },
] as const;

export const DELIVERY_METHODS = [
   {
      value: "shipping",
      label: "Simulated Shipping",
      jpLabel: "配送のみ",
      description: "Shipped via domestic courier with tracking.",
   },
   {
      value: "pickup",
      label: "Local Pickup",
      jpLabel: "手渡しのみ",
      description: "In-person meetup at a public station or landmark.",
   },
   {
      value: "both",
      label: "Shipping or Pickup",
      jpLabel: "配送・手渡し可",
      description: "Buyer can choose either shipping or local meetup.",
   },
] as const;

export const PRODUCT_STATUSES = [
   { value: "active", label: "Active", jpLabel: "出品中" },
   { value: "draft", label: "Draft", jpLabel: "下書き" },
   { value: "removed", label: "Removed", jpLabel: "公開停止" },
] as const;

export const JAPAN_PREFECTURES = [
   "Hokkaido",
   "Aomori",
   "Iwate",
   "Miyagi",
   "Akita",
   "Yamagata",
   "Fukushima",
   "Ibaraki",
   "Tochigi",
   "Gunma",
   "Saitama",
   "Chiba",
   "Tokyo",
   "Kanagawa",
   "Niigata",
   "Toyama",
   "Ishikawa",
   "Fukui",
   "Yamanashi",
   "Nagano",
   "Gifu",
   "Shizuoka",
   "Aichi",
   "Mie",
   "Shiga",
   "Kyoto",
   "Osaka",
   "Hyogo",
   "Nara",
   "Wakayama",
   "Tottori",
   "Shimane",
   "Okayama",
   "Hiroshima",
   "Yamaguchi",
   "Tokushima",
   "Kagawa",
   "Ehime",
   "Kochi",
   "Fukuoka",
   "Saga",
   "Nagasaki",
   "Kumamoto",
   "Oita",
   "Miyazaki",
   "Kagoshima",
   "Okinawa",
] as const;

export type ProductCondition = (typeof PRODUCT_CONDITIONS)[number]["value"];
export type DeliveryMethod = (typeof DELIVERY_METHODS)[number]["value"];
export type ProductStatus = (typeof PRODUCT_STATUSES)[number]["value"];
export type JapanPrefecture = (typeof JAPAN_PREFECTURES)[number];

export const MAX_PRODUCT_IMAGES = 5;
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
export const MIN_PRICE_JPY = 100;
export const MAX_PRICE_JPY = 9_999_999;

const jpyFormatter = new Intl.NumberFormat("ja-JP", {
   style: "currency",
   currency: "JPY",
   maximumFractionDigits: 0,
});

export function formatJpy(amount: number): string {
   return jpyFormatter.format(amount);
}

export function findProductOption<T extends { value: string }>(
   options: readonly T[],
   value: string,
): T | undefined {
   return options.find((option) => option.value === value);
}
