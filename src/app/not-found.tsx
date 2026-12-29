import type { Metadata } from "next";
import SiteShell from "@/components/site-shell";
import TextLink from "@/components/text-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
    return (
        <SiteShell path="/404">
            <section>
                <h1 className="text-display">Page not found</h1>
                <p className="mb-9 mt-4 max-w-[640px] text-lead">
                    This page does not exist, or it was part of the old site.
                </p>
                <TextLink href="/projects">See all projects</TextLink>
            </section>
        </SiteShell>
    );
}
