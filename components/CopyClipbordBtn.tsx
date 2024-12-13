'use client'
import { Clipboard, ClipboardCheck } from "lucide-react";
import React, { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const CopyClipbordBtn = ({ text }: any) => {
    const [copyEffect, setcopyEffect] = useState(false)
  const copyToClipboard = () => {
    navigator.clipboard.writeText(text).then(() => {
        // alert('Copied to Clipboard')
        setcopyEffect(true)
    })
    setTimeout(() => {
        setcopyEffect(false)
    } , 2000)
  };
  return (
    <div>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <button onClick={copyToClipboard}>
              {copyEffect ? <ClipboardCheck className="text-white" /> : <Clipboard className="text-white" />}
            </button>
          </TooltipTrigger>
          <TooltipContent >
            <p>Click to copy</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      
    </div>
  );
};

export default CopyClipbordBtn;
