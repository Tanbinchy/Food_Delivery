import React, { useState } from "react";
import { useCartDispatch } from "../context/contextReducer.jsX";

const Card = ({ food }) => {
  const dispatch = useCartDispatch();

  const options = food.options[0];
  const sizeOptions = Object.keys(options);

  const [size, setSize] = useState(sizeOptions[0]);
  const [quantity, setQuantity] = useState(1);

  const price = size ? Number(options[size]) : 0;
  const totalPrice = quantity * price;

  // console.log(options);
  // console.log(options[0]);
  // console.log(sizeOptions);
  // console.log(sizeOptions[0]);
  // console.log(size);
  // console.log(options[size]);

  const cartItem = {
    id: food._id,
    name: food.name,
    image: food.img,
    price: totalPrice,
    quantity,
    size,
  };

  const handleAddToCart = () => {
    dispatch({ type: "ADD", payload: cartItem });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col gap-3 hover:shadow-xl transition-shadow">
      <div className="w-full h-40 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
        {food.img ? (
          <img
            src={food.img}
            alt={food.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-gray-400 text-sm">No Image</span>
        )}
      </div>
      <h5 className="text-lg font-semibold text-gray-800">{food.name}</h5>
      <p className="text-sm text-gray-500 line-clamp-2">{food.description}</p>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <select
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="bg-gray-100 border border-gray-300 rounded-md px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-400 hover:bg-gray-200 transition"
          >
            {Array.from({ length: 9 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="bg-gray-100 border border-gray-300 rounded-md px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-400 hover:bg-gray-200 transition"
          >
            {sizeOptions.map((s) => (
              <option key={s} value={s}>
                {s.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
        <span className="bg-orange-100 text-orange-700 font-semibold text-sm px-3 py-1 rounded-md">
          ${totalPrice}
        </span>
        <button
          onClick={handleAddToCart}
          className="bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-sm font-medium px-4 py-1.5 rounded-md transition-all"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default Card;
