import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import './Registration.css';

const Registration = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const pricingTiers = [
        { category: 'Foreign Nationals', price: 'USD 100', highlight: false },
        { category: 'Industry Professionals', price: '₹1500', highlight: false },
        { category: 'Faculty Members', price: '₹750', highlight: false },
        { category: 'Research Scholars & Students', price: '₹500', highlight: false },
    ];

    const inclusions = [
        'Conference Kit',
        'Refreshments',
        'Working Lunch',
        'E-Certificate',
        'ISBN Publication',
    ];

    const guidelines = [
        'Paper format: 4-6 pages in .doc or .docx',
        'Submit to: icsdet2026@gmail.com',
        'Accepted papers published with ISBN',
        'Selected papers for SSRG-IJCSE journal',
        'Potential Scopus/Web of Science indexing',
    ];

    return (
        <section id="registration" className="registration" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        Registration & <span className="gradient-text">Submission of Paper</span>
                    </h2>
                    <p className="section-subtitle">
                        Choose your registration category and join us at ICSDET '26
                    </p>
                </motion.div>

                {/* Pricing Cards */}
                <div className="pricing-grid">
                    {pricingTiers.map((tier, index) => (
                        <motion.div
                            key={index}
                            className={`pricing-card card-glass ${tier.highlight ? 'pricing-highlight' : ''}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            {tier.highlight && <div className="popular-badge">Popular</div>}
                            <h3 className="pricing-category">{tier.category}</h3>
                            <div className="pricing-price">{tier.price}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Two Column Layout */}
                <div className="registration-details">
                    {/* Inclusions */}
                    <motion.div
                        className="inclusions-card card-glass"
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <h3 className="card-title">What's Included</h3>
                        <ul className="inclusions-list">
                            {inclusions.map((item, index) => (
                                <li key={index}>
                                    <FaCheckCircle className="check-icon" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="additional-info">
                            <p>
                                <strong>Additional Costs:</strong>
                            </p>
                            <p>₹200 for extra attendees</p>
                            <p>₹100 for additional author e-certificates</p>
                        </div>
                    </motion.div>

                    {/* Submission Guidelines */}
                    <motion.div
                        className="guidelines-card card-glass"
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <h3 className="card-title">Submission Guidelines</h3>
                        <ul className="guidelines-list">
                            {guidelines.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* CTA */}
                <motion.div
                    className="registration-cta"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=icsdet2026@gmail.com&su=ICSDET%2026%20Paper%20Submission"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-lg"
                    >
                        <FaEnvelope /> Submit Your Paper
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Registration;
