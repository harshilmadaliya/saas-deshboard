import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import React from "react";

const PageFooter = () => {
  return (
    <div className="fixed border-2 w-full bottom-0 z-50 backdrop-blur-md p-2">
      <div className="flex justify-between px-28">
        <div className="flex">
          <div className="text-2xl my-auto font-bold text-slate-800">
            <p>Feedio</p>
          </div>
          <div className="text-sm text-gray-500 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">
            {" "}
            © 2025 Feedio, Inc. All rights reserved.
          </div>
        </div>
        <div className="flex my-auto gap-3">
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
