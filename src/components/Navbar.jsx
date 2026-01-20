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
    { id: 'anniversary', label: '25 Years' },
    { id: 'press', label: 'Press' },
    { id: 'engage', label: 'Engage' },
];

function Navbar({ activeSection, onNavClick }) {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'solid' : 'transparent'}`} id="navbar">
            <img src={sccLogo} alt="SCC Logo" className="nav-logo" onClick={() => onNavClick('opening')} />
            <ul className="nav-links">
                {navItems.map((item) => (
                    <li key={item.id}>
                        <button
                            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                            onClick={() => onNavClick(item.id)}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navbar;
