"use client";

import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";
import type { Media } from "./ExperienceCardBack";

type Props = {
    open: boolean;
    close: () => void;
    images: Media[];
};

export default function ExperienceLightbox({ open, close, images }: Props) {
    return (
        <div onClick={(e) => e.stopPropagation()}>
            <Lightbox
                open={open}
                close={close}
                plugins={[Video]}
                slides={images.map((item) =>
                    item.type === "video"
                        ? {
                              type: "video" as const,
                              width: item.width,
                              height: item.height,
                              poster: item.poster,
                              sources: [{ src: item.src, type: "video/mp4" }],
                          }
                        : { src: item.src, alt: item.alt },
                )}
                controller={{ closeOnBackdropClick: true }}
            />
        </div>
    );
}
