import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = ({ activeTab, onTabChange, tabs }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleTabClick = (tabId) => {
        onTabChange(tabId);
        setIsMobileMenuOpen(false);
    };

    return (
        <motion.nav
            className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container navbar-container">
                <div className="navbar-brand" onClick={() => handleTabClick('home')}>
                    <span className="gradient-text">ICSDET '26</span>
                </div>

                {/* Desktop Menu */}
                <ul className="navbar-links desktop-menu">
                    {tabs.slice(0, 4).map((tab) => (
                        <li key={tab.id}>
                            <button
                                onClick={() => handleTabClick(tab.id)}
                                className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                            >
                                {tab.label}
                            </button>
                        </li>
                    ))}
                </ul>

                <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=icsdet2026@gmail.com&su=ICSDET%2026%20Registration"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-register"
                >
                    Register Now
                </a>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-menu-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3 }}
                    >
                        <ul className="mobile-menu-links">
                            {tabs.map((tab) => (
                                <li key={tab.id}>
                                    <button
                                        onClick={() => handleTabClick(tab.id)}
                                        className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                                    >
                                        {tab.label}
                                    </button>
                                </li>
                            ))}
                            <li>
                                <a
                                    href="https://mail.google.com/mail/?view=cm&fs=1&to=icsdet2026@gmail.com&su=ICSDET%2026%20Registration"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                >
                                    Register Now
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </div>
        </motion.nav>
    );
};

export default Navbar;
