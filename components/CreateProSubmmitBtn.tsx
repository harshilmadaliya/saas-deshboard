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
          <div>

            <Loader2 /> <p>Creating...</p>
          </div>
          </>
        ) : (
          <div>

          <p>Create Project</p>
          </div>
        )}
      </Button>
    </div>
  );
};

export default CreateProSubmmitBtn;
