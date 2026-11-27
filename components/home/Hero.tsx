'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import React, { useRef } from 'react';

// Hero collage images (black background)
const PORTRAIT_IMAGE = 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/RJF%2FA2002291-C13A-4481-8223-5BA833E67650.png?alt=media&token=fe37c9d3-bca2-42aa-af34-2c40b2521b29';
const CARD_IMAGE = 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/RJF%2FGemini_Generated_Image_g55ikfg55ikfg55i.jpeg?alt=media&token=e2f47d54-1af5-4542-b7d9-fe0771f2cd0e';

interface HeroProps {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta?: string;
}

export const Hero = ({ eyebrow, title, subtitle, cta }: HeroProps) => {
    const sectionRef = useRef<HTMLElement>(null);

    return (
        <section ref={sectionRef} className="relative w-full flex flex-col h-[100svh] min-h-[560px] justify-end items-center overflow-hidden bg-black">
            {/* 1. Image collage on black */}
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-black">
                {/* Left: card image, smaller and vertically centered */}
                <div className="absolute inset-y-0 left-[8%] lg:left-[12%] w-[48%] sm:w-[38%] lg:w-[30%] flex items-center">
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
                            className="object-cover object-center"
                        />
                        {/* Blend the image's edges into the black background */}
                        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black to-transparent" />
                        <div className="absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-black to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-black to-transparent" />
                    </motion.div>
                </div>

                {/* Right: portrait (transparent PNG), larger and vertically centered */}
                <div className="absolute inset-y-0 right-0 w-[80%] sm:w-[62%] lg:w-[50%] flex items-center">
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                        className="relative w-full h-[70%] md:h-[85%] lg:h-[92%]"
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
