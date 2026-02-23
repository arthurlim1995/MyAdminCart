export type Status = "Active" | "Inactive";
export type Category = "Electronics" | "Clothing" | "Home" | "Sports" | "Books";

export interface Product {
  id: number;
  name: string;
  description: string;
  category: Category;
  price: number;
  stock: number;
  status: Status;
  image?: string;
}
