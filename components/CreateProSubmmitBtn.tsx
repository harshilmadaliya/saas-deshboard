"use client";
import React from "react";
import { Button } from "./ui/button";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";

const CreateProSubmmitBtn = () => {
  const { pending } = useFormStatus();
  return (
    <div>
      <Button>
        {pending ? (
          <>
            <Loader2 /> "Creating..."
          </>
        ) : (
          "Create Project"
        )}
      </Button>
    </div>
  );
};

export default CreateProSubmmitBtn;
