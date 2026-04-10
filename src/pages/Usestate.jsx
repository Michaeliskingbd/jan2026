import React, { useState } from "react";

const Usestate = () => {
  const [count, setCount] = useState(0);
  
  return (
    <div className="h-screen flex justify-center items-center space-x-5">
      <button className="px-6 py-2 bg-red-400 rounded-2xl">-</button>
      <span className="font-semibold text-2xl">{count}</span>
      <button
        onClick={() => setCount(count + 1)}
        className="px-6 py-2 bg-green-400 rounded-2xl"
      >
        +
      </button>
    </div>
  );
};

export default Usestate;
