import CopyClipbordBtn from "@/components/CopyClipbordBtn";
import React from "react";

const page = async ({ params }: any) => {
  const { projectId } = await params;

  if (!projectId) {
    return <div>Invalid Project ID</div>;
  }
  if (!process.env.WIDGET_URL) {
    return <div>Missing Widget URL</div>;
  }

  return (
    <div className="mt-10 ">
      {/* <h1>Project Id is {projectId}</h1> */}
      <div>
        <div className="font-bold text-2xl ">Start Collecting Feedback</div>
        <p className="text-slate-700 text-sm">Embed the code in our site </p>
      </div>
      <div className="bg-slate-900 flex justify-between text-whit p-3 my-3 rounded-md">
        <code className="text-white">
          <div>{`<my-widget project="${projectId}"></my-widget>`}</div>
          <div>{`<script src="${process.env.WIDGET_URL}/widget.umd.js"></script>`}</div>
        </code>
        <div className="mr-1">
          <CopyClipbordBtn
            text={`<my-widget project="${projectId}"></my-widget>\n<script src="${process.env.WIDGET_URL}/widget.umd.js"></script>`}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
