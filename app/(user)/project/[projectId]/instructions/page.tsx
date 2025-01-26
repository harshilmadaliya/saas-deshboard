import CopyClipbordBtn from "@/components/CopyClipbordBtn";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

const Page = async ({ params }: any) => {
  const { projectId } = await params;

  if (!projectId) {
    return (
      <div className="flex h-screen items-center justify-center text-lg text-red-500">
        Invalid Project ID
      </div>
    );
  }

  if (!process.env.WIDGET_URL) {
    return (
      <div className="flex h-screen items-center justify-center text-lg text-red-500">
        Missing Widget URL
      </div>
    );
  }

  return (
    <div className="flex w-full justify-center"
      style={{
        padding: `clamp(1rem, 4vw, 300rem) 0`,
      }}
    >
      <div className="w-[92.5%] lg:w-[80%] lg:px-4 py-12 man min-h-screen">
        <div className="mb-8">
          <Link
            className="group flex items-center space-x-2 text-black transition-colors hover:text-green-500"
            href={`/project/${projectId}`}
          >
            <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            <span className="font-medium">Back to Projects</span>
          </Link>
        </div>

        <hr className="border-black/10" />

        <div className="mt-2 space-y-4">
          <div className="inline-block rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-black">
            EMBED CODE
          </div>

          <h1 className="text-3xl font-light text-black">
            Start Collecting <span className="text-green-500">Feedback</span>
          </h1>

          <p className="text-black/70">
            Copy and paste this code snippet into your website to start gathering valuable insights.
          </p>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border-2 border-black bg-black">
          <div className="flex items-start justify-between p-4">
            <code className="font-mono text-sm text-white">
              <div className="mb-2">{`<my-widget project-id="${projectId}"></my-widget>`}</div>
              <div>{`<script src="${process.env.WIDGET_URL}/widget.umd.js"></script>`}</div>
            </code>
            <div className="ml-4 flex-shrink-0">
              <CopyClipbordBtn
                text={`<my-widget project-id="${projectId}"></my-widget>\n<script src="${process.env.WIDGET_URL}/widget.umd.js"></script>`}
                className="rounded-full border-2 border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              />
            </div>
          </div>
          <div className="border-t border-white/10 bg-black/50 px-4 py-3">
            <p className="text-sm text-white/70">
              Need help? Check out our{" "}
              <a href="#" className="text-green-400 hover:text-green-300">
                installation guide
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;