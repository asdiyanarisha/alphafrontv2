import Image from "next/image";
import Link from "next/link";
import type { FeaturedProject } from "@/data/projects";
import TechList from "./tech-list";

const ProjectRow = ({ project, heading: Heading }: { project: FeaturedProject; heading: "h2" | "h3" }) => (
    <article className="relative -mx-5 flex flex-wrap gap-x-6 gap-y-4 rounded-xl p-5 hover:bg-blush-soft">
        <Image
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            alt=""
            className="w-44 flex-none self-start rounded-lg"
        />
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
            <Heading className="text-project">
                {/* The link covers the whole row. */}
                <Link
                    href={`/projects/${project.slug}`}
                    className="text-plum-deep underline underline-offset-4 after:absolute after:inset-0 after:rounded-xl hover:decoration-[3px] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-focus"
                >
                    {project.name}
                </Link>
            </Heading>
            <span className="text-meta text-muted">
                {project.company}, {project.period}
            </span>
            <p>{project.summary}</p>
            <TechList items={project.tech} />
        </div>
    </article>
);

export default ProjectRow;
