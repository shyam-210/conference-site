import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaMapMarkerAlt, FaPhone, FaAward } from 'react-icons/fa';
import './Venue.css';

const Venue = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const contacts = [
        { name: 'Dr. S. Suresh Raja', role: 'HOD/AI & DS', phone: '9894546647' },
        { name: 'Dr. P. Premkumar', role: 'HOD/CSE-IOT', phone: '9487401830' },
        { name: 'Dr. S. Venkatesan', role: 'Prof/EEE', phone: '9080355918' },
    ];

    const organizers = [
        { title: 'Chief Patron', name: 'Er. K.N.K. Karthik', role: 'President' },
        { title: 'Chief Patron', name: 'Dr. K.N.K. Ganesh', role: 'Secretary & Correspondent' },
        { title: 'Conference Chairman', name: 'Dr. A.V. Ram Prasad', role: 'Principal' },
    ];

    return (
        <section id="venue" className="venue" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        Venue & <span className="gradient-text">Contact</span>
                    </h2>
                    <p className="section-subtitle">
                        Join us at K.L.N. College of Engineering, a premier institution in Tamil Nadu
                    </p>
                </motion.div>

                {/* Venue Info */}
                <motion.div
                    className="venue-info card-glass"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="venue-header">
                        <FaMapMarkerAlt className="venue-icon" />
                        <div>
                            <h3 className="venue-name">K.L.N. College of Engineering</h3>
                            <p className="venue-accreditation">
                                <FaAward /> Autonomous Institution | Affiliated to Anna University | NBA & NAAC B++ Accredited
                            </p>
                        </div>
                    </div>
                    <div className="venue-address">
                        <p>Pottapalayam - 630 612</p>
                        <p>11 km from Madurai, Sivagangai District</p>
                        <p>Tamil Nadu, India</p>
                    </div>
                </motion.div>

                {/* Organizers */}
                <motion.div
                    className="organizers-section"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <h3 className="subsection-title">Organizers</h3>
                    <div className="organizers-grid">
                        {organizers.map((org, index) => (
                            <div key={index} className="organizer-card card-glass">
                                <div className="organizer-title">{org.title}</div>
                                <div className="organizer-name">{org.name}</div>
                                <div className="organizer-role">{org.role}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Contacts */}
                <motion.div
                    className="contacts-section"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <h3 className="subsection-title">Contact Convenors</h3>
                    <div className="contacts-grid">
                        {contacts.map((contact, index) => (
                            <div key={index} className="contact-card card-glass">
                                <div className="contact-name">{contact.name}</div>
                                <div className="contact-role">{contact.role}</div>
                                <a href={`tel:+91${contact.phone}`} className="contact-phone">
                                    <FaPhone /> +91 {contact.phone}
                                </a>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Venue;
