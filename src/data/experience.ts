export interface Job {
    period: string;
    role: string;
    company: string;
    description: string;
    tech: string[];
}

// Newest first.
export const experience: Job[] = [
    {
        period: "May 2026 to now",
        role: "Squad Lead Backend Developer",
        company: "Komerce",
        description: "I lead three backend engineers on Komcards, Komship and RajaOngkir. We moved payment processing to a new provider across 7 applications.",
        tech: ["Go", "PostgreSQL", "MariaDB", "RabbitMQ", "MongoDB", "Redis"],
    },
    {
        period: "Mar to May 2026",
        role: "Middle Backend Engineer",
        company: "eDOT",
        description: "Worked on features for eSuite, the company’s ERP, including the quotation-to-sales-order flow with stock reservation.",
        tech: ["Go", "RabbitMQ", "MongoDB", "Redis"],
    },
    {
        period: "Dec 2022 to Mar 2026",
        role: "Backend, then Senior Backend Engineer",
        company: "Komerce",
        description: "Designed and developed Komcards. Moved Komship to RabbitMQ, fixed memory and goroutine leaks with pprof, and mentored junior engineers.",
        tech: ["Go", "PostgreSQL", "MySQL", "RabbitMQ", "Redis"],
    },
    {
        period: "Feb to May 2023",
        role: "Backend Engineer, freelance",
        company: "Perveks",
        description: "Built a Go application that reads text from ship cargo documents using Tesseract OCR.",
        tech: ["Go", "PostgreSQL", "gosseract"],
    },
    {
        period: "Sep 2018 to Nov 2022",
        role: "Data Engineer",
        company: "Atmatech",
        description: "Built a crawler for social media and online news, used to analyse issues and trends.",
        tech: ["Python", "Scala", "Scrapy", "Celery", "Django"],
    },
    {
        period: "Jun 2016 to Aug 2018",
        role: "Junior Software Engineer",
        company: "Ebdesk",
        description: "Built and maintained Python tools for media monitoring, and installed the product at client sites.",
        tech: ["Python", "Apache Solr", "NSQ", "Beanstalkd"],
    },
];
