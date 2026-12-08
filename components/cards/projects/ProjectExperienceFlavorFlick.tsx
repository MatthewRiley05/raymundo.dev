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
            tags={["Flutter", "Dart", "Google Maps API"]}
            cardLabel="Project Experience"
        />
    );
}

export function ProjectFlavorFlickBack() {
    return (
        <ExperienceCardBack
            highlights={[
                "Developed a Flutter mobile app that parses public OpenRice bookmarks and converts saved restaurants into swipeable Material Design cards.",
                "Integrated Google Maps API and native device location services to sort restaurant options by real-time proximity.",
            ]}
            images={[{ src: "/Gallery/FlavorFlick/FlavorFlick.webp", alt: "FlavorFlick Home" }]}
            cardLabel="Project Experience"
        />
    );
}
