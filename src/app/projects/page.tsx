import ProjectRow from "@/components/project-row";
import { DatedItem } from "@/components/rows";
import SiteShell from "@/components/site-shell";
import TechList from "@/components/tech-list";
import { featuredProjects, otherProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

const intro = "Work from 2016 to today, in payments, logistics, ERP and data.";

export const metadata = pageMetadata({
    title: "Projects",
    description: intro,
    path: "/projects",
    image: "projects.png",
    imageAlt: "Projects by Risha Asdiyana Rifi",
});

export default function Projects() {
    return (
        <SiteShell path="/projects">
            <section>
                <h1 className="text-display">Projects</h1>
                <p className="mb-14 mt-4 max-w-[640px] text-lead">{intro}</p>
                <div className="flex flex-col gap-4">
                    {featuredProjects.map((project) => (
                        <ProjectRow key={project.slug} project={project} heading="h2" />
                    ))}
                </div>
            </section>

            <section>
                <h2 className="mb-7 text-heading">Earlier and smaller work</h2>
                <ol className="flex flex-col gap-10">
                    {otherProjects.map((project) => (
                        <DatedItem key={project.name} period={project.period}>
                            <div className="flex flex-col gap-1.5">
                                <h3 className="text-job">
                                    {project.name}, {project.company}
                                </h3>
                                <p>{project.summary}</p>
                                <TechList items={project.tech} />
                            </div>
                        </DatedItem>
                    ))}
                </ol>
            </section>
        </SiteShell>
    );
}
