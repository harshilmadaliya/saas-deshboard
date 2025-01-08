import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import React from "react";

const PageFooter = () => {
  return (
    <div className="fixed border-2 w-full bottom-0 z-50 backdrop-blur-md p-2">
      <div className="md:flex justify-between md:px-28 px-3">
        <div className="flex justify-center">
          <div className="md:text-2xl text-lg my-auto font-bold text-slate-800">
            <p>Feedio</p>
          </div>
          <div className="text-sm text-gray-500 ml-2 pl-2 md:ml-4 md:pl-4 border-l-2 border-gray-200 py-2 mt-0">
            {" "}
            © 2025 Feedio, Inc. All rights reserved.
          </div>
        </div>
        <div className="flex justify-center md:justify-normal my-2  md:my-auto gap-3">
            <a target="_blank" href="https://github.com/harshilmadaliya"><Github    color="rgb(107 114 128)" /></a>
            <a target="_blank" href="https://www.linkedin.com/in/harshil-madaliya-664217279/"><Linkedin  color="rgb(107 114 128)" /></a>
            <a target="_blank" href="https://x.com/Harshilmadaliya?mx=2"><Twitter   color="rgb(107 114 128)" /></a>
            <a target="_blank" href="https://www.instagram.com/harshil__madaliya/"><Instagram color="rgb(107 114 128)" /></a>
        </div>
      </div>
    </div>
  );
};

export default PageFooter;
