import { OrderStatus } from "@/interface/Order.interface";

export const STATUS_COLORS: Record<OrderStatus, string> = {
  Delivered: "#03fc30",
  Processing: "#f7960f",
  Shipped: "#ea07fa",
  Cancelled: "#d4082e",
};
