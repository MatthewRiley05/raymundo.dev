"use client";

import CardFrame from "@/components/stack/CardFrame";
import CardStack from "@/components/stack/CardStack";
import type { StackCard } from "@/components/stack/types";

type Props = {
    cards: StackCard[];
    activeIndex: number;
    onActiveIndexChange: (index: number) => void;
    onUserInteract: () => void;
};

export default function BusinessCard({ cards, activeIndex, onActiveIndexChange, onUserInteract }: Props) {
    return (
        <CardFrame>
            <CardStack
                cards={cards}
                maxVisible={3}
                activeIndex={activeIndex}
                onActiveIndexChange={onActiveIndexChange}
                onUserInteract={onUserInteract}
            />
        </CardFrame>
    );
}
