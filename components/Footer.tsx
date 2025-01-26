import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import React from "react";
import { ImGithub } from "react-icons/im";
import { TfiLinkedin } from "react-icons/tfi";
import { BsInstagram } from "react-icons/bs";
import { BsTwitterX } from "react-icons/bs";

const Footer = () => {
  return (
    <div className="man border-t-2 w-full bottom-0 z-50 backdrop-blur-md p-2 ">
      <div className="md:flex justify-between md:px-28 px-3">
        <div className="flex justify-center">
          <div className="md:text-2xl tri  text-lg my-auto font-bold text-black">
            <p className="tracking-wide">Feedio</p>
          </div>
          <div className="text-sm text-black/80 ml-2 pl-2 md:ml-4 md:pl-4 border-l-2 border-gray-200 py-2 mt-0">
            {" "}
            ©2025 All rights reserved.
          </div>
        </div>
        <div className="flex text-2xl justify-center md:justify-normal my-2 text-black/70 md:my-auto gap-3">
          <Link target="_blank" href="https://github.com/harshilmadaliya"><ImGithub /></Link>
          <Link target="_blank" href="https://www.linkedin.com/in/harshil-madaliya-664217279/"><TfiLinkedin /></Link>
          <Link target="_blank" href="https://x.com/Harshilmadaliya?mx=2"><BsTwitterX /></Link>
          <Link target="_blank" href="https://www.instagram.com/harshil__madaliya/"><BsInstagram /></Link>
        </div>
      </div>
    </div>
  );
};

export default Footer
