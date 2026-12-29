import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
    subsets: ["latin"],
    variable: "--font-schibsted",
});

export const metadata: Metadata = {
    title: { default: profile.name, template: `%s, ${profile.name}` },
    description: `${profile.role}. ${profile.summary}`,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <html lang="en" className={schibsted.variable} data-scroll-behavior="smooth">
            <body className="antialiased">{children}</body>
        </html>
    );
}
