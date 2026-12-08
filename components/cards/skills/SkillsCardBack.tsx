"use client";

import SimpleCardLayout from "@/components/stack/SimpleCardLayout";
import { TEXT_SIZE } from "@/components/stack/cardSpacing";

export default function SkillsCardBack() {
    const goHome = (e: React.MouseEvent) => {
        e.stopPropagation();
        window.dispatchEvent(new CustomEvent("dockNavigate", { detail: { index: 0 } }));
    };

    return (
        <SimpleCardLayout
            title=""
            body={
                <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">End of deck</p>
                    <p className={TEXT_SIZE.frontBody + " max-w-[32ch] text-foreground/90"}>
                        Thanks for flipping all the way through.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        <button
                            type="button"
                            onClick={goHome}
                            className="rounded-md border border-border/80 bg-secondary/60 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-foreground hover:bg-secondary transition-colors cursor-pointer"
                        >
                            Deal from top
                        </button>
                        <a
                            href="/CV_Raymundo_Matthew_Riley_Chun.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md border border-border/60 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground hover:border-border transition-colors"
                        >
                            Resume (Oct 2026)
                        </a>
                    </div>
                </div>
            }
            bottomLeft={<span className="font-mono uppercase tracking-[0.28em]">Skills</span>}
            bottomRight={<span>Back</span>}
        />
    );
}
