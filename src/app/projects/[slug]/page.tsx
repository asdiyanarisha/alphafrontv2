import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DefinitionRow } from "@/components/rows";
import SiteShell from "@/components/site-shell";
import TechList from "@/components/tech-list";
import TextLink from "@/components/text-link";
import { featuredProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

interface Props {
    params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => featuredProjects.map(({ slug }) => ({ slug }));

const findIndex = async (params: Props["params"]) => {
    const { slug } = await params;
    const index = featuredProjects.findIndex((project) => project.slug === slug);
    if (index === -1) notFound();
    return index;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const project = featuredProjects[await findIndex(params)];
    return pageMetadata({
        title: project.name,
        description: project.intro,
        path: `/projects/${project.slug}`,
        image: `${project.slug}.png`,
        imageAlt: `${project.name}, a project by Risha Asdiyana Rifi`,
    });
}

export default async function ProjectDetail({ params }: Props) {
    const index = await findIndex(params);
    const project = featuredProjects[index];
    const next = featuredProjects[(index + 1) % featuredProjects.length];
    const { comparison, flow, image, website } = project;
    const facts = [
        { label: "Role", value: project.role },
        { label: "Company", value: project.company },
        { label: "Period", value: project.period },
    ];

    return (
        <SiteShell path={`/projects/${project.slug}`}>
            <section className="flex flex-col gap-9">
                <div>
                    <h1 className="text-display">{project.name}</h1>
                    <p className="mt-4 max-w-[640px] text-lead">{project.intro}</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-10 gap-y-7">
                    <div className="min-w-0 max-w-[400px] flex-[1_1_300px]">
                        <Image {...image} alt={image.alt} loading="eager" className="w-full rounded-lg" />
                    </div>
                    <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-4">
                        <dl className="flex flex-col gap-3.5">
                            {facts.map(({ label, value }) => (
                                <div key={label}>
                                    <dt className="text-meta text-muted">{label}</dt>
                                    <dd className="font-bold">{value}</dd>
                                </div>
                            ))}
                        </dl>
                        <TechList items={project.tech} />
                        {website && <TextLink href={website.href}>{website.label}</TextLink>}
                    </div>
                </div>
            </section>

            {comparison && (
                <section>
                    <h2 className="mb-7 text-heading">{comparison.title}</h2>
                    <div className="flex flex-col gap-6">
                        {comparison.bars.map(({ label, value }) => {
                            const max = Math.max(...comparison.bars.map((bar) => bar.value));
                            return (
                                <div key={label}>
                                    <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                                        <span>{label}</span>
                                        <b className="text-[1.75rem] leading-[1.4]">{value.toLocaleString("en-US")}</b>
                                    </div>
                                    <div aria-hidden="true" className="h-8 overflow-hidden rounded-md bg-blush">
                                        <div className="h-full bg-plum" style={{ width: `${(value / max) * 100}%` }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {flow && (
                <section>
                    <h2 className="mb-7 text-heading">{flow.title}</h2>
                    <dl className="flex flex-col gap-6">
                        {flow.steps.map(({ title, text }) => (
                            <DefinitionRow key={title} term={title}>
                                {text}
                            </DefinitionRow>
                        ))}
                    </dl>
                </section>
            )}

            <section>
                <h2 className="mb-7 text-heading">What I worked on</h2>
                <dl className="flex flex-col gap-6">
                    {project.work.map(({ title, text }) => (
                        <DefinitionRow key={title} term={title}>
                            {text}
                        </DefinitionRow>
                    ))}
                </dl>
            </section>

            <TextLink href={`/projects/${next.slug}`}>Next project: {next.name}</TextLink>
        </SiteShell>
    );
}
