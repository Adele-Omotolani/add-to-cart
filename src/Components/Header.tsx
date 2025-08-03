import React, { useReducer } from "react";
import { Link } from "react-router-dom";
import type { CartItem } from "../App";
import Logo from "../assets/Univecity-Blue-Horizontal-Logo-1024x188.png";
import { RiMenuFold3Fill, RiMenuFold4Fill } from "react-icons/ri";

interface HeaderProps {
  cart: CartItem[];
}

const Header: React.FC<HeaderProps> = ({ cart }) => {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const [state, dispatch] = useReducer(
    (
      state: { showMenu: boolean },
      action: { type: "toggle" | "open" | "close" }
    ) => {
      switch (action.type) {
        case "toggle":
          return { ...state, showMenu: !state.showMenu };
        case "open":
          return { ...state, showMenu: true };
        case "close":
          return { ...state, showMenu: false };
        default:
          return state;
      }
    },
    { showMenu: false }
  );

  return (
    <div className="fixed top-0 w-full z-50 bg-white">
      <div className="max-w-7xl mx-auto px-4 h-[15vh] flex items-center justify-between">
        <Link to="/">
          <div className="w-[150px] h-[40px]">
            <img
              src={Logo}
              alt="logo"
              className="h-full w-full object-contain"
            />
          </div>
        </Link>

        <div className="hidden md:flex w-[45%] justify-between items-center text-lg font-semibold">
          <ul className="flex w-full justify-between items-center">
            <Link to="/">
              <li>Home</li>
            </Link>
            <li>Menu</li>
            <li>Vendors</li>
            <Link to="/cart">
              <li>Cart({cartCount})</li>
            </Link>
          </ul>
        </div>

        <div className="flex md:hidden w-[60%] justify-end pr-4 items-center">
          {state.showMenu ? (
            <RiMenuFold3Fill
              size={40}
              onClick={() => dispatch({ type: "toggle" })}
            />
          ) : (
            <RiMenuFold4Fill
              size={40}
              onClick={() => dispatch({ type: "toggle" })}
            />
          )}
        </div>
      </div>

      {state.showMenu && (
        <div className="md:hidden px-4 pt-2 pb-4 bg-gray-800 text-white space-y-2">
          <ul className="space-y-2 text-lg font-semibold">
            <Link to="/">
              <li>Home</li>
            </Link>
            <li>Menu</li>
            <li>Vendors</li>
            <Link to="/cart">
              <li>Cart({cartCount})</li>
            </Link>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Header;
