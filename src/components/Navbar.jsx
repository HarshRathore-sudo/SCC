import { useEffect, useState } from 'react';
import sccLogo from '../assets/SCC_logo.png';

const navItems = [
    { id: 'opening', label: 'Opening' },
    { id: 'beginning', label: 'Beginning' },
    { id: 'rise', label: 'Rise' },
    { id: 'world-stage', label: 'World Stage' },
    { id: 'ensemble', label: 'Ensemble' },
    { id: 'repertoire', label: 'Repertoire' },
    { id: 'performances', label: 'Performances' },
    { id: 'legacy', label: 'Legacy' },
    // { id: 'anniversary', label: '25 Years' },
    { id: 'press', label: 'Press' },
    { id: 'engage', label: 'Engage' },
];

function Navbar({ activeSection, onNavClick }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (isMobileMenuOpen && !e.target.closest('.navbar')) {
                setIsMobileMenuOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [isMobileMenuOpen]);

    // Close menu on escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') setIsMobileMenuOpen(false);
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    const handleNavClick = (id) => {
        onNavClick(id);
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'solid' : 'transparent'} ${isMobileMenuOpen ? 'menu-open' : ''}`} id="navbar">
            <img src={sccLogo} alt="SCC Logo" className="nav-logo" onClick={() => handleNavClick('opening')} />

            {/* Hamburger Button */}
            <button
                className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
            >
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
            </button>

            {/* Navigation Links */}
            <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                {navItems.map((item) => (
                    <li key={item.id}>
                        <button
                            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                            onClick={() => handleNavClick(item.id)}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
            </ul>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && <div className="mobile-menu-overlay" onClick={() => setIsMobileMenuOpen(false)} />}
        </nav>
    );
}

export default Navbar;
