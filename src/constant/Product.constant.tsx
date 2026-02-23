import { Category } from "@/interface/Product.interface";

export const productCategory: Category[] = [
  "Electronics",
  "Clothing",
  "Home",
  "Sports",
  "Books",
];

export const productCategoryColors: Record<Category, string> = {
  Electronics: "#60a5fa",
  Clothing: "#f472b6",
  Home: "#a78bfa",
  Sports: "#34d399",
  Books: "#fbbf24",
};
