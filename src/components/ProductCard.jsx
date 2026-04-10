import React from "react";
import shoe from "../assets/shoe.jpg";

const ProductCard = () => {
  return (
    <article>
      <div>
        <img className="w-60" src={shoe} alt="product-image" />
      </div>
      <div>
        <h2 className="font-bold">DNK Yellow Shoes</h2>
        <span className="text-gray-400">Men</span>
        <p className="font-semibold">$120.00</p>
      </div>
    </article>
  );
};

export default ProductCard;
