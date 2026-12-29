import type { Config } from "tailwindcss";

// Values come from DESIGN.md.
export default {
    content: ["./src/components/**/*.tsx", "./src/app/**/*.tsx"],
    theme: {
        extend: {
            colors: {
                ink: "#000000",
                paper: "#ffffff",
                plum: { DEFAULT: "#8f606a", deep: "#7d4a57" },
                rose: "#d98c9b",
                blush: { DEFAULT: "#f7e6e1", soft: "#fbf1ee" },
                "tag-ink": "#5c3540",
                muted: "#475569",
                "on-ink": "#cbd5e1",
                focus: "#3b82f6",
            },
            fontFamily: {
                sans: ["var(--font-schibsted)", "system-ui", "sans-serif"],
            },
            fontSize: {
                display: ["clamp(2.5rem, 5vw, 4rem)", { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "800" }],
                heading: ["2rem", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "800" }],
                project: ["1.375rem", { lineHeight: "1.3", fontWeight: "700" }],
                job: ["1.25rem", { lineHeight: "1.4", fontWeight: "700" }],
                lead: ["1.375rem", "1.5"],
                body: ["1.125rem", "1.6"],
                meta: ["1rem", "1.6"],
                tag: ["0.875rem", { lineHeight: "1.4", fontWeight: "500" }],
            },
            screens: {
                wide: "1000px",
                // Tall enough for the whole panel, so the contact links are never cut off.
                sticky: { raw: "(min-width: 1000px) and (min-height: 620px)" },
            },
        },
    },
} satisfies Config;
