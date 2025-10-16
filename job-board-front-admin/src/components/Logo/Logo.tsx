import React from 'react'
import logo from './logo.jpg'

interface LogoProps {
    isSmall?: boolean;
}

const Logo : React.FC<LogoProps> = ({
    isSmall = true
} : LogoProps) => {
    const sizeVariants = {
        small: 'size-13',
        big: 'size-345',
    };


    return (
        <a className="flex flex-row items-center" href="/">
            <img
                className={`rounded-full ${isSmall ? sizeVariants.small : sizeVariants.big}`}
                src={logo}
                alt="App logo"
            />
            <span className="logo text-light-text text-4xl mx-4">
                DAZU
            </span>
        </a>
    )
}

export default Logo;