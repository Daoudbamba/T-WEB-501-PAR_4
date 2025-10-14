import {useEffect, useState} from "react";
import {getProjects, type Project, type Techno} from "services/common/api";

function Projects() {
    const [data, setData] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string|null>(null);

    useEffect(() => {
        let ignore = false;
        getProjects().then(
            data => {
                if(!ignore) {
                    if(data === null) {
                        setError("Oups, Il semblerait que quelque chose se soit mal passé pendant la récupération des projets.");
                    }
                    else {
                        setData(data);
                    }
                    setLoading(false);
                }
            }
        );
        return () => {
            ignore = true;
        }
    }, []);

    let message : string|null = null;

    if (loading)
        message = "Chargement...";
    if (error)
        message = error;


    return (
        <section id='projects' className="flex flex-col flex-1 px-13 sm:px-20 py-10 text-light-text">
            <h2 className="title text-4xl underline">Projets</h2>
            {message != null
                ? (
                    <p className="mt-10 body">{message}</p>
                )
                : (
                    <div className="grid lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-10 mt-10">
                        {
                            data.map((project: Project) => {
                                return (
                                    <div
                                        key={`project-${project.id}`}
                                        className="flex flex-col rounded-xl overflow-clip hover:scale-105 transition-transform duration-300"
                                    >
                                        <img src={project.image_link} alt={`${project.title} logo`} className="h-full w-full"/>
                                        <div className="flex flex-col gap-2 bg-secondary p-4">
                                            <div className="flex flex-row flex-wrap">
                                                {
                                                    project.technos?.map((techno: Techno, index : number) => {
                                                        return (
                                                            <div
                                                                key={`project-${project.id}-techno-${index}`}
                                                                className="bg-accent px-4 rounded-full body-highlight"
                                                            >
                                                                <a href={techno.link}>
                                                                    {techno.name}
                                                                </a>
                                                            </div>
                                                        );
                                                    })
                                                }
                                            </div>
                                            <p className="title mt-2">
                                                {project.title}
                                            </p>
                                            <div className="flex flex-row gap-2 items-center">
                                                {
                                                    project.project_link
                                                        ? (
                                                            <a
                                                                className="rounded-full p-2 md:p-4 bg-light-text text-primary hover:bg-black hover:text-white transition duration-200 ease-in-out"
                                                                href={project.project_link}
                                                            >
                                                                <i className="fa-brands fa-github fa-xl"/>
                                                            </a>
                                                        )
                                                        : ""
                                                }
                                                {
                                                    project.website_link
                                                        ? (
                                                            <a
                                                                className="rounded-full p-2 md:p-4 bg-light-text text-primary hover:bg-blue-500 hover:text-white transition duration-200 ease-in-out"
                                                                href={project.website_link}
                                                            >
                                                                <i className="fa-solid fa-earth-africa fa-xl"/>
                                                            </a>
                                                        )
                                                        : ""
                                                }
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        }
                    </div>
                )
            }
            <a
                className="title cta-button max-w-lg p-2 mt-10 animate-appear mx-auto flex flex-row items-center"
                href="#contact"
            >
                <span className="rounded-full p-3 flex-1 text-center">
                    Convaincu ? Contactez-moi !
                </span>
                <span className="rounded-full bg-light-text p-3">
                    <i className="text-primary animate-bounce fa-solid fa-envelope"/>
                </span>
            </a>
        </section>
    );
}

export default Projects;