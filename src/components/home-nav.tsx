"use client";

import { useEffect, useState } from "react";
import PanelLink from "./panel-link";

const sections = [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
];

const HomeNav = () => {
    const [active, setActive] = useState(sections[0].id);

    useEffect(() => {
        // The current section is the last one whose top has passed 40% of the screen.
        const update = () => {
            const passed = sections.filter(({ id }) => {
                const element = document.getElementById(id);
                return element !== null && element.getBoundingClientRect().top < window.innerHeight * 0.4;
            });
            setActive(passed.at(-1)?.id ?? sections[0].id);
        };

        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    return sections.map(({ id, label }) => (
        <PanelLink key={id} href={`#${id}`} label={label} current={active === id ? "true" : undefined} />
    ));
};

export default HomeNav;
