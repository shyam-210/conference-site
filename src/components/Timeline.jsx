import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    FaPaperPlane,
    FaCheckCircle,
    FaFileAlt,
    FaCalendarCheck,
} from 'react-icons/fa';
import './Timeline.css';

const Timeline = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const events = [
        {
            icon: <FaPaperPlane />,
            title: 'Abstract Submission',
            date: 'February 25, 2026',
            description: 'Submit your research abstract for review',
        },
        {
            icon: <FaCheckCircle />,
            title: 'Acceptance Notification',
            date: 'February 28, 2026',
            description: 'Receive notification of abstract acceptance',
        },
        {
            icon: <FaFileAlt />,
            title: 'Full Paper & Payment',
            date: 'March 05, 2026',
            description: 'Submit full paper and complete registration payment',
        },
        {
            icon: <FaCalendarCheck />,
            title: 'Conference Date',
            date: 'March 18, 2026',
            description: 'Join us for the main conference event',
        },
    ];

    return (
        <section id="timeline" className="timeline-section" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        Important <span className="gradient-text">Dates</span>
                    </h2>
                    <p className="section-subtitle">
                        Mark your calendar with these key milestones for ICSDET '26
                    </p>
                </motion.div>

                <div className="timeline">
                    {events.map((event, index) => (
                        <motion.div
                            key={index}
                            className="timeline-item"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            animate={
                                isInView
                                    ? { opacity: 1, x: 0 }
                                    : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }
                            }
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <div className="timeline-content card-glass">
                                <div className="timeline-icon">{event.icon}</div>
                                <h3 className="timeline-title">{event.title}</h3>
                                <div className="timeline-date">{event.date}</div>
                                <p className="timeline-description">{event.description}</p>
                                {event.title === 'Abstract Submission' && (
                                    <a
                                        href="https://mail.google.com/mail/?view=cm&fs=1&to=icsdet2026@gmail.com&su=ICSDET%2026%20Abstract%20Submission"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary btn-abstract"
                                    >
                                        Submit Abstract
                                    </a>
                                )}
                            </div>
                            <div className="timeline-dot"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Timeline;
