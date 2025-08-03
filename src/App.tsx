import React, { useReducer } from "react";
import AllScreen from "./Layout/AllScreen";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  description?:string
}

export type Action =
  | { type: "addToCart"; payload: CartItem }
  | { type: "delete"; payload: string }
  | { type: "increase"; payload: string }
  | { type: "decrease"; payload: string }
  | { type: "clearCart" };

const reducer = (state: CartItem[], action: Action): CartItem[] => {
  switch (action.type) {
    case "addToCart": {
      const exists = state.find((item) => item.id === action.payload.id);
      if (exists) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, action.payload];
    }

    case "delete":
      return state.filter((item) => item.id !== action.payload);

    case "increase":
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    case "decrease":
      return state.map((item) =>
        item.id === action.payload && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );

    case "clearCart":
      return [];

    default:
      return state;
  }
};

const App: React.FC = () => {
  const [cart, dispatch] = useReducer(reducer, []);

  return <AllScreen cart={cart} dispatch={dispatch} />;
};

export default App;
