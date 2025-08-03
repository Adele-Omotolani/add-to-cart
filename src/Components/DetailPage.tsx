import React from "react";
import { useParams } from "react-router-dom";
import data from "../Data.json";
import type { Action } from "../App";


interface DetailProps {
  dispatch: React.Dispatch<Action>;
}

const DetailPage: React.FC<DetailProps> = ({ dispatch }) => {
  const { id } = useParams();
  const product = data.find((item) => item.id === id);

  if (!product) return <div className="p-4">Product not found.</div>;

  const handleAddToCart = () => {
    dispatch({
      type: "addToCart",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.Image,
        quantity: 1,
        description:product.description
      },
    });
  };

  return (
    <div className="p-6 flex flex-col items-center gap-4">
      <img
        src={product.Image}
        alt={product.name}
        className="w-[300px] h-[350px] object-cover rounded"
      />
      <h2 className="text-2xl font-bold">{product.name}</h2>
      <p className="text-lg text-gray-600">₦{product.price}</p>
      <button onClick={handleAddToCart} className="p-2 bg-amber-400 rounded">
        Add to Cart
      </button>
      <p className="text-gray-700 max-w-[500px] text-center">
        {product.description}
      </p>
    </div>
  );
};

export default DetailPage;
