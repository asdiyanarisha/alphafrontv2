import { Fragment } from "react";
import ProjectRow from "@/components/project-row";
import { DatedItem, DefinitionRow } from "@/components/rows";
import SiteShell from "@/components/site-shell";
import TechList from "@/components/tech-list";
import TextLink from "@/components/text-link";
import { experience } from "@/data/experience";
import { education, profile, skillGroups, timeline } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
    description: `${profile.role}. ${profile.summary}`,
    path: "/",
    image: "home.png",
    imageAlt: `Portrait of ${profile.name}, ${profile.role.toLowerCase()}`,
});

const withProjectLinks = (text: string) => {
    const names = featuredProjects.map(({ name }) => name).join("|");
    return text.split(new RegExp(`(${names})`)).map((part, index) => {
        const project = featuredProjects.find(({ name }) => name === part);
        return project ? (
            <TextLink key={index} href={`/projects/${project.slug}`} inline>
                {part}
            </TextLink>
        ) : (
            <Fragment key={index}>{part}</Fragment>
        );
    });
};

export default function Home() {
    return (
        <SiteShell path="/">
            <section id="about" className="scroll-mt-10">
                <h1 className="text-display">Hey, I’m {profile.shortName}!</h1>
                <p className="mb-9 mt-4 max-w-[600px] text-lead">{profile.summary}</p>
                <ol className="flex flex-col gap-5">
                    {timeline.map(({ period, title, description, linkProjects }) => (
                        <DatedItem key={period} period={period}>
                            <p>
                                <b>{title}.</b> {linkProjects ? withProjectLinks(description) : description}
                            </p>
                        </DatedItem>
                    ))}
                </ol>
            </section>

            <section id="projects" className="scroll-mt-10">
                <h2 className="mb-7 text-heading">Projects</h2>
                <div className="mb-4 flex flex-col gap-4">
                    {featuredProjects.map((project) => (
                        <ProjectRow key={project.slug} project={project} heading="h3" />
                    ))}
                </div>
                <TextLink href="/projects">See all projects</TextLink>
            </section>

            <section id="experience" className="scroll-mt-10">
                <h2 className="mb-7 text-heading">Experience</h2>
                <ol className="flex flex-col gap-10">
                    {experience.map((job) => (
                        <DatedItem key={job.period} period={job.period}>
                            <div className="flex flex-col gap-1.5">
                                <h3 className="text-job">
                                    {job.role}, {job.company}
                                </h3>
                                <p>{job.description}</p>
                                <TechList items={job.tech} />
                            </div>
                        </DatedItem>
                    ))}
                </ol>
            </section>

            <section>
                <h2 className="mb-7 text-heading">Skills and education</h2>
                <dl className="flex flex-col gap-4">
                    {skillGroups.map(({ label, items }) => (
                        <DefinitionRow key={label} term={label}>
                            {items.join(", ")}
                        </DefinitionRow>
                    ))}
                    <DefinitionRow term="Education">
                        {education.school}, {education.degree}, {education.period}. GPA {education.gpa}.
                    </DefinitionRow>
                </dl>
            </section>
        </SiteShell>
    );
}
