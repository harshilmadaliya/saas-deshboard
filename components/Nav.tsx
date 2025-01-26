import React from "react";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "./ui/button";
import HeaderMenu from "./HeaderMenu";
import Link from "next/link";

const Nav = () => {
  return (
    <div className="lg:shadow-sm shadow-black relative lg:absolute top-0 z-[999] w-full   "
      style={{
        padding: `clamp(1rem, 1vw, 300rem) clamp(1rem, 1.5vw, 300rem)`,
      }}
    >
      <div className=" w-full"

      >
        <div className="flex justify-between w-full items-center">
          <Link href={"/"}>
            <div className="my-auto text-4xl tri text-black tracking-wide font-black">Feedio </div>
          </Link>
          <div>
            <SignedOut>
              <div className="flex ">
                <SignInButton>
                  <button
                    className="px-6 py-3 bg-green-400 border-2 border-black hover:bg-green-300 
                           transition-colors duration-300 text-black ibm font-semibold rounded-full"
                  >
                    Login
                  </button>
                </SignInButton>
                {/* <SignUpButton>
                  <Button className="bg-black">Sign Up</Button>
                  </SignUpButton>
                 */}
              </div>
            </SignedOut>
            <SignedIn>
              <div className="flex gap-3 justify-center">
                <UserButton />
                <HeaderMenu />
              </div>
            </SignedIn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nav;
