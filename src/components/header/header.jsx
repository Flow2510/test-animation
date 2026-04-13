import { useEffect, useState } from 'react'
import './header.scss'

export default function Header() {
    const [showHeader, setShowHeader] = useState(true);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            if (window.scrollY > lastScrollY){
                setShowHeader(false);
            } else {
                setShowHeader(true);
            }
            lastScrollY = window.scrollY;
        };
        window.addEventListener("scroll", handleScroll)

        return() => window.removeEventListener('scroll', handleScroll);
    }, [])

    return(
        <header className={`header${showHeader? "" : " header--hidden"}`}>
            <h1>LOGO</h1>
            <nav className='header__nav'>
                <a href="#" className='header__nav-link'>
                    <span className='header__nav-span header__nav-span--1'>link text</span>
                    <span className='header__nav-span header__nav-span--2'>link text</span>
                </a>
                <a href="#" className='header__nav-link'>
                    <span className='header__nav-span header__nav-span--1'>link text</span>
                    <span className='header__nav-span header__nav-span--2'>link text</span>
                </a>
                <a href="#" className='header__nav-link'>
                    <span className='header__nav-span header__nav-span--1'>link text</span>
                    <span className='header__nav-span header__nav-span--2'>link text</span>
                </a>
                <a href="#" className='header__nav-link'>
                    <span className='header__nav-span header__nav-span--1'>link text</span>
                    <span className='header__nav-span header__nav-span--2'>link text</span>
                </a>
            </nav>
        </header>
    )
}