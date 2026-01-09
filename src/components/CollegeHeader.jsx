import { motion } from 'framer-motion';
import './CollegeHeader.css';

const CollegeHeader = () => {
    return (
        <motion.div
            className="college-header"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="container college-header-container">
                <div className="college-logo-left">
                    <img src="/KLN-removebg-preview.png" alt="K.L.N. College Logo" />
                </div>

                <div className="college-info">
                    <h1 className="college-name">K.L.N. College of Engineering</h1>
                    <p className="college-subtitle">
                        An Autonomous Institution | Affiliated to Anna University, Chennai
                    </p>
                    <p className="college-accreditation">
                        Accredited by NBA and NAAC B++
                    </p>
                    <div className="college-address">
                        <p>Pottapalayam - 630 612</p>
                        <p>11 km from Madurai, Sivagangai District</p>
                        <p>Tamil Nadu, India</p>
                    </div>
                </div>

                <div className="college-logo-right">
                    <img src="/KLN_Krishnan-removebg-preview.png" alt="Founder" />
                </div>
            </div>
        </motion.div>
    );
};

export default CollegeHeader;
