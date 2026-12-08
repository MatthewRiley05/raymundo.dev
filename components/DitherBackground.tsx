"use client";

import { useReducedMotion } from "motion/react";
import Dither from "@/components/ui/Dither";

export default function DitherBackground() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <div className="absolute inset-0 w-full h-full" aria-hidden="true">
            <Dither
                waveColor={[0.5, 0.5, 0.5]}
                disableAnimation={Boolean(prefersReducedMotion)}
                enableMouseInteraction={false}
                mouseRadius={0.3}
                colorNum={40}
                pixelSize={3}
                waveAmplitude={0.25}
                waveFrequency={2.5}
                waveSpeed={0.01}
            />
        </div>
    );
}
