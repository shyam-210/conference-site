import { FaEnvelope, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const quickLinks = [
        { id: 'about', label: 'About' },
        { id: 'topics', label: 'Topics' },
        { id: 'timeline', label: 'Important Dates' },
        { id: 'registration', label: 'Registration' },
        { id: 'venue', label: 'Venue' },
    ];

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    {/* Brand */}
                    <div className="footer-brand">
                        <h3 className="gradient-text">ICSDET '26</h3>
                        <p className="footer-tagline">
                            International Conference on Sustainable Development in Engineering and Technology
                        </p>
                        <div className="footer-contact">
                            <div className="footer-contact-item">
                                <FaEnvelope />
                                <a href="mailto:icsdet2026@gmail.com">icsdet2026@gmail.com</a>
                            </div>
                            <div className="footer-contact-item">
                                <FaMapMarkerAlt />
                                <span>K.L.N. College of Engineering, Madurai</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul>
                            {quickLinks.map((link) => (
                                <li key={link.id}>
                                    <button onClick={() => scrollToSection(link.id)}>
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Important Info */}
                    <div className="footer-info">
                        <h4 className="footer-title">Conference Details</h4>
                        <ul>
                            <li>Date: March 18, 2026</li>
                            <li>Mode: Hybrid (Online & Offline)</li>
                            <li>Venue: K.L.N. College of Engineering</li>
                            <li>Location: Madurai, Tamil Nadu</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <p>
                        © 2026 ICSDET. All rights reserved. | K.L.N. College of Engineering
                    </p>
                    <p className="footer-love">
                        Made by Students of Department of AI&DS 2022-2026
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
