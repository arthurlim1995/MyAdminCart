import { Product } from "@/interface/Product.interface";

export const itemProduct: Product[] = [
  {
    id: 1,
    name: "Wireless Earbuds",
    description: "Noise cancelling, 24hr battery",
    category: "Electronics",
    price: 129,
    stock: 42,
    status: "Active",
  },
  {
    id: 2,
    name: "Running Shoes",
    description: "Lightweight mesh upper, foam sole",
    category: "Sports",
    price: 89,
    stock: 18,
    status: "Active",
  },
  {
    id: 3,
    name: "Desk Lamp",
    description: "LED, adjustable arm, USB-C charging",
    category: "Home",
    price: 74,
    stock: 0,
    status: "Inactive",
  },
  {
    id: 4,
    name: "Leather Wallet",
    description: "Full grain leather, RFID blocking",
    category: "Clothing",
    price: 49,
    stock: 77,
    status: "Active",
  },
  {
    id: 5,
    name: "React Deep Dive",
    description: "Advanced patterns & performance tips",
    category: "Books",
    price: 39,
    stock: 5,
    status: "Active",
  },
  {
    id: 6,
    name: "Phone Case",
    description: "Military-grade drop protection",
    category: "Electronics",
    price: 22,
    stock: 0,
    status: "Inactive",
  },
];

export const emptyProduct: Omit<Product, "id"> = {
  name: "",
  description: "",
  category: "Electronics",
  price: 0,
  stock: 0,
  status: "Active",
  image: "",
};
