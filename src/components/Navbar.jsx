import { useState } from "react";
import { FaUserAlt } from "react-icons/fa";
import { HiShoppingBag } from "react-icons/hi2";
import { MdClose, MdMenu } from "react-icons/md";

function Navbar() {
  const [mobilenav, setMobilenav] = useState(false);
  const showMobileNav = () => {
    setMobilenav(!mobilenav);
  };
  return (
    <>
      <nav className="bg-black text-white cursor-pointer flex justify-between items-center py-4 px-9">
        <div className="flex items-center ">
          <img src="https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/logo1-free-img-140x47.png" />
          <ul className="hidden gap-6 lg:flex">
            <li>EVERYTHING</li>
            <li>WOMEN</li>
            <li>MEN</li>
            <li>ACCESORIES</li>
          </ul>
        </div>
        <div className="flex gap-6 items-center ">
          <p className="lg:flex hidden">About</p>
          <p className="lg:flex hidden">Contact us</p>
          <p>$1500</p>
          <div className="relative">
            <div className="absolute -top-2 -right-2  rounded-full flex items-center justify-center w-4 h-4 text-xs bg-white text-black ">
              1
            </div>
            <HiShoppingBag />
          </div>
          <FaUserAlt className="hidden lg:flex" />
          <div className="lg:hidden flex text-2xl z-50 text-white bg-black px-4 py-1">
            {mobilenav ? (
              <MdClose onClick={showMobileNav} />
            ) : (
              <MdMenu onClick={showMobileNav} />
            )}
          </div>
        </div>
      </nav>
      {mobilenav && (
        <div className="bg-white absolute w-[90%] right-0 top-0 py-20 h-screen z-15 text-sm lg:hidden block ">
          {/* <MdMenu className="text-3xl absolute top-6 right-4" /> */}
          <div className="p-8">
            <FaUserAlt className="text-2xl" />
          </div>

          <ul className="divide-y-[.5px] divide-gray-300 space-y-10 ">
            <li className="p-4">EVERYTHING</li>
            <li className="p-4">WOMEN</li>
            <li className="p-4">MEN</li>
            <li className="p-4 border-b border-gray-300">ACCESORIES</li>
          </ul>
          <ul className="divide-y space-y-10 mt-20 divide-gray-300">
            <li className="p-4">ABOUT</li>
            <li className="p-4 border-b border-gray-300">CONTACT US</li>
          </ul>
        </div>
      )}
    </>
  );
}

export default Navbar;
