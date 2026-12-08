"use client";

import ExperienceCardBack from "@/components/cards/templates/ExperienceCardBack";
import ExperienceCardFront from "@/components/cards/templates/ExperienceCardFront";

export function ProjectMorphePatchesFront() {
    return (
        <ExperienceCardFront
            title="Morphe Patches"
            link="https://github.com/MatthewRiley05/Machu-Morphe-Patches"
            subtitle="Open-Source Contributor"
            date="November 2026"
            location="Hong Kong SAR"
            tags={["Android", "Java", "Kotlin", "Decompile", "Patch", "Reverse Engineering"]}
            cardLabel="Project Experience"
        />
    );
}

export function ProjectMorphePatchesBack() {
    return (
        <ExperienceCardBack
            highlights={[
                "Patched Xiaomi Super Wallpapers (Earth, Mars, Saturn, Snowy Mountain, and more) to restore compatibility on the latest Android versions.",
                "Built and maintained patches for personal use and community requests.",
            ]}
            images={[
                {
                    type: "video",
                    src: "/Gallery/Morphe/Morphe.mp4",
                    poster: "/Gallery/Morphe/poster.jpg",
                    width: 574,
                    height: 1280,
                    alt: "Morphe Patches",
                },
            ]}
            cardLabel="Project Experience"
        />
    );
}
