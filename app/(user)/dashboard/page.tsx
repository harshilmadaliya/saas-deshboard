import { db } from "@/db";
import React from "react";
import { users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import ProjectList from "./project-list";
import { eq } from "drizzle-orm";
import { Plus } from "lucide-react";
import CreateProSubmmitBtn from "@/components/CreateProSubmmitBtn";
import { CreateProBtn } from '@/components/CreateProBtn';

const page = async () => {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const userProjects = await db
    .select()
    .from(users)
    .where(eq(users.userId, userId));

  return (
    <div className="w-full min-h-screen items-center bg-white">
      <main className="w-full flex items-center  justify-center">
        <div 
          className="w-[92.5%] lg:w-[70%] flex flex-col items-center"
          style={{
            gap: `clamp(2rem, 4vw, 4rem)`,
            paddingTop: `clamp(2rem, 4vw, 4rem)`,
            paddingBottom: `clamp(2rem, 4vw, 4rem)`
          }}
        >
          {/* Header Section */}
          <div className="inline-block px-4 py-1.5 rounded-full font-semibold inter bg-green-100 text-black text-sm text-center">
            YOUR WORKSPACE
          </div>

          {/* Title and Create Button Section */}
          <div className="w-full flex flex-col items-center"
            style={{
              gap: `clamp(1rem, 2vw, 2rem)`
            }}
          >
            <h1 className="text-4xl man md:text-5xl font-light text-navy-900 leading-none text-center">
              Your <span className="text-green-500 transition duration-500 hover:italic cursor-pointer">projects</span> hub
            </h1>
            
            <p className="text-lg text-black/70 max-w-2xl text-center">
              Create, manage, and track all your projects in one place
            </p>
className="px-6 py-3 bg-green-400 border-2 border-black hover:bg-green-300 transition-colors duration-300 text-black ibm font-semibold rounded-full flex items-center gap-2"

            <CreateProBtn />
              <Plus size={20} />
              New Project
          </div>

          {/* Projects List Section */}
          <div className="w-full"
            style={{
              marginTop: `clamp(1rem, 2vw, 2rem)`
            }}
          >
            {userProjects.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-4 border-2 border-dashed border-black/10 rounded-xl bg-black/5">
                <p className="text-lg text-black/70 text-center max-w-md">
                  Your project journey starts here. Click "New Project" to begin building something amazing.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 w-full">
                <ProjectList 
                  projects={userProjects}
                />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default page;

// Update your ProjectList component to match the styling:
interface ProjectCardProps {
  project: any; // Replace with your proper type
  className?: string;
}

const ProjectCard = ({ project, className }: ProjectCardProps) => {
  return (
    <div className={`p-6 border-2 border-black rounded-xl hover:bg-black/5 
                    transition-colors duration-300 cursor-pointer ${className}`}>
      <div className="flex flex-col" style={{ gap: 'clamp(0.5rem, 1vw, 1rem)' }}>
        <h3 className="text-xl font-semibold text-black">{project.name}</h3>
        <p className="text-black/70">{project.description}</p>
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-green-100 rounded-full text-sm text-black/70">
            {project.status}
          </span>
          <span className="text-sm text-black/50">
            Created {new Date(project.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

// Update your CreateProBtn component:
// const CreateProBtn = ({ className, children }: { className?: string, children: React.ReactNode }) => {
//   return (
//     <button className={className}>
//       {children}
//     </button>
//   );
// };