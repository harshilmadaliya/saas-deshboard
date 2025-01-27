import { db } from "@/db";
import React from "react";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { ChevronLeft, Globe } from "lucide-react";
import FeedbackCards from "@/components/FeedbackCards";

const page = async ({ params }) => {
  const { projectId } = await params;

  // if (!projectId) {
  //   return <div>Invalid ProjectID</div>;
  // }

  const project = await db.query.users.findMany({
    where: eq(users.id, projectId),
    with: {
      feedback: true,
    },
  });

  const oneProject = project[0];

  return (
    <div className=" p-0 w- relative inset-0  ">
      <FeedbackCards
        data={oneProject.feedback}
        projectName={oneProject.name}
        projectDescription={oneProject.description}
        projectUrl={oneProject.url}
        projectId={projectId}
      />
    </div>
  );
};

export default page;
