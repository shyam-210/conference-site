import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaGlobe, FaBook, FaUsers, FaAward } from 'react-icons/fa';
import './About.css';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const stats = [
        { icon: <FaGlobe />, value: '6', label: 'Streams' },
        { icon: <FaUsers />, value: '100+', label: 'Participants' },
        { icon: <FaBook />, value: 'ISBN', label: 'Publication' },
        { icon: <FaAward />, value: 'Scopus', label: 'Indexing' },
    ];

    const highlights = [
        {
            title: 'Hybrid Mode',
            description: 'Participate both online and offline for maximum flexibility',
        },
        {
            title: 'ISBN Publication',
            description: 'All accepted papers published in conference proceedings',
        },
        {
            title: 'Journal Opportunity',
            description: 'Selected papers for SSRG-IJCSE with Scopus/Web of Science indexing',
        },
        {
            title: 'Networking',
            description: 'Connect with researchers, industry experts, and academics',
        },
    ];

    return (
        <section id="about" className="about" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        About <span className="gradient-text">ICSDET '26</span>
                    </h2>
                    <p className="section-subtitle">
                        Join us in shaping the future of sustainable development through
                        cutting-edge engineering and technology innovations
                    </p>
                </motion.div>

                {/* Stats */}
                <motion.div
                    className="stats-grid"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {stats.map((stat, index) => {
                        const isClickable = stat.label === 'Streams';
                        return (
                            <motion.div
                                key={index}
                                className={`stat-card card-glass ${
                                    isClickable ? 'clickable' : ''
                                }`}
                                onClick={
                                    isClickable ? () => scrollToSection('topics') : undefined
                                }
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={
                                    isInView
                                        ? { opacity: 1, scale: 1 }
                                        : { opacity: 0, scale: 0.9 }
                                }
                                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                            >
                                <div className="stat-icon">{stat.icon}</div>
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Highlights */}
                <motion.div
                    className="highlights-grid"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    {highlights.map((highlight, index) => (
                        <motion.div
                            key={index}
                            className="highlight-card card-glass"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        >
                            <h3 className="highlight-title">{highlight.title}</h3>
                            <p className="highlight-description">{highlight.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Mission Statement */}
                <motion.div
                    className="mission-statement card-glass"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <h3 className="mission-title">Our Mission</h3>
                    <p className="mission-text">
                        ICSDET '26 brings together researchers, academicians, industry professionals,
                        and students to share innovative ideas and research findings in sustainable
                        development. We aim to foster collaboration and knowledge exchange that
                        addresses global challenges through engineering and technological solutions.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
