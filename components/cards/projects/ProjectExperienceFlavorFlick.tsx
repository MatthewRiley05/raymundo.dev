"use client";

import ExperienceCardBack from "@/components/cards/templates/ExperienceCardBack";
import ExperienceCardFront from "@/components/cards/templates/ExperienceCardFront";

export function ProjectFlavorFlickFront() {
    return (
        <ExperienceCardFront
            title="FlavorFlick"
            link="https://github.com/MatthewRiley05/FlavorFlick"
            subtitle="Full-Stack Developer"
            date="January 2026"
            location="Hong Kong SAR"
            tags={["Flutter", "Dart", "OAuth", "Google Maps API"]}
            cardLabel="Project Experience"
        />
    );
}

export function ProjectFlavorFlickBack() {
    return (
        <ExperienceCardBack
            highlights={[
                "Built a Material Design Flutter app using OAuth to pull OpenRice bookmarks into swipeable restaurant cards.",
                "Added filtering options and real-time proximity sorting via device location and Google Maps API.",
            ]}
            images={[{ src: "/Gallery/FlavorFlick/FlavorFlick.webp", alt: "FlavorFlick Home" }]}
            cardLabel="Project Experience"
        />
    );
}
