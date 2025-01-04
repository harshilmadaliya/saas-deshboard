import CreateProBtn from "@/components/CreateProBtn";
import { db } from "@/db";
import React from "react";
import { users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import ProjectList from "./project-list";
import { eq } from "drizzle-orm";

const page = async () => {
  const { userId } = await auth();
  // const user = await currentUser();
  if (!userId) {
    return null;
  }
  const userProjects = await db
    .select()
    .from(users)
    .where(eq(users.userId, userId));

  return (
    <div>
      <div className="mt-10">
        <div className="flex justify-center my-5 gap-3">
          <h1 className="font-semibold text-2xl my-auto">Your Projects</h1>
          <CreateProBtn />
        </div>
        <div>
          {userProjects.length == 0 ? (
            <div>
              <p className="text-base text-slate-900 text-center">
                No Project avaiable...
              </p>
            </div>
          ) : (
            <ProjectList projects={userProjects} />
          )}
        </div>
      </div>
    </div>
  );
};
// <CreateProBtn />
export default page;
