import React from "react";

const Card = ({ title, subtitle }) => {
  return (
    <article className="relative bg-[url('https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/women-fashion-free-img.jpg')] h-100  bg-cover bg-center flex flex-col justify-end">
      <div class="absolute inset-0 bg-black/50"></div>
      <div className="flex flex-col z-10 text-white gap-3 p-8 items-start">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className="text-sm ">{subtitle}</p>
        <button className="py-4 px-7 bg-white text-black">SHOP NOW</button>
      </div>
    </article>
  );
};

export default Card;
