"use client";
import Logo from "@/app/components/Logo";
import { redirect } from "next/navigation";
import React from "react";

function Signin() {
  const handleLogin = (e) => {
    e.preventDefault();

    redirect("/dashboard");
  };
  return (
    <div className="w-full h-screen  flex items-center justify-center">
      <div className="w-[25rem] max-sm:w-full px-[1.2rem] py-2 flex flex-col justify-center gap-[1.2rem] items-start">
        <Logo />
        <div className="w-full flex flex-col gap-[1rem]">
          <div className="flex w-full flex-col items-start justify-center">
            <h1 className="H1">Log in</h1>
            <p className="text-gray-600">
              Welcome back! Please enter your details.
            </p>
          </div>
          <form className="flex w-full flex-col gap-2">
            <div className="flex w-full flex-col items-start gap-1">
              <label className="P">E-mail</label>
              <input
                className="Input"
                type="text"
                placeholder="Enter your e-mail"
                name="email"
              />
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <label className="P">Password</label>
              <input
                className="Input"
                type="password"
                placeholder="Enter your password"
                name="password"
              />
            </div>
            <button onClick={handleLogin} className="Btn">
              Login
            </button>
          </form>
          <div className="w-full text-gray-600 flex gap-0.5 items-center justify-center">
            <p>Don't have an account? </p>
            <a href="/signup" className="text-blue-700  cursor-pointer">
              Sign up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signin;
