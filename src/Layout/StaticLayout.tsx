import React from "react";
import Header from "../Components/Header";
import { Outlet } from "react-router-dom";
import type { CartItem } from "../App";

interface StaticLayoutProps {
  cart: CartItem[];
}

const StaticLayout: React.FC<StaticLayoutProps> = ({ cart }) => {
  return (
    <div className="flex flex-col gap-20">
      <Header cart={cart} />
      <Outlet />
    </div>
  );
};

export default StaticLayout;
