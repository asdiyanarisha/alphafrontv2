import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { profile, siteUrl } from "@/data/profile";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
    subsets: ["latin"],
    variable: "--font-schibsted",
});

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: profile.name, template: `%s, ${profile.name}` },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <html lang="en" className={schibsted.variable} data-scroll-behavior="smooth">
            <body className="antialiased">{children}</body>
        </html>
    );
}
