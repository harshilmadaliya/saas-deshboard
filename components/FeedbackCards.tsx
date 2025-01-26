'use client'
import React, { useRef, useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { ChevronLeft, Globe, Filter } from 'lucide-react';
import { gsap } from 'gsap';

const FeedbackCards = ({ data, projectName, projectDescription, projectUrl, projectId }: any) => {
    const [filter, setFilter] = useState('newest');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const cardsRef = useRef([]);
    const filterRef = useRef(null);

    // Star rating renderer
    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <span
                key={index}
                className={`text-xl ${index < rating ? 'text-green-500' : 'text-gray-300'}`}
            >
                ★
            </span>
        ));
    };

    // Filtering logic (same as previous implementation)
    const filteredAndSortedData = useMemo(() => {
        let sortedData = [...data];

        switch (filter) {
            case 'newest':
                sortedData.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
                break;
            case 'oldest':
                sortedData.sort((a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime());
                break;
            case 'low-rating':
                sortedData.sort((a, b) => a.rating - b.rating);
                break;
            case 'high-rating':
                sortedData.sort((a, b) => b.rating - a.rating);
                break;
            case 'name-asc':
                sortedData.sort((a, b) => a.userName.localeCompare(b.userName));
                break;
            case 'name-desc':
                sortedData.sort((a, b) => b.userName.localeCompare(a.userName));
                break;
        }

        return sortedData;
    }, [data, filter]);

    // Filter options
    const filterOptions = [
        { value: 'newest', label: 'Newest First' },
        { value: 'oldest', label: 'Oldest First' },
        { value: 'low-rating', label: 'Lowest Rating' },
        { value: 'high-rating', label: 'Highest Rating' },
        { value: 'name-asc', label: 'Name A-Z' },
        { value: 'name-desc', label: 'Name Z-A' }
    ];

    // GSAP Animations
    useEffect(() => {
        // Animate cards on mount or filter change
        gsap.fromTo(
            cardsRef.current,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                stagger: 0.1,
                duration: 0.5,
                ease: 'power2.out'
            }
        );

        // Filter dropdown animation
        if (filterRef.current) {
            gsap.fromTo(
                filterRef.current,
                { scale: 0.8, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.3,
                    ease: 'back.out(1.7)'
                }
            );
        }
    }, [filteredAndSortedData, filter]);

    return (
        <div className="w-full relative man scrollbar-thin bg-white">
            <div className=" mx-auto "
                style={{
                    padding: 'clamp(1rem, 7vw, 300rem) clamp(0.5rem, 5vw, 300rem) ',
                }}
            >
                {/* Navigation and Filter Section */}
                <div className="flex justify-between items-center mb-8">
                    <Link
                        href="/explore"
                        className="flex items-center text-green-800 hover:text-green-600 transition-colors"
                    >
                        <ChevronLeft className="mr-2" /> Back to Projects
                    </Link>

                    {/* Advanced Filter Dropdown */}
                    <div className="relative" ref={filterRef}>
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="flex items-center bg-green-50 border-2 border-green-300 rounded-full px-4 py-2 text-green-800 hover:bg-green-100 transition-colors"
                        >
                            <Filter className="mr-2" size={18} />
                            Filter
                        </button>

                        {isFilterOpen && (
                            <div className="absolute right-0 mt-2 w-64 bg-white border border-green-200 rounded-lg shadow-lg z-10">
                                {filterOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => {
                                            setFilter(option.value);
                                            setIsFilterOpen(false);
                                        }}
                                        className={`w-full text-left px-4 py-2 hover:bg-green-50 ${filter === option.value ? 'bg-green-100' : ''}`}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Project Header with Action Buttons */}
                <div className="text-center mb-12">
                    <h1
                        className="text-4xl capitalize font-light text-navy-900 mb-6"
                        style={{
                            fontSize: `clamp(2rem, 4vw, 4rem)`,
                        }}
                    >
                        {projectName}
                    </h1>
                    <p
                        className="text-black/80 max-w-7xl mx-auto my-6"
                        style={{
                            fontSize: `clamp(1rem, 1.25vw, 1.5rem)`,
                        }}
                    >
                        {projectDescription}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex justify-center space-x-4">
                        <Link
                            href={`/project/${projectId}/instructions`}
                            className="flex items-center gap-2 px-6 py-3 bg-green-50 border-2 border-green-300 rounded-full text-green-800 hover:bg-green-100 transition-colors"
                        >
                            <p>Instructions</p>
                        </Link>
                        <Link
                            href={projectUrl}
                            target="_blank"
                            className="flex items-center gap-2 px-6 py-3 bg-green-50 border-2 border-green-300 rounded-full text-green-800 hover:bg-green-100 transition-colors"
                        >
                            <Globe className="w-5" />
                            <p>Visit Site</p>
                        </Link>
                    </div>
                </div>

                {/* Feedback Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {filteredAndSortedData.map((feedback, index) => (
                        <div
                            key={index}
                            ref={el => cardsRef.current[index] = el}
                            className="bg-white border-2 border-green-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                        >
                            <div className="flex flex-col space-y-4 man">
                                <div className="flex flex-col">
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-lg font-semibold text-black">
                                            {feedback.userName}
                                        </h3>
                                        <div>{renderStars(feedback.rating)}</div>
                                    </div>
                                    <p className="text-black/70 text-sm">
                                        {feedback.userEmail}
                                    </p>
                                </div>
                                <p className="text-black/90 text-lg italic text-base">
                                    {feedback.message}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeedbackCards;