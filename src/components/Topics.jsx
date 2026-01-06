import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    FaCog,
    FaBolt,
    FaMicrochip,
    FaLaptopCode,
    FaChartLine,
    FaFlask,
} from 'react-icons/fa';
import './Topics.css';

const Topics = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const topics = [
        {
            icon: <FaCog />,
            stream: 'MECH',
            title: 'Mechanical Engineering',
            topics: [
                'Computational Mechanics',
                'Rapid Prototyping',
                'CFD',
                'Composites',
                'CIM',
                'Heat Transfer',
            ],
            color: '#00d9ff',
        },
        {
            icon: <FaBolt />,
            stream: 'EEE',
            title: 'Electrical Engineering',
            topics: [
                'Energy Management',
                'Robotics',
                'Smart Grid',
                'Drones',
                'Renewable Energy',
                'EV Technologies',
            ],
            color: '#a855f7',
        },
        {
            icon: <FaMicrochip />,
            stream: 'ECE',
            title: 'Electronics Engineering',
            topics: [
                'SoC Design',
                'Quantum Electronics',
                'Speech Processing',
                'RF Circuits',
                'Computer Vision',
            ],
            color: '#3b82f6',
        },
        {
            icon: <FaLaptopCode />,
            stream: 'CSE/IT/AI&DS',
            title: 'Computing & IT',
            topics: [
                'NLP',
                'Decision Support Systems',
                'Cyber Security',
                'WSN',
                'Soft Computing',
                'Cloud Computing',
            ],
            color: '#ec4899',
        },
        {
            icon: <FaChartLine />,
            stream: 'MBA',
            title: 'Management',
            topics: [
                'Digital Leadership',
                'FinTech',
                'Remote Work Leadership',
                'AI Ethics in Business',
            ],
            color: '#00d9ff',
        },
        {
            icon: <FaFlask />,
            stream: 'S&H',
            title: 'Science & Humanities',
            topics: [
                'Non-linear Modeling',
                'Nano-particles',
                'Smart Materials',
                'ChatGPT in Language Teaching',
            ],
            color: '#a855f7',
        },
    ];

    return (
        <section id="topics" className="topics" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        Conference <span className="gradient-text">Streams</span>
                    </h2>
                    <p className="section-subtitle">
                        Explore diverse research areas across six major streams of engineering,
                        technology, and management
                    </p>
                </motion.div>

                <div className="topics-grid">
                    {topics.map((topic, index) => (
                        <motion.div
                            key={index}
                            className="topic-card card-glass"
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="topic-icon" style={{ color: topic.color }}>
                                {topic.icon}
                            </div>
                            <div className="topic-stream">{topic.stream}</div>
                            <h3 className="topic-title">{topic.title}</h3>
                            <ul className="topic-list">
                                {topic.topics.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                            <a
                                href={`https://mail.google.com/mail/?view=cm&fs=1&to=icsdet2026@gmail.com&su=Paper%20Submission:%20${encodeURIComponent(
                                    topic.title
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary btn-submit-paper"
                            >
                                Submit Paper
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Topics;
