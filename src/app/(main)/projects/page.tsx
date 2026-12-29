import './style.css'
import ProjectsCard from "@/app/(main)/projects/card";
import {featuredProjects, otherProjects} from "@/data/projects";

const Projects = () => {

    return (
        <div className="mt-10 xl:ml-48 ml-12 min-h-screen">
            <div className="w-full">
                <div className="my-10 font-sans xl:ml-2 lg:ml-36 ml-20 justify-center">
                    <h1 className="text-4xl font-bold text-slate-600 font-sans">My Projects</h1>
                </div>
                <div className="gap-2 mb-14 xl:w-[1380px]">
                    <section className="text-gray-700 body-font">
                        <div className="container px-5 py-12 mx-auto">
                            <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
                                {
                                    featuredProjects.map((item) => (
                                        <ProjectsCard key={item.slug} item={item} />
                                    ))
                                }
                            </div>
                        </div>
                    </section>
                    <section className="px-5 max-w-3xl font-sans text-gray-700">
                        <h2 className="text-2xl font-semibold text-slate-600 mb-5">Earlier and smaller work</h2>
                        <ul>
                            {otherProjects.map((item) => (
                                <li key={item.name} className="mb-6">
                                    <h3 className="font-medium text-base">{item.name}, {item.company}</h3>
                                    <div className="text-sm text-slate-600">{item.period}</div>
                                    <p className="text-base mt-1">{item.summary}</p>
                                    <div className="text-sm mt-1">{item.tech.join(", ")}</div>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default Projects;