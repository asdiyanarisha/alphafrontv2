import Image from "next/image";
import type { ReactNode } from "react";
import { contacts, profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import HomeNav from "./home-nav";
import PanelLink from "./panel-link";
import TextLink from "./text-link";

interface Props {
    /** Path of the current page. */
    path: string;
    children: ReactNode;
}

const pages = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "All projects" },
    ...featuredProjects.map(({ slug, name }) => ({ href: `/projects/${slug}`, label: name })),
];

const SiteShell = ({ path, children }: Props) => {
    // On small screens, Home shows the full portrait and other pages a compact header.
    const isHome = path === "/";

    return (
        <div className="wide:flex">
            <header className="bg-ink text-paper wide:w-[360px] wide:flex-none">
                <div className="sticky:sticky sticky:top-0">
                    <div className={isHome ? "" : "flex items-center gap-4 px-6 pb-2 pt-5 wide:block wide:p-0"}>
                        <div
                            className={`bg-plum ${
                                isHome ? "" : "w-[72px] flex-none overflow-hidden rounded-lg wide:w-auto wide:rounded-none"
                            }`}
                        >
                            <Image
                                src="/avatar.svg"
                                width={576}
                                height={576}
                                loading="eager"
                                fetchPriority="high"
                                alt="Illustrated portrait of Risha with glasses, a headlamp and a scarf"
                                className={`w-full object-cover object-top wide:aspect-[4/3] ${
                                    isHome ? "aspect-[4/3]" : "aspect-square"
                                }`}
                            />
                        </div>
                        <div className={isHome ? "px-8 pb-3 pt-6" : "min-w-0 wide:px-8 wide:pb-3 wide:pt-6"}>
                            <p
                                className={`font-extrabold leading-[1.2] tracking-[-0.02em] wide:text-[1.75rem] ${
                                    isHome ? "text-[1.75rem]" : "text-[1.375rem]"
                                }`}
                            >
                                {profile.name}
                            </p>
                            <p className="mt-1 text-meta text-on-ink">{profile.role}</p>
                        </div>
                    </div>
                    <div className={isHome ? "px-8 pb-5" : "px-6 pb-3 wide:px-8 wide:pb-5"}>
                        <nav aria-label="Main" className="flex flex-wrap gap-x-6 wide:flex-col">
                            {isHome ? (
                                <HomeNav />
                            ) : (
                                pages.map(({ href, label }) => (
                                    <PanelLink
                                        key={href}
                                        href={href}
                                        label={label}
                                        current={path === href ? "page" : undefined}
                                    />
                                ))
                            )}
                        </nav>
                        <div className={`mt-1 flex-wrap gap-x-5 wide:flex ${isHome ? "flex" : "hidden"}`}>
                            {contacts.map(({ label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    className="inline-flex min-h-11 min-w-11 items-center text-meta text-on-ink underline underline-offset-4 hover:decoration-[3px]"
                                >
                                    {label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            <div className="min-w-0 px-6 pb-10 pt-12 wide:flex-1 wide:pb-12 wide:pl-[clamp(48px,7vw,112px)] wide:pr-12 wide:pt-[72px]">
                <main className={`flex max-w-[760px] flex-col ${isHome ? "gap-[88px]" : "gap-[72px]"}`}>{children}</main>
                <footer className="mt-[72px] max-w-[760px] text-meta text-muted">
                    {!isHome && (
                        <div className="mb-2 flex flex-wrap gap-x-5 wide:hidden">
                            {contacts.map(({ label, href }) => (
                                <TextLink key={label} href={href}>
                                    {label}
                                </TextLink>
                            ))}
                        </div>
                    )}
                    © 2026 {profile.name}
                </footer>
            </div>
        </div>
    );
};

export default SiteShell;
