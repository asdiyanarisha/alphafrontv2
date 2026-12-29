// TODO: replace with the real domain before release. Link previews need it.
export const siteUrl = "http://localhost:3000";

export const profile = {
    name: "Risha Asdiyana Rifi",
    shortName: "Risha",
    role: "Backend engineer and squad lead",
    summary: "I build the parts of payment and logistics systems that people never see, mostly in Go.",
};

export const contacts = [
    { label: "Email", href: "mailto:asdiyanarisha@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/asdiyanarisha/" },
    { label: "GitHub", href: "https://github.com/asdiyanarisha" },
] as const;

export interface TimelineEntry {
    period: string;
    title: string;
    description: string;
    /** Link the project names in the description. */
    linkProjects?: boolean;
}

export const timeline: TimelineEntry[] = [
    {
        period: "2016 to 2022",
        title: "Data engineering",
        description: "Crawlers and media monitoring tools, mostly in Python.",
    },
    {
        period: "2022 to 2026",
        title: "Backend in Go",
        description: "Virtual debit cards at Komcards, and a queue at Komship that went from 10,000 to 100,000 transactions a day.",
        linkProjects: true,
    },
    {
        period: "2026 to now",
        title: "Leading a squad",
        description: "I lead three backend engineers at Komerce, working on Komcards, Komship and RajaOngkir.",
    },
];

export const skillGroups = [
    { label: "Languages", items: ["Go", "Python", "PHP", "JavaScript", "Scala", "Java"] },
    { label: "Data", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Apache Solr"] },
    { label: "Tools", items: ["Docker", "RabbitMQ", "gRPC", "Celery", "Flask", "Django", "Selenium"] },
];

export const education = {
    school: "Universitas Amikom Yogyakarta",
    degree: "Associate’s Degree in Informatics Management",
    period: "2013 to 2016",
    gpa: "3.60 / 4.00",
};
