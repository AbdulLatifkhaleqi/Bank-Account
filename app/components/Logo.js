import React from "react";

function Logo() {
  return (
    <a
      href="/dashboard"
      className="flex flex-row cursor-pointer  gap-0.5  py-1 items-start justify-start"
    >
      <img className="w-[30px] h-[30px] " src="/icons/logo.svg" alt="logo" />
      <h1 className="text-blue-950 text-2xl font-bold">Horizon</h1>
    </a>
  );
}

export default Logo;
