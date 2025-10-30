"use client";

import Card from "@/app/components/Card";
import SidebarMobile from "@/app/components/SidebarMobile";
import React, { useState } from "react";
import { MdMenu } from "react-icons/md";

function Bank() {
  const [showMenu, setShowMenu] = useState(true);
  return (
    <div className="px-[1rem]  py-[2rem] flex flex-col gap-[3rem]">
      <div className="flex flex-col gap-1">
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
        <h1 className="H1 mt-4">My Bank Accounts</h1>
        <p>Effortlessly Manage Your Banking Activities.</p>
      </div>
      <div className="w-full flex max-sm:flex-col max-sm:items-center max-sm:justify-center flex-wrap gap-[2rem]">
        <Card name="Ali Sadeqi" bankName="Horizon Banking" />
        <Card name="Ahmad Sadeqi" bankName="Canada Banking" />
        <Card name="Ali Sadeqi" bankName="Asia Banking" />
        <Card name="Ali Kazimi" bankName="Horizon Banking" />
        <Card name="Ali Sadeqi" bankName="American Banking" />
      </div>
    </div>
  );
}

export default Bank;
