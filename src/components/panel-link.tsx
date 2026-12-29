import Link from "next/link";

interface Props {
    href: string;
    label: string;
    current?: "page" | "true";
}

const PanelLink = ({ href, label, current }: Props) => (
    <Link
        href={href}
        aria-current={current}
        className={`flex min-h-11 items-center decoration-rose underline-offset-[6px] hover:underline ${
            current ? "font-bold underline decoration-4 wide:no-underline" : "decoration-white"
        }`}
    >
        <span
            aria-hidden="true"
            className={`hidden h-1 flex-none bg-rose motion-safe:transition-[width,margin] wide:block ${
                current ? "mr-3 w-8" : "w-0"
            }`}
        />
        {label}
    </Link>
);

export default PanelLink;
