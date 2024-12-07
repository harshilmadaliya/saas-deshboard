import React from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CreateProBtn = () => {
  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Create Project</Button>
        </DialogTrigger>
        <DialogContent className="rounded-md w-5/6">
          <DialogHeader>
            <DialogTitle>New Project</DialogTitle>
            <DialogDescription>
              Create a new project to get started
            </DialogDescription>
            <div className="flex flex-col gap-4 pt-4 ">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="w-full flex flex-col gap-2 ">
                  <Label
                    htmlFor="name"
                    className="mr-auto px-1 font-semibold text-slate-700"
                  >
                    Name
                  </Label>
                  <Input type="name" id="name" placeholder="Name" />
                </div>
                <div className="w-full flex flex-col gap-2 ">
                  <Label
                    htmlFor="url"
                    className="mr-auto px-1 font-semibold text-slate-700"
                  >
                    URL
                  </Label>
                  <Input type="url" id="url" placeholder="https://example.com" />
                </div>
              </div>
              <div>
                <div className="grid w-full gap-1.5">
                  <Label
                    htmlFor="message"
                    className="px-1 font-semibold text-slate-700 mr-auto "
                  >
                    Description
                  </Label>
                  <Textarea
                    placeholder="Add description (optional)"
                    id="message"
                  />
                </div>
              </div>
            </div>
          </DialogHeader>
          <DialogFooter>
            <Button size={"sm"}>Create Project</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreateProBtn;
