import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import type {LinkData} from "components/Navbar/Navbar.tsx";

interface LinksProps {
    selectedIndex?: number;
    linksData: LinkData[];
    isMobile: boolean;
}

const Links : React.FC<LinksProps> = ({
    selectedIndex = 0,
    isMobile = false,
    linksData,
} : LinksProps) => {

    const linksHtml = linksData.map(
        (linkData, index) => {
            return (
                <li key={index}>
                    <Link
                        className={`title block px-4 py-2 xl:px-8 2xl:px-14 desktop:py-6 hover:underline hover:text-accent ${selectedIndex === index ? 'text-accent underline' : 'text-light-text'}`}
                        to={linkData.href}
                    >
                        {linkData.label}
                    </Link>
                </li>
            )
        }
    );

    return (
        <ul className={
            isMobile
                ? "flex desktop:hidden flex-col p-4"
                : "hidden desktop:flex flex-row flex-1 justify-center px-0 lg:px-2 xl:px-10"}
        >
            {linksHtml}
        </ul>
    )
};

export default Links;