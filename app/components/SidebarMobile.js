"use client";
import { usePathname } from "next/navigation";
import Image from "next/image";

import React from "react";
import Logo from "./Logo";
import { MdClose } from "react-icons/md";

function SidebarMobile({ setShowMenu, showMenu }) {
  const path = usePathname();

  return (
    <div className="h-screen  z-50   flex flex-col px-[1rem] py-[1rem]  items-start gap-[1.3rem] shadow-2xl text-white w-[17rem] border-r-[1px] border-gray-500 bg-blue-600 ">
      <MdClose
        onClick={() => setShowMenu(true)}
        size={28}
        className="absolute cursor-pointer right-2 mb-2"
      />
      <Logo />
      <div className="flex px-3 py-1  items-start border-[1px] border-gray-400 rounded-[4px] w-full gap-1 justify-start">
        <img src="/icons/search.svg" alt="search-logo" />
        <input
          className="outline-none w-[8rem] focus:outline-none"
          type="text"
          placeholder="Search"
          name="Search"
        />
      </div>
      <a
        onClick={() => setShowMenu(true)}
        className={`flex ${
          path === "/" ? "bg-blue-900 text-white" : ""
        } items-start px-3 w-full text-black hover:bg-blue-200  rounded-[4px]  py-1 justify-start gap-2`}
        href="/"
      >
        <img
          className="w-[30px] z-10  h-[30px]"
          src="/icons/home.svg"
          alt="home-icon"
        />
        <h1 className="font-medium text-xl"> Home</h1>
      </a>
      <a
        onClick={() => setShowMenu(true)}
        className={`flex ${
          path === "/banks" ? "bg-blue-900 text-white" : ""
        } items-start px-3 w-full hover:bg-blue-200 text-black rounded-[4px]  py-1 justify-start gap-2`}
        href="/banks"
      >
        <img
          className="w-[30px] z-10  h-[30px]"
          src="/icons/dollar-circle.svg"
          alt="home-icon"
        />
        <h1 className="font-medium text-xl"> My Banks</h1>
      </a>
      <a
        onClick={() => setShowMenu(true)}
        className={`flex ${
          path === "/transaction" ? "bg-blue-900 text-white" : ""
        } items-start px-3 w-full hover:bg-blue-200 text-black rounded-[4px]  py-1 justify-start gap-2`}
        href="/transaction"
      >
        <img
          className="w-[30px] z-10  h-[30px]"
          src="/icons/transaction.svg"
          alt="home-icon"
        />
        <h1 className="font-medium text-xl">Transaction History</h1>
      </a>
      {/* <a
        className={`flex ${
          path === "/payment" ? "bg-blue-900 text-white" : ""
        } items-start px-3 w-full hover:bg-blue-200 text-black rounded-[4px]  py-1 justify-start gap-2`}
        href="/payment"
      >
        <img
          className="w-[30px] z-10  h-[30px]"
          src="/icons/payment-transfer.svg"
          alt="home-icon"
        />
        <h1 className="font-medium text-xl">Payment Transfer</h1>
      </a> */}
      {/* <a
        className={`flex ${
          path === "/connect" ? "bg-blue-900 text-white" : ""
        } items-start px-3 w-full hover:bg-blue-200 text-black rounded-[4px]  py-1 justify-start gap-2`}
        href="/connect"
      >
        <img
          className="w-[30px] z-10  h-[30px]"
          src="/icons/connect-bank.svg"
          alt="home-icon"
        />
        <h1 className="font-medium text-xl">Connect Bank</h1>
      </a> */}
    </div>
  );
}

export default SidebarMobile;
