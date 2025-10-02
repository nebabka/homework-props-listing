export interface MainImage {
  url_570xN: string;
}

export interface Product {
  listing_id: number;
  url: string;
  MainImage: { url_570xN: string };
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}
