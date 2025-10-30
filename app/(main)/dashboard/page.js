"use client";
import React, { useState } from "react";
import { MdMenu } from "react-icons/md";
import Card from "../../components/Card";
import { data } from "../../data/data";
import SidebarMobile from "../../components/SidebarMobile";

function App() {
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
    <div className="grid w-full max-md:px-[0.6rem] max-sm:px-[0.4rem] max-lg:px-[1.2rem] max-lg:gap-3 gap-5 max-xl:flex  max-xl:flex-col    grid-cols-[2fr_1fr] ">
      {/* ///////////////////////////////////
      /////////////// part 1 */}
      <div className=" px-[1rem] max-md:px-[0.5rem] max-lg:py-3 py-[2rem] flex flex-col gap-4">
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
        <div className="H1 mt-8">
          Welcome <span className="text-blue-800">user name</span>
        </div>
        <p>Access & manage your account and transactions efficeintly.</p>
        <div className="w-full bg-blue-300 max-sm:p-2 p-[1rem] border-[1px] border-gray-400 rounded-md">
          <div className="w-fit"></div>
          <div className="flex  justify-between items-start max-sm:px-1 px-3 gap-1">
            <div className="flex flex-col items-start justify-center gap-1">
              <h1 className="H2">2 bank account</h1>
              <p className="P1"> Total current balance</p>
              <h1> $ 2,345.4</h1>
            </div>
            <div className="flex cursor-pointer gap-2 items-start justify-center">
              <img src="icons/plus.svg" alt="plus-icon" />
              <h1>Add bank</h1>
            </div>
          </div>
        </div>
        <div className="flex flex-col mt-4 w-full gap-1">
          <table className="  w-full">
            <thead className="w-full flex">
              <tr className="w-full text-xl max-sm:text-sm max-sm:grid-cols-3 max-sm:grid max-md:grid-cols-4 text-black border-[1px] border-gray-200 max-sm:px-2 px-3 py-2 items-start grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
                <td>Transaction</td>
                <td>Amount</td>
                <td>Status</td>
                <td className="max-md:hidden max-sm:px-2">Date</td>
                <td className="max-sm:hidden">Category</td>
              </tr>
            </thead>
            <tbody className="w-full flex-col flex">
              {data.map((da, i) => (
                <tr className="w-full max-sm:text-sm max-sm:grid-cols-3 max-sm:px-2 max-sm:grid max-md:grid-cols-4 text-[14px] items-center justify-center border-[1px] border-gray-200 max-lg:px-1.5 px-3 py-2  grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
                  <td className="grid grid-cols-[0.6fr_2fr] gap-1  max-sm:px-1 px-2 py-1 ">
                    <img
                      className="w-[30px]  max-md:hidden max-sm:flex h-[25px]"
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
                  <td className="max-md:hidden ">{da.date}</td>
                  <td className="max-sm:hidden">{da.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ///////////////////////////////////
      /////////////// part 2 */}
      <div className="w-full  shadow-md flex-col flex gap-[2rem]">
        <div className="w-full">
          <img className="w-full" src="/icons/gradient-mesh.svg" alt="img" />
          <img
            className="w-[50px] mt-[-2rem] cursor-pointer ml-[2rem] h-[50px] "
            src="/icons/jsm.svg"
            alt="logo"
          />
        </div>
        <div className="px-3">
          <h1 className="H1">User Name</h1>
          <p className="P1">
            <span>Username</span>@gmail.com
          </p>
        </div>
        <div className="flex items-center px-3 justify-between">
          <h1 className="H2">My Banks</h1>
          <div className="flex gap-2 items-center justify-center">
            <img
              className="cursor-pointer"
              src="icons/plus.svg"
              alt="plus-icon"
            />
            <h1>Add bank</h1>
          </div>
        </div>
        <div className="w-full flex px-3">
          <Card name="Ahmad Karimi" bankName="American Banks" />
        </div>
        <div className="flex flex-col w-full px-4 items-center gap-2">
          <div className="flex w-full gap-[1.2rem] px-3 py-1 bg-blue-100 rounded-xl justify-between items-center">
            <img src="/icons/monitor.svg" alt="logo" />
            <div className="flex flex-col w-full gap-1 items-start">
              <p className="w-full flex items-center justify-between">
                Subscriptions <span>$34 left</span>
              </p>
              <input
                type="range"
                className="rounded-full w-full h-[1rem]"
                max={20}
                value={14}
              />
            </div>
          </div>
          <div className="flex mb-5 w-full gap-[1.2rem] px-3 py-1 bg-red-200 rounded-xl justify-between items-center">
            <img src="/icons/shopping-bag.svg" alt="logo" />
            <div className="flex   flex-col w-full gap-1 items-start">
              <p className="w-full flex items-center justify-between">
                Food and booze <span>$120 left</span>
              </p>
              <input
                type="range"
                className="rounded-full w-full h-[1rem]"
                max={42}
                value={32}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
