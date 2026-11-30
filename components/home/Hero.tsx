'use client';

import { motion, useInView } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useRef } from 'react';

// Hero background video
const BG_VIDEO_URL = "https://firebasestorage.googleapis.com/v0/b/udreamms-platform-1.firebasestorage.app/o/New%20Video%20Luxor.mp4?alt=media&token=a5cd5a16-be9f-43df-bd1e-e702012fa88d";

// Hero collage images (black background)
const PORTRAIT_IMAGE = 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/RJF%2Frjf-4k-n.png?alt=media&token=76140ab8-ea12-46d4-9b43-1afe761f29b9';
const CARD_IMAGE = 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/RJF%2Froyalty-card.png?alt=media&token=76b07ccd-7535-4a60-9804-48d06e2516f6';

interface HeroProps {
    eyebrow: string;
    title: string;
    subtitle: string;
    mission?: string;
    cta?: string;
}

export const Hero = ({ eyebrow, title, subtitle, mission, cta }: HeroProps) => {
    const sectionRef = useRef<HTMLElement>(null);
    const bgVideoRef = useRef<HTMLVideoElement>(null);
    const isSectionInView = useInView(sectionRef, { amount: 0.1 });

    // Play the video only while the Hero is on screen
    useEffect(() => {
        if (!bgVideoRef.current) return;
        if (isSectionInView) bgVideoRef.current.play().catch(() => { });
        else bgVideoRef.current.pause();
    }, [isSectionInView]);

    return (
        <section ref={sectionRef} className="relative w-full flex flex-col h-[100svh] min-h-[560px] justify-end items-center overflow-hidden bg-black">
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
                    src={BG_VIDEO_URL}
                />
                {/* Left: card image, smaller and vertically centered */}
                <div className="absolute inset-y-0 left-[1%] lg:left-[3%] w-[48%] sm:w-[38%] lg:w-[30%] flex items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="relative w-full h-[55%] md:h-[65%] lg:h-[70%]"
                    >
                        <Image
                            src={CARD_IMAGE}
                            alt="Royalty card"
                            fill
                            priority
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 38vw, 48vw"
                            className="object-contain object-center drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                        />
                    </motion.div>
                </div>

                {/* Right: portrait (transparent PNG), larger and vertically centered */}
                <div className="absolute inset-y-0 right-0 w-[80%] sm:w-[62%] lg:w-[50%] flex items-center">
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                        className="relative w-full h-[50%] md:h-[60%] lg:h-[68%]"
                        style={{
                            // Soften the photo's bottom cut into the black background
                            maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                            WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                        }}
                    >
                        <Image
                            src={PORTRAIT_IMAGE}
                            alt="Roosevelt Joseph Flores"
                            fill
                            priority
                            sizes="(min-width: 1024px) 50vw, (min-width: 640px) 62vw, 80vw"
                            className="object-contain object-right"
                        />
                    </motion.div>
                </div>

                {/* Bottom fade so the centered text stays readable */}
                <div className="absolute bottom-0 left-0 w-full h-[45%] bg-gradient-to-t from-black via-black/70 to-transparent" />
            </div>

            {/* 2. Content Layer Container */}
            <div className="relative z-10 w-full px-6 pt-24 pb-12 md:pb-16 md:px-16 lg:px-24 flex flex-col items-center justify-center gap-12">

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
                        className="text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-4 md:mb-3 font-sans"
                    >
                        {eyebrow}
                    </motion.span>

                    {/* Main Title - Scaled for impact on mobile and tablets */}
                    <h1 style={{ fontSize: 'clamp(1.6rem, 7vw, 4.25rem)' }} className="font-normal text-white mb-6 md:mb-5 tracking-tight leading-[1.05] font-sans whitespace-nowrap group-hover:scale-[1.01] transition-transform duration-700">
                        {title}
                    </h1>

                    {/* Subtitle + mission in one justified paragraph */}
                    <p className="text-xs md:text-[13px] lg:text-sm text-white/80 max-w-xl leading-relaxed font-sans font-light text-justify [text-align-last:center] hyphens-auto">
                        {mission ? `${subtitle}. ${mission}` : subtitle}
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
