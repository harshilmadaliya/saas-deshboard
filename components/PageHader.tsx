import React from "react";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "./ui/button";
import HeaderMenu from "./HeaderMenu";

const PageHader = () => {
  return (
    <div className="shadow-sm">
      <div className="max-w-5xl mx-auto p-2">
        <div className="flex justify-between items-center">
          <div className="my-auto font-bold text-4xl text-gray-800">Feedio</div>
          <div>
            <SignedOut>
              <div className="flex gap-3">
                <SignInButton
                  children={<Button className="bg-black">Sign In</Button>}
                />
                <SignUpButton
                  children={<Button className="bg-black">Sign Up</Button>}
                />
              </div>
            </SignedOut>
            <SignedIn>
              <div className="flex gap-3 justify-center">
                <HeaderMenu />
                <UserButton />
              </div>
            </SignedIn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageHader;
