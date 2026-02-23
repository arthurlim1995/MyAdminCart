import { put, takeEvery } from "redux-saga/effects";
import { createAction } from "@reduxjs/toolkit";
import axios from "axios";
import {
  CartProduct,
  MockCart,
  OrderRow,
  OrderStatus,
} from "../interface/Order.interface";
import {
  setOrderError,
  setOrderLoading,
  setOrders,
} from "../slice/Order.reducer";
import { MOCK_CUSTOMER_NAME, MOCK_STATUS } from "@/mock/Orders.mock";

function mockStatus(id: number): OrderStatus {
  return MOCK_STATUS[id % MOCK_STATUS.length];
}

function mockCustomer(userId: number): string {
  return MOCK_CUSTOMER_NAME[(userId - 1) % MOCK_CUSTOMER_NAME.length];
}

function totalProd(products: MockCart["products"]): number {
  return parseFloat(
    products
      .reduce((sum, p) => sum + p.productId * p.quantity * 0.8, 0)
      .toFixed(2)
  );
}

export function* fetchOrders() {
  try {
    yield put(setOrderLoading(true));
    yield put(setOrderError(null));

    let carts: MockCart[] = [];
    let errorMsg = "";

    yield axios
      .get("https://fakestoreapi.com/carts")
      .then((res) => {
        console.log("fetchOrders response", res.data);
        carts = res.data;
      })
      .catch((err) => {
        console.error("fetchOrders axios error", err);
        errorMsg = err?.message ?? "Something went wrong";
      });

    if (errorMsg) {
      yield put(setOrderError(errorMsg));
      return;
    }

    console.log("cart", carts);

    const orders: OrderRow[] = carts.map((cart) => ({
      id: cart.id,
      customerName: mockCustomer(cart.userId),
      date: cart.date,
      total: totalProd(cart.products),
      itemCount: cart.products.reduce(
        (s: number, p: CartProduct) => s + p.quantity,
        0
      ),
      status: mockStatus(cart.id),
      products: cart.products,
    }));

    yield put(setOrders(orders));
  } catch (err) {
    console.log("fetchOrders unexpected error", err);
  } finally {
    yield put(setOrderLoading(false));
  }
}

export function* OrderSaga() {
  yield takeEvery(fetchOrdersAction.type, fetchOrders);
}

export const fetchOrdersAction = createAction("fetchOrdersAction");

export default OrderSaga;
