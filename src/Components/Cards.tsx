import React from "react";
import { useNavigate } from "react-router-dom";
import type { CartItem } from "../App"; // adjust the path if needed

interface CardProps {
  id: string;
  name: string;
  category?: string;
  price: number;
  image: string;
  description?: string;
  dispatch: React.Dispatch<
    | { type: "addToCart"; payload: CartItem }
    | { type: "delete"; payload: string }
    | { type: "increase"; payload: string }
    | { type: "decrease"; payload: string }
    | { type: "clearCart" }
  >;
}

const Card: React.FC<CardProps> = ({ id, name, price, image, dispatch }) => {
  const navigate = useNavigate();

  const ViewDetails = () => {
    navigate(`/details/${id}`);
  };

  const handleAddToCart = () => {
    dispatch({
      type: "addToCart",
      payload: { id, name, price, image, quantity: 1,},
    });
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-lg gap-4 flex flex-col items-center justify-center">
      <img
        src={image}
        alt={name}
        className="w-[250px] h-56 object-cover rounded"
      />
      <div className="flex justify-between w-full items-center">
        <h2 className="text-xl font-bold mt-2">{name}</h2>
        <p className="text-green-600 font-semibold">₦{price}</p>
      </div>
      <div className="flex justify-between w-full items-center">
        <button
          onClick={ViewDetails}
          className="p-2 font-semibold cursor-pointer bg-amber-400 rounded-lg lg:text-[16px] md:text-[12px]"
        >
          View Details
        </button>
        <button
          onClick={handleAddToCart}
          className="p-2 font-semibold cursor-pointer bg-amber-400 rounded-lg lg:text-[16px] md:text-[12px]"
        >
          Add to Cart
        </button>
     
      </div>
    </div>
  );
};

export default Card;
