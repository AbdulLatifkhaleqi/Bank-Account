"use client";
import Logo from "@/app/components/Logo";
import { redirect } from "next/navigation";
import React from "react";

function Signup() {
  const handleSignup = (e) => {
    e.preventDefault();

    redirect("/dashboard");
  };

  return (
    <div className="w-full h-screen  flex items-center justify-center">
      <div className="w-[25rem] max-sm:w-full px-[1.2rem] py-2 flex flex-col justify-center gap-[0.4rem] items-start">
        <Logo />
        <div className="w-full flex flex-col gap-[0.6rem]">
          <div className="flex flex-col items-start justify-center">
            <h1 className="H1">Sign up</h1>
            <p className="text-gray-600">Please enter your details.</p>
          </div>
          <form className="flex w-full flex-col gap-2">
            <div className="flex w-full items-start gap-2">
              <div className="flex w-full flex-col items-start gap-1">
                <label className="P">First Name</label>
                <input
                  className="Input"
                  type="text"
                  placeholder="First Name"
                  name="firstname"
                />
              </div>
              <div className="flex w-full flex-col items-start gap-1">
                <label className="P">Last Name</label>
                <input
                  className="Input"
                  type="text"
                  placeholder="Last Name"
                  name="lastname"
                />
              </div>
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <label className="P">Address</label>
              <input
                className="Input"
                type="text"
                placeholder="Enter your specific address "
                name="address"
              />
            </div>
            <div className="flex w-full items-start gap-2">
              <div className="flex flex-col w-full items-start gap-1">
                <label className="P">State</label>
                <input
                  className="Input"
                  type="text"
                  placeholder="ex:NY"
                  name="state"
                />
              </div>
              <div className="flex w-full flex-col items-start gap-1">
                <label className="P">Postal Code</label>
                <input
                  className="Input"
                  type="text"
                  placeholder="ex:11101"
                  name="code"
                />
              </div>
            </div>
            <div className="flex w-full items-start gap-2">
              <div className="flex flex-col w-full items-start gap-1">
                <label className="P">Date of Birth</label>
                <input
                  className="Input"
                  type="text"
                  placeholder="yyyy-mm-dd"
                  name="datebirth"
                />
              </div>
              <div className="flex w-full flex-col items-start gap-1">
                <label className="P">SSN</label>
                <input
                  className="Input"
                  type="text"
                  placeholder="ex:1298"
                  name="ssn"
                />
              </div>
            </div>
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
            <button onClick={handleSignup} className="Btn">
              Sign up
            </button>
          </form>
          <div className="w-full text-gray-600 flex gap-0.5 items-center justify-center">
            <p>Have an account ? </p>
            <a href="/signin" className="text-blue-700  cursor-pointer">
              Sign in
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
