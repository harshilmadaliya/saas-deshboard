import React from "react";
import { InferSelectModel } from "drizzle-orm";
import { users } from "@/db/schema";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Project = InferSelectModel<typeof users>;

type props = {
  projects: Project[];
};

const ProjectList = (props: props) => {
  return (
    <div className="mb-32">
      <div className="grid md:grid-cols-3 md:gap-5 mx-3 grid-cols-none gap-3">
        {props.projects.map((projectDetail) => (
          <div key={projectDetail.id} className="shadow-md rounded-md">
            <Card className="">
              <CardHeader>
                <CardTitle>{projectDetail.name}</CardTitle>
                <CardDescription>{projectDetail.description}</CardDescription>
              </CardHeader>
              {/* <CardContent>
                <p>Card Content</p>
              </CardContent> */}
              <CardFooter>
                <Link className="ml-auto" href={`/project/${projectDetail.id}`}>
                  <Button> View Project </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
