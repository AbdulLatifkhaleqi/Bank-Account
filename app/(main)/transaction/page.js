"use client";

import SidebarMobile from "@/app/components/SidebarMobile";
import { data } from "@/app/data/data";

import React, { useState } from "react";
import { MdMenu } from "react-icons/md";
function Transaction() {
  const [showMenu, setShowMenu] = useState(true);
  const imgs = [
    "spotify",
    "bank-transfer",
    "figma",
    "tbfBakery",
    "transaction",
    "figma",
  ];

  return (
    <div className="flex flex-col gap-[1.2rem] px-[1rem] py-[2rem] w-full">
      <div>
        <div className="max-lg:flex absolute  top-0 left-0 hidden">
          {showMenu ? (
            <MdMenu
              className="mx-4 max-lg:mx-7 max-sm:mx-3 max-md:mx-5 my-3"
              onClick={() => setShowMenu(false)}
              size={28}
            />
          ) : (
            <SidebarMobile showMenu={showMenu} setShowMenu={setShowMenu} />
          )}
        </div>
        <h1 className="H1 mt-4">Transaction History</h1>
        <p className="P1">
          Gain Insights ans Track Your Transactions Over Time.
        </p>
      </div>
      <div className="w-full max-sm:flex-wrap max-sm:gap-[1rem]  justify-between items-center bg-blue-800 text-white rounded-xl px-3 py-2 flex ">
        <div className="flex flex-col gap-2">
          <h1 className="H2 text-white">Chase</h1>
          <p>Chase Growth Savings Account</p>
          <div className="flex gap-2 items-center justify-start">
            <div className="flex  gap-2 w-fit">
              {[...Array(12)].map((_, i) => (
                <p key={i} className="w-2 h-2 rounded-full bg-white "></p>
              ))}
            </div>
            <p>999</p>
          </div>
        </div>
        <div className="flex flex-col text-black gap-1 px-3 items-center justify-center  py-2 bg-gray-200 rounded-sm">
          <p>Current balance</p>
          <span>$ 42,234.55</span>
        </div>
      </div>
      <div className="flex flex-col mt-4 w-full gap-1">
        <table className="  w-full">
          <thead className="w-full flex">
            <tr className="w-full text-xl showItem max-sm:grid-cols-4 max-sm:text-sm text-black border-[1px] border-gray-200 px-3 py-2 items-start grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
              <td>Transaction</td>
              <td>Amount</td>
              <td>Status</td>
              <td className="max-sm:hidden">Date</td>
              <td className="trans">Category</td>
            </tr>
          </thead>
          <tbody className="w-full flex-col flex">
            {data.map((da, i) => (
              <tr className="w-full showItem max-sm:text-sm text-[14px] max-sm:grid-cols-4 items-center justify-center border-[1px] border-gray-200 px-3 py-2  grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
                <td className="grid grid-cols-[0.6fr_2fr] gap-1 max-sm:px-1   px-2 py-1 ">
                  <img
                    className="w-[30px] max-sm:hidden h-[25px]"
                    src={`/icons/${imgs[i]}.svg`}
                    alt="logo"
                  />
                  <p>{da.transaction}</p>
                </td>
                <td
                  className={`${
                    da.amount <= 0 ? "text-red-600" : "text-blue-600"
                  }`}
                >
                  $ {da.amount.toFixed(2.0)}
                </td>
                <td
                  className={`${
                    da.status === "Success"
                      ? "text-green-600"
                      : da.status === "Declined"
                      ? "text-red-600"
                      : "text-gray-600"
                  } bg-gray-200 px-2 py-0.5 w-fit rounded-full`}
                >
                  {da.status}
                </td>
                <td className="max-sm:hidden">{da.date}</td>
                <td
                  className={`${
                    da.status === "Success"
                      ? "text-green-800 bg-green-200"
                      : da.status === "Declined"
                      ? "text-red-700 bg-red-200"
                      : "text-gray-800 bg-gray-200"
                  } bg-gray-200 px-2 py-0.5 trans w-fit rounded-full  border-[1px] border-gray-600`}
                >
                  {da.category}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Transaction;
