'use client';

import { motion, useInView } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import React, { useRef, useEffect } from 'react';

interface HeroProps {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta?: string;
}

export const Hero = ({ eyebrow, title, subtitle, cta }: HeroProps) => {
    const bgVideoUrl = "https://firebasestorage.googleapis.com/v0/b/udreamms-platform-1.firebasestorage.app/o/New%20Video%20Luxor.mp4?alt=media&token=a5cd5a16-be9f-43df-bd1e-e702012fa88d";

    const sectionRef = useRef<HTMLElement>(null);
    const bgVideoRef = useRef<HTMLVideoElement>(null);

    const isSectionInView = useInView(sectionRef, { amount: 0.1 });

    useEffect(() => {
        if (bgVideoRef.current) {
            if (isSectionInView) bgVideoRef.current.play().catch(() => { });
            else bgVideoRef.current.pause();
        }
    }, [isSectionInView]);

    return (
        <section ref={sectionRef} className="relative w-full flex flex-col md:min-h-[105vh] md:justify-end items-center overflow-hidden bg-black">
            {/* 1. Main Background Video Layer */}
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                <video
                    ref={bgVideoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover grayscale-[0.2] brightness-75 scale-125 md:scale-115 -translate-y-14 md:-translate-y-20"
                    preload="metadata"
                    src={bgVideoUrl}
                />
                {/* Subtle fade transition to black */}
                <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-black to-transparent" />
            </div>

            {/* 2. Content Layer Container */}
            <div className="relative z-10 w-full px-6 pt-28 pb-24 md:pt-24 md:pb-36 md:px-16 lg:px-24 flex flex-col items-center justify-center gap-12">

                {/* Original Text Layer */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="flex flex-col items-center text-center max-w-3xl mx-auto"
                >
                    {/* Eyebrow - Even smaller */}
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-blue-400 mb-4 md:mb-3 font-sans"
                    >
                        {eyebrow}
                    </motion.span>

                    {/* Main Title - Scaled for impact on mobile and tablets */}
                    <h1 style={{ fontSize: 'clamp(1.5rem, 7vw, 3.5rem)' }} className="font-normal text-white mb-6 md:mb-5 tracking-tight leading-[1.05] font-sans whitespace-nowrap group-hover:scale-[1.01] transition-transform duration-700">
                        {title}
                    </h1>

                    {/* Subtitle - More compact */}
                    <p className="text-sm md:text-sm lg:text-[15px] text-white/80 max-w-lg leading-relaxed font-sans font-light text-center">
                        {subtitle}
                    </p>

                    {/* Call to scroll: text + blinking arrow below all the text */}
                    {cta && (
                        <button
                            type="button"
                            onClick={() => sectionRef.current?.nextElementSibling?.scrollIntoView({ behavior: 'smooth' })}
                            className="group mt-6 md:mt-5 w-full max-w-lg flex flex-col items-center gap-3 cursor-pointer"
                        >
                            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.3em] text-white/70 group-hover:text-white transition-colors font-sans">
                                {cta}
                            </span>
                            <motion.span
                                aria-hidden="true"
                                animate={{ opacity: [1, 0.25, 1], y: [0, 6, 0] }}
                                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                                className="flex items-center justify-center text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.6)] group-hover:text-blue-300 transition-colors"
                            >
                                <ChevronDown size={28} strokeWidth={2} />
                            </motion.span>
                        </button>
                    )}
                </motion.div>

            </div>

            {/* Subtle bottom scroll indicator (Original) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="absolute bottom-10 right-10 z-30 hidden lg:block"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/50 to-transparent animate-pulse" />
            </motion.div>
        </section>
    );
};
