import { useState } from "react";

const Herosection = () => {
  const [winter, setWinter] = useState(false);
  return (
    <section className=" relative flex items-center h-screen bg-cover bg-[url('https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2019/12/home-new-bg-free-img.jpg')]">
      <div class="absolute inset-0 bg-[#096289]/50"></div>
      <div className="relative z-10 px-8 text-white">
        <h1 className="text-6xl leading-tight mb-6 font-bold">
          Raining Offers For <br /> {winter ? "Cold Winter" : "Hot Summer!"}
        </h1>
        <h2 className="text-3xl font-semibold leading-tight mb-6">
          25% Off On All Products
        </h2>

        <div className="flex space-x-4">
          <button
            onClick={() => setWinter(true)}
            className="bg-white text-black px-6 py-3 font-semibold hover:bg-black  hover:text-white cursor-pointer"
          >
            Winter Offer
          </button>
          <button className="border text-white px-6 py-3 font-semibold hover:bg-white hover:text-black cursor-pointer hover:border-0">
            FIND MORE
          </button>
        </div>
      </div>
    </section>
  );
};
export default Herosection;
