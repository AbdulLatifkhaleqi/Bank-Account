import React from "react";

function Card({ name, bankName }) {
  return (
    <div className="w-[18rem] relative  grid grid-cols-[3fr_1fr] shadow-2xl h-[10rem] rounded-2xl">
      <div className="bg-black w-full px-2 py-3 rounded-l-2xl  text-white">
        <h1>{bankName}</h1>
        <div className="absolute gap-3  flex-col flex bottom-2">
          <div className="flex items-center gap-[3rem] justify-between">
            <h1 className="">{name}</h1>
            <p>06/2025</p>
          </div>
          <p>1234 1234 5675 4532</p>
        </div>
      </div>
      <div className="bg-gradient-to-b flex-col flex justify-between  w-full px-2 py-3  rounded-r-2xl  from-pink-400 via-blue-400 to-yellow-200">
        <img className="right-2 absolute" src="/icons/paypass.svg" alt="logo" />
        <img
          className="bottom-2 right-2 absolute"
          src="/icons/visa.svg"
          alt="logo"
        />
      </div>
    </div>
  );
}

export default Card;
