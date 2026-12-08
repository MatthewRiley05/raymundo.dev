"use client";

import type { ComponentType } from "react";
import { MdFolder, MdHome, MdPsychology, MdWork } from "react-icons/md";
import { buttonVariants } from "@/components/ui/button";
import { Dock, DockIcon } from "@/components/ui/dock";
import type { CardSection } from "@/components/stack/types";

const NAV_ITEMS: { icon: ComponentType<{ className?: string }>; label: string; section: CardSection }[] = [
    { icon: MdHome, label: "Home", section: "home" },
    { icon: MdWork, label: "Experience", section: "experience" },
    { icon: MdFolder, label: "Projects", section: "projects" },
    { icon: MdPsychology, label: "Skills", section: "skills" },
];

type Props = {
    activeSection: CardSection;
    onSelectSection: (section: CardSection) => void;
    activeIndex: number;
    totalCards: number;
    showHint?: boolean;
};

export default function DockNavigation({
    activeSection,
    onSelectSection,
    activeIndex,
    totalCards,
    showHint = false,
}: Props) {
    return (
        <nav
            aria-label="Section Navigation"
            className="fixed bottom-5 left-0 right-0 flex flex-col items-center gap-2 pointer-events-none z-50 sm:bottom-14"
        >
            <div className="pointer-events-auto">
                <Dock direction="middle" className="mt-0">
                    {NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.section;

                        return (
                            <DockIcon key={item.label} className="group relative">
                                <button
                                    type="button"
                                    onClick={() => onSelectSection(item.section)}
                                    aria-label={item.label}
                                    aria-current={isActive ? "page" : undefined}
                                    className={
                                        buttonVariants({ variant: "ghost", size: "icon" }) +
                                        " size-12 rounded-full cursor-pointer"
                                    }
                                >
                                    <Icon className="size-5" aria-hidden="true" />
                                </button>
                                <span
                                    role="tooltip"
                                    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border/70 bg-background/90 px-2 py-0.5 font-mono text-[0.6875rem] text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100"
                                >
                                    {item.label}
                                </span>
                            </DockIcon>
                        );
                    })}
                </Dock>
            </div>
            <div
                aria-live="polite"
                className="pt-0.5 pb-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground/80 select-none"
            >
                <span>
                    {activeIndex + 1} / {totalCards}
                </span>
                {showHint && <span className="hidden sm:inline"> · Click card to flip · Drag or ← →</span>}
                {showHint && <span className="sm:hidden"> · Tap to flip · Swipe</span>}
            </div>
        </nav>
    );
}
