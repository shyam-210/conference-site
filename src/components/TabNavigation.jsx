import { motion } from 'framer-motion';
import './TabNavigation.css';

const TabNavigation = ({ activeTab, onTabChange, tabs }) => {
    return (
        <div className="tab-navigation">
            <div className="container">
                <div className="tab-nav-wrapper">
                    <div className="tab-list">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => onTabChange(tab.id)}
                            >
                                {tab.label}
                                {activeTab === tab.id && (
                                    <motion.div
                                        className="tab-indicator"
                                        layoutId="tab-indicator"
                                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=icsdet2026@gmail.com&su=ICSDET%2026%20Registration"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary tab-register-btn"
                    >
                        Register Now
                    </a>
                </div>
            </div>
        </div>
    );
};

export default TabNavigation;
