"use client";

import ExperienceCardBack from "@/components/cards/templates/ExperienceCardBack";
import ExperienceCardFront from "@/components/cards/templates/ExperienceCardFront";

export function ProjectResonanceWeatherFront() {
    return (
        <ExperienceCardFront
            title="Resonance Weather"
            subtitle="Independent Android Developer"
            date="December 2026"
            location="Hong Kong SAR"
            tags={[
                "Android",
                "Kotlin",
                "Jetpack Compose",
                "Material 3 Expressive",
                "AGSL Shaders",
                "Coroutines",
                "Ktor",
                "Mapbox",
                "Cloudflare Workers",
                "JavaScript",
                "Lottie",
                "WorkManager",
                "DataStore",
                "Google Play Billing",
                "AdMob",
                "AI Agents",
                "AI Orchestration",
                "AI CLI",
            ]}
            cardLabel="Project Experience"
        />
    );
}

export function ProjectResonanceWeatherBack() {
    return (
        <ExperienceCardBack
            highlights={[
                "Built a closed-source Material 3 Expressive weather app featuring live AGSL sky and rain shaders, interactive 3D Mapbox radar, and Android 16+ Live Update weather notifications.",
                "Engineered a 3-tier forecast cascade combining 17 official regional meteorological agencies (proxied via Cloudflare Workers), optional Open-Meteo BYOK, and MET Norway fallback.",
                "Still in alpha — no Google Play Store listing, screenshots, or demo videos are available yet.",
            ]}
            links={[
                { label: "Privacy Policy", href: "/resonance/privacy" },
                { label: "Terms of Service", href: "/resonance/terms" },
            ]}
            cardLabel="Project Experience"
        />
    );
}
