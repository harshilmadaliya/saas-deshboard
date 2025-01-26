"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { CreateProBtn } from '@/components/CreateProBtn';
import ProjectList from "@/app/(user)/explore/project-list";

interface ProjectPageProps {
    projects: any[];
}

const ProjectPage: React.FC<ProjectPageProps> = ({ projects }) => {
    const mainRef = useRef(null);
    const headerRef = useRef(null);
    const titleRef = useRef(null);
    const projectsRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(mainRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1 }
        )
            .fromTo(headerRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6 },
                0.2
            )
            .fromTo(titleRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.6 },
                0.4
            )
            .fromTo(projectsRef.current,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.6 },
                0.6
            );
    }, []);

    return (
        <div ref={mainRef} className="w-full min-h-screen bg-green-50">
            <main className="w-full flex items-center justify-center">
                <div
                    className="w-[92.5%] lg:w-[70%] flex flex-col items-center"
                    style={{
                        gap: `clamp(2rem, 2vw, 4rem)`,
                        paddingTop: `clamp(2rem, 7vw, 40rem)`,
                        paddingBottom: `clamp(2rem, 1vw, 4rem)`
                    }}
                >
                    {/* Header Section */}
                    <div
                        ref={headerRef}
                        className="inline-block px-4 py-1.5 rounded-full font-semibold inter bg-green-100 text-green-700 text-sm text-center hover:bg-green-200 transition-all duration-300"
                    >
                        YOUR WORKSPACE
                    </div>

                    {/* Title and Create Button Section */}
                    <div
                        ref={titleRef}
                        className="w-full flex flex-col items-center"
                        style={{
                            gap: `clamp(1rem, 2vw, 2rem)`
                        }}
                    >
                        <h1 className="text-4xl md:text-6xl font-light text-gray-900 leading-none text-center">
                            Your <span className="text-green-600 transition duration-500 hover:text-green-700 hover:italic cursor-pointer">projects</span> hub
                        </h1>

                        <p className="text-lg text-gray-600 max-w-2xl text-center">
                            Create, manage, and track all your projects in one place
                        </p>
                        <CreateProBtn />
                    </div>

                    {/* Projects List Section */}
                    <div
                        ref={projectsRef}
                        className="w-full"
                        style={{
                            marginTop: `clamp(1rem, 2vw, 2rem)`
                        }}
                    >
                        {projects.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-16 px-4 border-2 border-dashed border-green-300 rounded-xl bg-white hover:bg-green-50 transition-all duration-300">
                                <p className="text-lg text-gray-600 text-center max-w-md">
                                    Your project journey starts here. Click "New Project" to begin building something amazing.
                                </p>
                            </div>
                        ) : (
                            <div className="grid gap-6 w-full">
                                <ProjectList projects={projects} />
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProjectPage;