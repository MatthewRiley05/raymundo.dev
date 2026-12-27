"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { MdOpenInFull, MdPlayArrow } from "react-icons/md";
import { Button } from "@/components/ui/button";
import SimpleCardLayout from "@/components/stack/SimpleCardLayout";
import { TEXT_SIZE, STACK_SIZE } from "@/components/stack/cardSpacing";

const ExperienceLightbox = dynamic(() => import("./ExperienceLightbox"), { ssr: false });

export type Media =
    | { type?: "image"; src: string; alt?: string }
    | {
          type: "video";
          src: string;
          alt?: string;
          /** Intrinsic size, required by the lightbox video plugin */
          width: number;
          height: number;
          poster?: string;
      };

export type CardLink = {
    label: string;
    href: string;
};

type Props = {
    highlights: string[];
    images?: Media[];
    links?: CardLink[];
    cardLabel?: string;
};

export default function ExperienceCardBack({
    highlights,
    images = [],
    links = [],
    cardLabel = "Experience",
}: Props) {
    const [open, setOpen] = useState(false);
    const media = images[0];
    const extraCount = images.length - 1;

    // Native sizing (not next/image `fill`) keeps the element the exact size of the
    // visible pixels, so the click target stays tight and taps on the empty space
    // still reach the card to flip it. `fill` would make the whole cell clickable.
    // Phones use the same no-crop sizing inside a shorter preview band.
    const mediaClassName = "block h-auto w-auto max-h-full max-w-full cursor-pointer rounded-md";

    const openLightbox = (e: React.MouseEvent) => {
        e.stopPropagation();
        setOpen(true);
    };

    const mediaNode = !media ? null : (
        <div
            data-no-flip
            onClick={openLightbox}
            className="group relative inline-flex max-h-full max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-md"
        >
            {media.type === "video" ? (
                <video
                    src={media.src}
                    poster={media.poster}
                    aria-label={media.alt ?? "video"}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                    className={mediaClassName}
                />
            ) : (
                // eslint-disable-next-line @next/next/no-img-element -- see mediaClassName note above
                <img src={media.src} alt={media.alt ?? "screenshot"} loading="lazy" className={mediaClassName} />
            )}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1.5 bottom-1.5 inline-flex items-center gap-1 rounded bg-background/80 px-1.5 py-0.5 font-mono text-[0.625rem] text-foreground backdrop-blur-xs border border-border/60 opacity-85 group-hover:opacity-100 transition-opacity"
            >
                {media.type === "video" ? (
                    <>
                        <MdPlayArrow className="size-3" />
                        <span>Video</span>
                    </>
                ) : extraCount > 0 ? (
                    <>
                        <MdOpenInFull className="size-2.5" />
                        <span>+{extraCount}</span>
                    </>
                ) : (
                    <MdOpenInFull className="size-2.5" />
                )}
            </span>
        </div>
    );

    return (
        <>
            <SimpleCardLayout
                title="Highlights"
                body={
                    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden sm:grid sm:grid-cols-2 sm:gap-4">
                        <div className="flex min-h-0 flex-col justify-between gap-3">
                            <ul
                                className={
                                    "list-disc pl-4 sm:pl-5 " + STACK_SIZE.item + " font-medium " + TEXT_SIZE.meta
                                }
                            >
                                {highlights.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>

                            {links.length > 0 && (
                                <div className="flex flex-wrap gap-2 pl-4 sm:pl-5" data-no-flip>
                                    {links.map((item) => (
                                        <Button
                                            key={item.href}
                                            variant="secondary"
                                            size="sm"
                                            asChild
                                            data-no-flip
                                            className="h-7 rounded-md px-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <Link href={item.href}>
                                                {item.label}
                                                <span aria-hidden="true" className="text-[0.75rem] leading-none">
                                                    ↗
                                                </span>
                                            </Link>
                                        </Button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {mediaNode && (
                            <div className="relative w-full min-w-0 flex-1 min-h-10 overflow-hidden sm:h-full sm:min-h-0">
                                <div className="absolute inset-0 flex items-center justify-center">{mediaNode}</div>
                            </div>
                        )}
                    </div>
                }
                bottomLeft={<span className="font-mono uppercase tracking-[0.28em]">{cardLabel}</span>}
                bottomRight={<span>Back</span>}
            />

            {open && <ExperienceLightbox open={open} close={() => setOpen(false)} images={images} />}
        </>
    );
}
