'use client'

import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {GitHubLogoIcon, LinkedInLogoIcon, EnvelopeClosedIcon} from "@radix-ui/react-icons";
import {useEffect, useRef, useState} from 'react';
import "./styles.css";
import Link from "next/link";
import {experience} from "@/data/experience";
import {contacts, education, profile, skillGroups, timeline} from "@/data/profile";

const contactIcons = {Email: EnvelopeClosedIcon, LinkedIn: LinkedInLogoIcon, GitHub: GitHubLogoIcon};

const Summary = () => {
    const [isVisible, setVisible] = useState(false);
    const domRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => setVisible(entry.isIntersecting));
        });

        if (domRef.current) {
            observer.observe(domRef.current);
        }

    }, []);

    return (
        <div ref={domRef} className={`mt-52 pt-36 shadow-2xl mb-10 fade-in-section ${isVisible ? 'is-visible' : ''}`} id="about-me">
            <div className="flex items-center justify-center font-sans bg-black text-white">
                <div className="xl:w-1/2 my-20 mt-20 w-full">
                    <div className="flex flex-row justify-center">
                        <Avatar className="w-[10rem] h-[10rem] border border-slate-200 border-4">
                            <AvatarImage src="https://avatars.githubusercontent.com/u/19662749?v=4"/>
                            <AvatarFallback>RAR</AvatarFallback>
                        </Avatar>
                    </div>
                    <div className="flex flex-col justify-center my-5 font-sans">
                        <div className="w-full flex justify-center my-10">
                            <h2 className="text-2xl font-semibold text-slate-300">About Me</h2>
                        </div>
                        <div
                            className="content-summary">
                            <p className="text-wrap">{profile.summary}</p>
                            {timeline.map((item) => (
                                <p key={item.period} className="text-wrap mt-8">
                                    <span className="font-bold text-white">{item.period}: {item.title}.</span>{" "}
                                    {item.description}
                                </p>
                            ))}
                            <p className="text-wrap mt-8">
                                {education.school}, {education.degree}, {education.period}. GPA {education.gpa}.
                            </p>
                        </div>
                    </div>
                    <div className="py-14">
                        <div className="w-full flex justify-center my-10">
                            <h2 className="text-2xl font-semibold text-slate-300">My Experience</h2>
                        </div>

                        {experience.map((item) => (
                            <div key={item.period} className="content-summary mt-5">
                                <div className="flex flex-col lg:flex-row m-5 mt-3">
                                    <div className="lg:w-1/4 lg:pr-4 text-left text-base">{item.period}</div>
                                    <div className="lg:w-3/4 flex flex-col">
                                        <h3 className="text-base font-semibold">{item.role}, {item.company}</h3>
                                        <p className="text-wrap mt-1.5 text-base leading-6">{item.description}</p>
                                        <div className="mt-5 w-full flex flex-row flex-wrap gap-1.5 text-amber-50 font-sans">
                                            {item.tech.map((tech) => (
                                                <div key={tech} className="bg-gray-600 rounded-xl p-1 px-2 text-sm">{tech}</div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="pb-12">
                        <div className="w-full flex justify-center my-10">
                            <h2 className="text-2xl font-semibold text-slate-300">My Skills</h2>
                        </div>
                        <div>
                            <div
                                className="mt-5 w-full flex flex-row flex-wrap justify-center gap-3 text-amber-50 font-sans">
                                {
                                    skillGroups.flatMap((group) => group.items).map((skill) => (
                                        <div key={skill}
                                             className="bg-gray-600 rounded-xl p-1 px-5 text-base">
                                            {skill}
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                    <div className="">
                        <div className="w-full flex justify-center my-10">
                            <h2 className="text-2xl font-semibold text-slate-300">Let's Connect Me!</h2>
                        </div>
                        <div className="flex pb-3 justify-center" id="let-connect">
                            <div className="flex flex-row gap-5 w-1/2 justify-center">
                                {contacts.map(({label, href}) => {
                                    const Icon = contactIcons[label];
                                    return (
                                        <Link key={label} href={href} aria-label={label}
                                              className="bg-white hover:border-white hover:bg-black rounded-full">
                                            <Icon className="h-12 w-12 p-2 text-black hover:text-white"/>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Summary;