import Link from "next/link";
import type { ReactNode } from "react";

interface Props {
    href: string;
    /** Set for links inside a sentence, which do not need a 44px touch area. */
    inline?: boolean;
    children: ReactNode;
}

const TextLink = ({ href, inline = false, children }: Props) => (
    <Link
        href={href}
        className={`font-bold text-plum-deep underline underline-offset-4 hover:decoration-[3px] ${
            inline ? "" : "inline-flex min-h-11 min-w-11 items-center self-start"
        }`}
    >
        {children}
    </Link>
);

export default TextLink;
