export interface CartProduct {
  productId: number;
  quantity: number;
}

export interface MockCart {
  id: number;
  userId: number;
  date: string;
  products: CartProduct[];
  __v: number;
}

export interface OrderRow {
  id: number;
  customerName: string;
  date: string;
  total: number;
  itemCount: number;
  status: OrderStatus;
  products: CartProduct[];
}

export type OrderStatus = "Delivered" | "Processing" | "Shipped" | "Cancelled";
