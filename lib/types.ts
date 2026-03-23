export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  location: string;
  seller_name: string;
  image_urls: string[];
  created_at: string;
};

export type CartItem = Product & { quantity: number };
