import { all } from "redux-saga/effects";
import OrderSaga from "./Order.saga";

export default function* rootSaga() {
  yield all([OrderSaga()]);
}
