import React from "react";
import type { CartItem, Action } from "../App";
import CartItems from "../Components/CartItems" // The single item box

interface CartProps {
  cart: CartItem[];
  dispatch: React.Dispatch<Action>;
}

const Cart: React.FC<CartProps> = ({ cart, dispatch }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="w-full min-h-[200px] h-auto flex flex-col bg-white overflow-x-auto mt-[100px]">
      <div className="w-full flex justify-center items-center flex-col">
        
        <div className="w-[90%] h-20 flex justify-between items-center text-base font-sans">
          <p className="text-2xl font-bold">Your Cart</p>
          <p>Total Quantity: {totalQuantity}</p>
          <p>Total: ${total}</p>
          <p
            onClick={() => dispatch({ type: "clearCart" })}
            className="hover:cursor-pointer text-red-500"
          >
            Clear Cart
          </p>
        </div>

        {/* Cart Items List */}
        <div className="w-[90%] max-h-[500px] bg-blue-50 flex flex-col gap-4 overflow-y-auto py-4">
          {cart.length === 0 ? (
            <p className="text-center w-full py-8">Cart is empty.</p>
          ) : (
            cart.map((item) => (
              <CartItems key={item.id} item={item} dispatch={dispatch} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
