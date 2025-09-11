"use client";

import React, { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

interface CarouselProps {
    children: React.ReactNode;
    className?: string;
    showArrows?: boolean;
    showDots?: boolean;
    autoScroll?: boolean;
    scrollSpeed?: number;
    pauseOnHover?: boolean;
}

export const Carousel: React.FC<CarouselProps> = ({
    children,
    className,
    showArrows = true,
    showDots = false,
    autoScroll = true,
    scrollSpeed = 1,
    pauseOnHover = true,
}) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isScrolling, setIsScrolling] = useState(false);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current && !isScrolling) {
            setIsScrolling(true);
            const scrollAmount = 300;
            scrollRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
            setTimeout(() => setIsScrolling(false), 500);
        }
    };

    // Auto scroll effect
    useEffect(() => {
        if (!autoScroll || isHovered || isScrolling) return;

        const interval = setInterval(() => {
            if (scrollRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
                const singleSetWidth = scrollWidth / 2; // Width of one complete set of children
                const maxScroll = singleSetWidth - clientWidth;

                // Check if we've scrolled past the first set (reached the duplicate)
                if (scrollLeft >= singleSetWidth) {
                    // Reset to the equivalent position in the first set
                    scrollRef.current.scrollTo({
                        left: scrollLeft - singleSetWidth,
                        behavior: "auto", // Instant reset for seamless loop
                    });
                } else if (scrollLeft >= maxScroll) {
                    // We're near the end of the first set, continue scrolling
                    scrollRef.current.scrollBy({
                        left: scrollSpeed,
                        behavior: "smooth",
                    });
                } else {
                    // Normal scrolling
                    scrollRef.current.scrollBy({
                        left: scrollSpeed,
                        behavior: "smooth",
                    });
                }
            }
        }, 50);

        return () => clearInterval(interval);
    }, [autoScroll, isHovered, isScrolling, scrollSpeed]);

    // Duplicate children for infinite scroll effect
    const childrenArray = React.Children.toArray(children);
    const duplicatedChildren = [...childrenArray, ...childrenArray];

    return (
        <div className={cn("relative", className)}>
            {showArrows && (
                <>
                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border-2 hover:bg-accent"
                        onClick={() => scroll("left")}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border-2 hover:bg-accent"
                        onClick={() => scroll("right")}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </>
            )}
            <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
                style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                }}
                onMouseEnter={() => pauseOnHover && setIsHovered(true)}
                onMouseLeave={() => pauseOnHover && setIsHovered(false)}
            >
                {duplicatedChildren}
            </div>
        </div>
    );
};