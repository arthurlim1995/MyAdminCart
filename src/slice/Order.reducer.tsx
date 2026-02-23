import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { OrderRow } from "../interface/Order.interface";

interface OrderState {
  orders: OrderRow[];
  loading: boolean;
  error: string | null;
  selectedOrder: OrderRow | null;
}

const initialState: OrderState = {
  orders: [],
  loading: false,
  error: null,
  selectedOrder: null,
};

const OrderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<OrderRow[]>) => {
      state.orders = action.payload;
    },
    setOrderLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setOrderError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setSelectedOrder: (state, action: PayloadAction<OrderRow | null>) => {
      state.selectedOrder = action.payload;
    },
  },
});

export const OrderReducer = OrderSlice.reducer;
export const { setOrders, setOrderLoading, setOrderError, setSelectedOrder } =
  OrderSlice.actions;
