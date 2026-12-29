import type { Metadata } from "next";
import { profile } from "@/data/profile";

interface PageInfo {
    /** Leave out on Home, which uses the site name. */
    title?: string;
    description: string;
    path: string;
    /** File name in public/og, 1200 by 630 pixels. */
    image: string;
    imageAlt: string;
}

export const pageMetadata = ({ title, description, path, image, imageAlt }: PageInfo): Metadata => {
    const shareTitle = title ? `${title}, ${profile.name}` : profile.name;
    const images = [{ url: `/og/${image}`, width: 1200, height: 630, alt: imageAlt }];

    return {
        title: title ?? { absolute: profile.name },
        description,
        openGraph: {
            type: "website",
            locale: "en_US",
            siteName: profile.name,
            title: shareTitle,
            description,
            url: path,
            images,
        },
        twitter: { card: "summary_large_image", title: shareTitle, description, images },
    };
};
