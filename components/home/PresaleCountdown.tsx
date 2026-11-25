'use client';

import { Copy, CheckCircle2, ExternalLink } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import React, { useEffect, useState } from 'react';

const CONTRACT_ADDRESS = '7Qm6qUCXGZfGBYYFzq2kTbwTDah5r3d9DcPJHRT8Wdth';
const TARGET_DATE = new Date('2026-11-01T12:00:00-06:00').getTime();

/** $LXR presale countdown with the contract address (CA). */
export function PresaleCountdown() {
    const locale = useLocale();
    const badgeText = locale === 'es' ? 'Preventa' : 'Presale';
    const contractAddress = CONTRACT_ADDRESS;
    const [copied, setCopied] = useState(false);
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [isMounted, setIsMounted] = useState(false);

    const handleCopyContract = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(contractAddress);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    useEffect(() => {
        setIsMounted(true);
        const updateCountdown = () => {
            const difference = TARGET_DATE - Date.now();
            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000),
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };
        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="group flex flex-col items-center justify-center text-white">
            {isMounted ? (
                <div className="flex items-center gap-3 lg:gap-4 group-hover:drop-shadow-[0_0_20px_rgba(96,165,250,0.4)] transition-all">
                    <div className="flex flex-col items-center min-w-[50px] lg:min-w-[60px]">
                        <span suppressHydrationWarning className="text-3xl lg:text-5xl font-medium font-sans tracking-tighter drop-shadow-lg">{timeLeft.days}</span>
                        <span className="text-[8px] lg:text-[10px] uppercase tracking-widest text-white/50 mt-1 font-semibold">Days</span>
                    </div>
                    <div className="text-xl lg:text-3xl mb-5 font-light text-white/30 animate-pulse">:</div>
                    <div className="flex flex-col items-center min-w-[50px] lg:min-w-[60px]">
                        <span suppressHydrationWarning className="text-3xl lg:text-5xl font-medium font-sans tracking-tighter drop-shadow-lg">{timeLeft.hours}</span>
                        <span className="text-[8px] lg:text-[10px] uppercase tracking-widest text-white/50 mt-1 font-semibold">Hours</span>
                    </div>
                    <div className="text-xl lg:text-3xl mb-5 font-light text-white/30 animate-pulse">:</div>
                    <div className="flex flex-col items-center min-w-[50px] lg:min-w-[60px]">
                        <span suppressHydrationWarning className="text-3xl lg:text-5xl font-medium font-sans tracking-tighter drop-shadow-lg">{timeLeft.minutes}</span>
                        <span className="text-[8px] lg:text-[10px] uppercase tracking-widest text-white/50 mt-1 font-semibold">Mins</span>
                    </div>
                    <div className="text-xl lg:text-3xl mb-5 font-light text-white/30 animate-pulse">:</div>
                    <div className="flex flex-col items-center min-w-[50px] lg:min-w-[60px]">
                        <span suppressHydrationWarning className="text-3xl lg:text-5xl font-medium font-sans tracking-tighter drop-shadow-lg">{timeLeft.seconds}</span>
                        <span className="text-[8px] lg:text-[10px] uppercase tracking-widest text-white/50 mt-1 font-semibold">Secs</span>
                    </div>
                </div>
            ) : (
                <div className="flex items-center gap-4 opacity-0">
                    {/* Placeholder */}
                    <div className="flex flex-col items-center min-w-[60px]">
                        <span className="text-4xl lg:text-5xl font-bold font-sans tracking-tighter">0</span>
                    </div>
                </div>
            )}

            <Link
                href="/presale"
                className="mt-4 flex items-center justify-center gap-2 sm:gap-3 whitespace-nowrap opacity-90 transition-opacity hover:opacity-100"
            >
                <span className="inline-flex items-center gap-1.5 text-[9px] md:text-[10px] uppercase tracking-wider font-bold text-blue-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)] animate-pulse" />
                    {badgeText}
                </span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-wider font-bold text-white/80">
                    $LXR
                </span>
                <span className="text-[8px] md:text-[9px] text-white/50 uppercase tracking-wider font-medium">
                    Nov 1 — Dec 31, 2026
                </span>
            </Link>
            <div className="mt-3 flex items-center justify-center gap-2">
                <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/50 font-medium">CA</span>
                <span className="text-white/90 font-mono text-[9px] md:text-[10px] tracking-tight break-all">
                    {contractAddress}
                </span>
                <div className="flex flex-shrink-0 items-center gap-1.5 pl-1.5 border-l border-white/15">
                    <button
                        onClick={handleCopyContract}
                        type="button"
                        title="Copiar dirección"
                        className="p-0.5 text-white/50 hover:text-white transition-colors cursor-pointer"
                    >
                        {copied ? (
                            <CheckCircle2 size={14} className="text-green-400" />
                        ) : (
                            <Copy size={14} />
                        )}
                    </button>
                    <a
                        href="https://luxorstandard.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Visitar Luxor Standard"
                        className="p-0.5 text-white/50 hover:text-blue-400 transition-colors cursor-pointer"
                    >
                        <ExternalLink size={14} />
                    </a>
                </div>
            </div>
        </div>
    );
}
