import CopyClipbordBtn from "@/components/CopyClipbordBtn";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import React from "react";


const page = async ({params} : any) => {
  const { projectId } = await params

  if (!projectId) {
    return <div>Invalid Project ID</div>;
  }
  if (!process.env.WIDGET_URL) {
    return <div>Missing Widget URL</div>;
  }

  return (
    <div className="mt-10 mb-20 m-3">
      <div className="my-8">
        <Link className="flex text-blue-800" href={`/project/${projectId}`}>
          {" "}
          <ChevronLeft className="" /> Back to Projects
        </Link>
      </div>
        <hr />
      {/* <h1>Project Id is {projectId}</h1> */}
      <div className="mt-5">
        <div className="font-bold text-2xl ">Start Collecting Feedback</div>
        <p className="text-slate-700 text-sm">Embed the code in our site </p>
      </div>
      <div className="bg-slate-900 flex justify-between text-whit p-3 my-3 rounded-md">
        <code className="text-white">
          <div>{`<my-widget project-id="${projectId}"></my-widget>`}</div>
          <div>{`<script src="${process.env.WIDGET_URL}/widget.umd.js"></script>`}</div>
        </code>
        <div className="mr-1">
          <CopyClipbordBtn
            text={`<my-widget project-id="${projectId}"></my-widget>\n<script src="${process.env.WIDGET_URL}/widget.umd.js"></script>`}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
