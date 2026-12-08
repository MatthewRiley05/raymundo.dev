"use client";

import { useState } from "react";
import { MdCheck, MdContentCopy } from "react-icons/md";
import {
    PreviewLinkCard,
    PreviewLinkCardContent,
    PreviewLinkCardImage,
    PreviewLinkCardTrigger,
} from "@/components/animate-ui/components/radix/preview-link-card";
import SimpleCardLayout from "@/components/stack/SimpleCardLayout";
import { TEXT_SIZE } from "@/components/stack/cardSpacing";

const EMAIL = "matthewrileyraymundo@gmail.com";

export default function HomeCardBack() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async (e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard API may be unavailable in restricted contexts
        }
    };

    return (
        <SimpleCardLayout
            title="Contact"
            body={
                <div className="flex flex-1 flex-col justify-between gap-4 sm:justify-start sm:gap-2.5 md:gap-3.5 lg:gap-4.5">
                    <div>
                        <div className={"font-mono uppercase tracking-[0.22em] leading-none " + TEXT_SIZE.label}>
                            Website
                        </div>
                        <PreviewLinkCard href="https://raymundo.dev">
                            <PreviewLinkCardTrigger
                                className={TEXT_SIZE.frontBody + " font-medium underline hover:text-foreground/80"}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                raymundo.dev
                            </PreviewLinkCardTrigger>
                            <PreviewLinkCardContent>
                                <PreviewLinkCardImage alt="raymundo.dev" />
                            </PreviewLinkCardContent>
                        </PreviewLinkCard>
                    </div>
                    <div>
                        <div className={"font-mono uppercase tracking-[0.22em] leading-none " + TEXT_SIZE.label}>
                            Email
                        </div>
                        <div className={TEXT_SIZE.frontBody + " inline-flex items-center gap-1.5"}>
                            <a href={`mailto:${EMAIL}`} className="font-medium underline hover:text-foreground/80">
                                {EMAIL}
                            </a>
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                aria-label={copied ? "Email copied" : "Copy email address"}
                                title={copied ? "Copied!" : "Copy email"}
                                className="inline-flex items-center gap-1 rounded p-0.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                            >
                                {copied ? (
                                    <MdCheck className="size-[1em] text-emerald-400" />
                                ) : (
                                    <MdContentCopy className="size-[0.95em]" />
                                )}
                                {copied && (
                                    <span className="font-mono text-[0.75em] uppercase tracking-wider text-emerald-400">
                                        Copied
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>

                    <div>
                        <div className={"font-mono uppercase tracking-[0.22em] leading-none " + TEXT_SIZE.label}>
                            Phone
                        </div>
                        <a
                            href="tel:+85256056737"
                            className={TEXT_SIZE.frontBody + " font-medium underline hover:text-foreground/80"}
                        >
                            +852 5605 6737
                        </a>
                    </div>

                    <div>
                        <div className={"font-mono uppercase tracking-[0.22em] leading-none " + TEXT_SIZE.label}>
                            Links
                        </div>
                        <ul className={TEXT_SIZE.frontBody + " list-disc pl-5 space-y-0 font-medium"}>
                            <li>
                                <PreviewLinkCard href="https://github.com/MatthewRiley05">
                                    <PreviewLinkCardTrigger
                                        className={
                                            TEXT_SIZE.frontBody + " font-medium underline hover:text-foreground/80"
                                        }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        GitHub
                                    </PreviewLinkCardTrigger>
                                    <PreviewLinkCardContent>
                                        <PreviewLinkCardImage alt="GitHub - Matthew Raymundo" />
                                    </PreviewLinkCardContent>
                                </PreviewLinkCard>
                            </li>
                            <li>
                                <a
                                    className="underline hover:text-foreground/80"
                                    href="https://www.linkedin.com/in/matthewriley05"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    LinkedIn
                                </a>
                            </li>
                            <li>
                                <a
                                    className="underline hover:text-foreground/80"
                                    href="/CV_Raymundo_Matthew_Riley_Chun.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Resume (PDF)
                                </a>
                                <span className={"ml-1.5 font-normal text-muted-foreground " + TEXT_SIZE.small}>
                                    (last updated Oct 2026)
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            }
            bottomLeft={<span className="font-mono uppercase tracking-[0.28em]">Matthew Raymundo</span>}
            bottomRight={<span>Back side</span>}
        />
    );
}
