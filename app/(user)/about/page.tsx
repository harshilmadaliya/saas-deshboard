'use client'

import React, { useRef, useEffect } from 'react';
import { LuLink } from "react-icons/lu";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { Globe, Award, Users, Target } from 'lucide-react';



// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const AboutPage = () => {
    // Create array to store multiple refs
    const sectionRefs = useRef<Array<HTMLElement | null>>([]);

    // Function to set refs
    const addToRefs = (index: number) => (el: HTMLElement | null) => {
        if (el) {
            sectionRefs.current[index] = el;
        }
    };

    useEffect(() => {
        // Animate sections on scroll
        sectionRefs.current.forEach((section) => {
            if (section) {
                gsap.fromTo(
                    section,
                    {
                        opacity: 0,
                        y: 50,
                        scale: 0.9
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            }
        });
    }, []);

    const featureCards = [
        {
            icon: <Target className="w-12 h-12 text-green-500" />,
            title: "Our Mission",
            description: "Empower innovative startups by creating a collaborative feedback ecosystem that drives meaningful product improvements."
        },
        {
            icon: <Users className="w-12 h-12 text-green-500" />,
            title: "Community-Driven",
            description: "We believe in the power of collective insights, connecting passionate users with forward-thinking entrepreneurs."
        },
        {
            icon: <Award className="w-12 h-12 text-green-500" />,
            title: "Quality First",
            description: "Rigorous validation and thoughtful feedback mechanisms ensure meaningful, constructive contributions."
        }
    ];

    const TEAM = [
        {
            title: "Harshil Madaliya",
            description: "Founder | Full-Stack Developer",
            link: "https://harshilmadaliya.github.io/Portfolio/"
        },
        {
            title: "Heet Vavadiya",
            description: "Full-Stack Developer | Designer",
            link: "https://heetvavadiya.vercel.app"
        },
    ];

    return (
        <div className="bg-white min-h-screen man">
            <div className="container mx-auto px-4 py-16"
                style={{
                    padding: `clamp(1rem, 10vw, 300rem) clamp(1rem, 1.5vw, 300rem)`,
                }}
            >
                {/* Hero Section */}
                <section
                    ref={addToRefs(0)}
                    className="text-center mb-20"
                >
                    <h1
                        className="text-5xl font-light text-navy-900 mb-6"
                        style={{
                            fontSize: `clamp(2.5rem, 5vw, 5rem)`,
                        }}
                    >
                        Transforming Feedback into <span className="text-green-500">Innovation</span>
                    </h1>
                    <p
                        className="max-w-3xl mx-auto text-black/80 mb-10"
                        style={{
                            fontSize: `clamp(1rem, 1.25vw, 1.5rem)`,
                        }}
                    >
                        We{"'"}re building a platform where user insights become the catalyst for breakthrough technologies and meaningful product evolution.
                    </p>
                    <Link
                        href="/explore"
                        className="inline-flex items-center px-8 py-3 bg-green-50 border-2 border-green-300 rounded-full text-green-800 hover:bg-green-100 transition-colors"
                    >
                        Join Our Community
                    </Link>
                </section>

                {/* Feature Cards */}
                <section
                    ref={addToRefs(1)}
                    className="grid md:grid-cols-3 gap-8 mb-20"
                >
                    {featureCards.map((card, index) => (
                        <div
                            key={index}
                            className="bg-white border-2 border-green-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                        >
                            <div className="flex flex-col items-center space-y-6">
                                {card.icon}
                                <h3 className="text-2xl font-semibold text-navy-900">
                                    {card.title}
                                </h3>
                                <p className="text-black/80">
                                    {card.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Team Section */}
                <section
                    ref={addToRefs(2)}
                    className="text-center"
                >
                    <h2
                        className="text-4xl font-light text-navy-900 mb-12"
                        style={{
                            fontSize: `clamp(2rem, 4vw, 4rem)`,
                        }}
                    >
                        Meet Our Team
                    </h2>
                    <div className="grid md:grid-cols-2 gap-3">
                        {TEAM.map((member, index) => (
                            <div
                                key={index}
                                className="bg-white border-2 border-green-100 rounded-2xl p-6 flex flex-col items-center"
                            >
                                <div className="flex items-center sapce-x-2">
                                    <Link
                                        href={member.link}
                                        className="text-green-500 text-xl hover:text-green-700"
                                    >
                                        <h3 className="text-xl font-semibold hover:text-text-navy-700 text-navy-900">
                                            {member.title}
                                        </h3>

                                    </Link>
                                </div>
                                <p className="text-black/70 mb-4">
                                    {member.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AboutPage;