interface Entry {
    title: string;
    text: string;
}

export interface FeaturedProject {
    slug: string;
    name: string;
    company: string;
    period: string;
    role: string;
    /** Shown in project lists. */
    summary: string;
    /** Opening paragraph of the detail page. */
    intro: string;
    tech: string[];
    image: { src: string; width: number; height: number; alt: string };
    website?: { label: string; href: string };
    flow?: { title: string; steps: Entry[] };
    comparison?: { title: string; bars: { label: string; value: number }[] };
    work: Entry[];
}

export interface OtherProject {
    name: string;
    company: string;
    period: string;
    summary: string;
    tech: string[];
}

export const featuredProjects: FeaturedProject[] = [
    {
        slug: "komcards",
        name: "Komcards",
        company: "Komerce",
        period: "2024 to now",
        role: "Senior Backend Engineer, now Squad Lead",
        summary: "Virtual debit cards for online businesses. I designed the asynchronous payment processing and duplicate protection.",
        intro: "Virtual debit cards that let online businesses manage expenses digitally, without physical cards.",
        tech: ["Go", "PostgreSQL", "RabbitMQ", "Redis"],
        image: { src: "/project/komcards-art.jpg", width: 610, height: 568, alt: "Hand holding four Komcards virtual debit cards" },
        website: { label: "Visit komcards.id", href: "https://www.komcards.id/" },
        flow: {
            title: "How a payment is processed",
            steps: [
                { title: "API", text: "Accepts the payment request." },
                { title: "Redis", text: "Checks the idempotency key to prevent duplicate transactions." },
                { title: "RabbitMQ", text: "Queues the third-party and database work." },
                { title: "Consumer", text: "Calls the provider, and retries with exponential backoff." },
            ],
        },
        work: [
            { title: "Asynchronous payments", text: "Moved heavy third-party and database work off the main API with a RabbitMQ publisher and consumer pattern." },
            { title: "Duplicate protection", text: "Used idempotency keys in Redis, so a retried or repeated request does not create a second payment." },
            { title: "Controlled retries", text: "Exponential backoff handles third-party failures without overwhelming downstream services." },
            { title: "Decline fee risk", text: "Built a system that monitors failed transactions in real time, reducing undetected losses." },
            { title: "Stability", text: "Found and fixed memory and goroutine leaks in Go services using pprof." },
            { title: "Features, security", text: "Developed unlimited card and Komcards Score logic, and strengthened security across the application." },
        ],
    },
    {
        slug: "komship",
        name: "Komship",
        company: "Komerce",
        period: "2022 to now",
        role: "Backend Engineer, now Squad Lead",
        summary: "Multi-courier shipping. Moving from Laravel Queue to RabbitMQ raised capacity ten times.",
        intro: "A multi-courier shipping platform. Shipment tracking updates were failing, so I moved its messaging from Laravel Queue to RabbitMQ.",
        tech: ["Go", "MySQL", "RabbitMQ", "Redis"],
        image: { src: "/project/komship-art.jpg", width: 635, height: 535, alt: "Komship illustration of a courier holding parcels" },
        comparison: {
            title: "Transactions handled per day",
            bars: [
                { label: "Before, on Laravel Queue", value: 10_000 },
                { label: "After, on RabbitMQ", value: 100_000 },
            ],
        },
        work: [
            { title: "Messaging migration", text: "Migrated the messaging infrastructure from Laravel Queue to RabbitMQ." },
            { title: "Shipment tracking", text: "Resolved the update failures that had caused 10,000 errors a day." },
            { title: "Payment migration", text: "Moved Komship to a new payment provider, along with 6 other Komerce applications." },
        ],
    },
];

export const otherProjects: OtherProject[] = [
    {
        period: "2026",
        name: "Payment provider migration",
        company: "Komerce",
        summary: "Moved payment processing to a new provider across 7 applications.",
        tech: ["Go", "PostgreSQL", "RabbitMQ"],
    },
    {
        period: "2023",
        name: "Cargo document OCR",
        company: "Perveks",
        summary: "Go application that reads text from ship cargo documents.",
        tech: ["Go", "PostgreSQL", "gosseract"],
    },
    {
        period: "2018 to 2022",
        name: "Netray",
        company: "Atmatech",
        summary: "Crawlers that collect social media and online news for trend analysis.",
        tech: ["Python", "Scala", "Scrapy"],
    },
    {
        // From the previous site, not the CV.
        period: "2020 to 2021",
        name: "Fayon ERP",
        company: "Rasabaik",
        summary: "ERP covering products, warehouse, order tracking and accounting.",
        tech: ["Laravel", "MongoDB", "Python"],
    },
    {
        period: "2016 to 2018",
        name: "Media monitoring tools",
        company: "Ebdesk",
        summary: "Python tools for the daily operation of a media monitoring application.",
        tech: ["Python", "Apache Solr", "NSQ"],
    },
];
