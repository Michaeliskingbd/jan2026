import React from "react";

import shoe from "../assets/shoe.jpg";

const Featured = () => {
  const product = [
    {
      image: shoe,
      title: "DNK Yellow Shoe",
      category: "Men",
      price: "120.00",
    },
    {
      image: shoe,
      title: "DNK Blue Shoe",
      category: "Women",
      price: "100.00",
    },
    {
      image: shoe,
      title: "DNK Red Shoe",
      category: "Men",
      price: "200.00",
    },
  ];
  return (
    <div className="p-20 lg:flex grid grid-cols-2 justify-between">
      {product.map((p, idx) => (
        <article key={idx}>
          <div>
            <img className="w-60 " src={p.image} alt={p.title} />
          </div>
          <div className="mt-5">
            <h2 className="font-bold">{p.title}</h2>
            <span className="text-gray-400">{p.category}</span>
            <p className="font-semibold">{p.price}</p>
          </div>
        </article>
      ))}
    </div>
  );
};

export default Featured;
