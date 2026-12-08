import type { ComponentType } from "react";

export type CardSection = "home" | "experience" | "projects" | "skills";

export type StackCard = {
    id: string;
    section: CardSection;
    Front: ComponentType;
    Back?: ComponentType;
};
