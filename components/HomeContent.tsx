"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import BusinessCard from "@/components/BusinessCard";
import DockNavigation from "@/components/DockNavigation";
import { getCards, getSectionStartIndex } from "@/components/cards/registry";
import type { CardSection } from "@/components/stack/types";

const DitherBackground = dynamic(() => import("@/components/DitherBackground"), { ssr: false });
const FADE_DURATION = 1;
const CARDS = getCards();

function resolveHashIndex(rawHash: string): number | null {
    const slug = rawHash.replace(/^#/, "").trim().toLowerCase();
    if (!slug) return null;
    const byId = CARDS.findIndex((c) => c.id.toLowerCase() === slug);
    if (byId >= 0) return byId;
    const bySection = CARDS.findIndex((c) => c.section === slug);
    if (bySection >= 0) return bySection;
    return null;
}

export default function Home() {
    const prefersReducedMotion = useReducedMotion();
    const [activeIndex, setActiveIndex] = useState(0);
    const [hasInteracted, setHasInteracted] = useState(false);

    // Sync initial card from URL hash on mount (e.g. #experience, #projects, #skills)
    useEffect(() => {
        const syncFromHash = () => {
            const idx = resolveHashIndex(window.location.hash);
            if (idx !== null) setActiveIndex(idx);
        };
        const raf = requestAnimationFrame(syncFromHash);
        window.addEventListener("hashchange", syncFromHash);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("hashchange", syncFromHash);
        };
    }, []);

    // Keep URL hash synced with current card
    useEffect(() => {
        const card = CARDS[activeIndex];
        if (!card) return;
        const nextHash =
            card.id === "home"
                ? ""
                : activeIndex === getSectionStartIndex(CARDS, card.section)
                  ? `#${card.section}`
                  : `#${card.id}`;
        if (window.location.hash !== nextHash) {
            window.history.replaceState(null, "", nextHash || window.location.pathname + window.location.search);
        }
    }, [activeIndex]);

    const handleSelectSection = useCallback((section: CardSection) => {
        setHasInteracted(true);
        setActiveIndex(getSectionStartIndex(CARDS, section));
    }, []);

    const handleUserInteract = useCallback(() => {
        setHasInteracted(true);
    }, []);

    const activeSection: CardSection = CARDS[activeIndex]?.section ?? "home";

    return (
        <div className="w-screen h-dvh bg-background p-3 sm:p-6 md:p-8 lg:p-10 xl:p-12 2xl:p-14 overflow-hidden">
            <motion.div
                initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: prefersReducedMotion ? 0 : FADE_DURATION, ease: "easeOut" }}
                className="relative w-full h-full border-2 border-border"
            >
                <DitherBackground />
                <main className="absolute inset-0 flex items-center justify-center h-full pb-24 sm:pb-0 pointer-events-none">
                    <BusinessCard
                        cards={CARDS}
                        activeIndex={activeIndex}
                        onActiveIndexChange={setActiveIndex}
                        onUserInteract={handleUserInteract}
                    />
                </main>
                <DockNavigation
                    activeSection={activeSection}
                    onSelectSection={handleSelectSection}
                    activeIndex={activeIndex}
                    totalCards={CARDS.length}
                    showHint={!hasInteracted}
                />
            </motion.div>
        </div>
    );
}
