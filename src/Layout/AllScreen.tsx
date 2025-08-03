import React from "react";
import { Routes, Route } from "react-router-dom";
import StaticLayout from "../Layout/StaticLayout";
import Home from "../Components/Home";
import DetailPage from "../Components/DetailPage";
import CartPage from "../Components/Cart";
import type { Action, CartItem } from "../App";

interface AllScreenProps {
  cart: CartItem[];
  dispatch: React.Dispatch<Action>;
}

const AllScreen: React.FC<AllScreenProps> = ({ cart, dispatch }) => {
  return (
    <Routes>
      <Route element={<StaticLayout cart={cart} />}>
        <Route path="/" element={<Home dispatch={dispatch} />} />
        <Route
          path="/cart"
          element={<CartPage cart={cart} dispatch={dispatch} />}
        />
        <Route
          path="/details/:id"
          element={<DetailPage dispatch={dispatch} />}
        />
      </Route>
    </Routes>
  );
};

export default AllScreen;
