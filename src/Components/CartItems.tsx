import React from "react";
import type { CartItem, Action } from "../App";

interface CartPageProps {
  item: CartItem;
  dispatch: React.Dispatch<Action>;
}

const CartItems: React.FC<CartPageProps> = ({ item, dispatch }) => {
  return (
    <div className="w-full min-h-[200px] flex gap-5 bg-white shadow-md p-4 items-center">
      {/* Image */}
      <div className="w-[200px] h-[200px] shadow-md">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title + Description */}
      <div className="flex flex-col justify-center w-[60%]">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <p className="text-sm text-gray-600">{item.description}</p>
      </div>

      {/* Price & Quantity Controls */}
      <div className="flex flex-col items-center justify-center w-[250px] text-lg font-bold">
        <p>${item.price}</p>
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => dispatch({ type: "decrease", payload: item.id })}
            className="bg-[#17355C]  text-white px-3 py-1 rounded"
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button
            onClick={() => dispatch({ type: "increase", payload: item.id })}
            className="bg-[#17355C] text-white px-3 py-1 rounded"
          >
            +
          </button>
        </div>
      </div>

      {/* Remove Button */}
      <div>
        <button
          onClick={() => dispatch({ type: "delete", payload: item.id })}
          className="bg-red-500 text-white px-4 py-2 font-semibold rounded"
        >
          REMOVE
        </button>
      </div>
    </div>
  );
};

export default CartItems;
