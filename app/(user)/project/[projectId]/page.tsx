import { db } from "@/db";
import React from "react";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import FeedbackTable from "@/components/FeedbackTable";
import Link from "next/link";
import { ChevronLeft, Globe } from "lucide-react";

const page = async ({ params }: any) => {
  const { projectId } = await params;

  if (!projectId) {
    return <div>Invalid ProjectID</div>;
  }

  // if (!users) {
  //     return <div>users not</div>
  // }

  // console.log(await db.select().from(users).where(eq(users.id, projectId)));
  const project = await db.query.users.findMany({
    where: eq(users.id, projectId),
    with: {
      feedback: true,
    },
  });

  const oneProject = project[0];

  // console.log(project);

  // const project = await db.select().from(users).where(eq(users.id, projectId));
  return (
    <div className="mb-20">
      <div className="my-8">
        <Link className="flex text-blue-800" href={`/dashboard`}>
          {" "}
          <ChevronLeft className="" /> Back to Projects
        </Link>
      </div>
      <hr />
      <div className="md:flex justify-between my-5 ">
        <div className="mx-3">
          <h1 className="text-4xl font-semibold text-slate-800">
            {oneProject.name}
          </h1>
          <p className="">{oneProject.description}sncs csc sacsakcasjcklsanciascmascjsakc asjcklks casnciascniasjcksac klajc</p>
        </div>
        <div className="md:my-auto mx-2 my-5 flex gap-3">
          <Link className=" flex gap-1 px-2 py-1 border-2 border-slate-300 rounded-lg bg-slate-100" href={`/project/${oneProject.id}/instructions`}>
            {/* <Globe className="w-5 my-auto" /> */}
            <p className=" my-auto">Instructions</p>
          </Link>
          <Link className=" flex gap-1 px-2 py-1 border-2 border-slate-300 rounded-lg bg-slate-100" target="_blank" href={`${oneProject.url}`}>
            <Globe className="w-5 my-auto" />
            <p className=" text-nowrap my-auto">Visit site</p>
          </Link>
        </div>
      </div>
      <hr />
      <div className="my-8">
        <FeedbackTable data={oneProject.feedback} />
      </div>
    </div>
  );
};

export default page;
