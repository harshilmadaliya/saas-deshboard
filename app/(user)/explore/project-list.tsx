import React from "react";
import { InferSelectModel } from "drizzle-orm";
import { users } from "@/db/schema";
import Link from "next/link";

type Project = InferSelectModel<typeof users>;

type Props = {
  projects: Project[];
};

const ProjectList = (props: Props) => {
  return (
    <div className="mb-2  man w-full">
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 mx-auto w-[100%] lg:w-[90%]"
        style={{
          gap: `clamp(1rem, 2vw, 2rem)`,
          padding: `clamp(0.5rem, 1.25vw, 2rem)`
        }}
      >
        {props.projects.map((projectDetail) => (
          <div
            key={projectDetail.id}
            className="group relative shadow-lg   bg-green-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            style={{
              borderRadius: `clamp(0.5rem, 1vw, 0.75rem)`,
              padding: `clamp(1rem, 2vw, 1.5rem)`
            }}
          >
            {/* Card Header */}
            <div
              className="flex flex-col"
              style={{
                gap: `clamp(0.5rem, 1vw, 0.75rem)`
              }}
            >
              <h3
                className="font-medium man font-bold text-black"
                style={{
                  fontSize: `clamp(1.5rem, 1.5vw, 150rem)`
                }}
              >
                {projectDetail.name}
              </h3>
              <p
                className="text-black/70"
                style={{
                  fontSize: `clamp(0.875rem, 1vw, 100rem)`,
                  minHeight: `clamp(3rem, 4vw, 4rem)`
                }}
              >
                {projectDetail.description}
              </p>
            </div>

            {/* Card Footer */}
            <div className="mt-6 flex justify-end">
              <Link href={`/project/${projectDetail.id}`}>
                <button
                  className="rounded-full bg-green-400 px-6 py-2 text-black border-2 border-black
                           transition-colors duration-300 hover:bg-green-300 font-medium man "
                  style={{
                    fontSize: `clamp(0.875rem, 1vw, 1rem)`
                  }}
                >
                  View Project
                </button>
              </Link>
            </div>

            {/* Hover Indicator */}
            <div className="absolute bottom-0 left-0 h-1 w-full bg-green-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;