import React from "react";
import data from "../Data.json" // adjust path if needed
import Card from "../Components/Cards";
import type { CartItem } from "../App";  // adjust path to your Card.tsx


interface HomeProps {
  dispatch: React.Dispatch<
    | { type: "addToCart"; payload: CartItem }
    | { type: "delete"; payload: string }
    | { type: "increase"; payload: string }
    | { type: "decrease"; payload: string }
    | { type: "clearCart" }
  >;
}


const Home: React.FC<HomeProps> = ({dispatch}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 ">
      {data.map((item, id) => (
        <Card
          key={id}
          id={item.id}
          name={item.name}
          price={item.price}
          image={item.Image}
          dispatch={dispatch}
        />
      ))}
    </div>
  );
};

export default Home;
