import type { FeaturedProject } from "@/data/projects";

const ProjectsCard = ({ item }: { item: FeaturedProject }) => {
    return (
        <div className="p-4 md:w-1/3 md:mb-0 mb-6 flex flex-col items-center max-w-sm">
            <div
                className="bg-gray-300 h-56 w-full rounded-lg shadow-md bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image.src})` }}
            ></div>

            <div className="w-70 bg-white -mt-10 shadow-lg rounded-lg overflow-hidden p-5 min-h-64">
                <div className="text-sm">{item.tech.join(", ")}</div>
                <h2 className="mt-1 font-sans font-medium text-base">{item.name}</h2>
                <div className="text-sm text-slate-600">{item.company}, {item.period}</div>
                <p className="text-base my-1.5">{item.summary}</p>
            </div>
        </div>
    );
}

export default ProjectsCard;
