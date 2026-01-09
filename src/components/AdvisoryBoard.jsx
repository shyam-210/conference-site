import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaUserTie } from 'react-icons/fa';
import './AdvisoryBoard.css';

const AdvisoryBoard = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    // Department-wise advisory board members
    const advisoryByDepartment = {
        'Mechanical Engineering(International & National)': [
            {
                name: 'Dr. Mathias A. Leon',
                title: 'Consultant (Renewable Energy)',
                affiliation: 'EnerTech Engineering, Guelph, Ontario N1H 7K1, Canada'
            },
            {
                name: 'Dr. Madan Shankar Kalidoss',
                title: 'Senior Research Fellow',
                affiliation: 'Centre for Sustainable Operations and Resilient Supply Chains, Adelaide University, Australia'
            },
            {
                name: 'Dr. Manpreet Kaur',
                title: 'Associate Professor',
                affiliation: 'Department of Mechanical Engineering, Baba Banda Singh Bahadur Engineering College, Fatehgarh Sahib-140407, Punjab, India'
            },
            {
                name: 'Dr. K. Srithar',
                title: 'Professor and Head',
                affiliation: 'Department of Mechanical Engineering, Thiagarajar College of Engineering, Madurai, Tamil Nadu, India'
            }
        ],
        'Electrical and Electronics Engineering(International & National)': [
            {
                name: 'Dr. G.Y. Raja Vikhram',
                title: 'Associate Professor',
                affiliation: 'Department of Electronics and Instrumentation Engineering, SRM Institute of Science and Technology, Kattankulathur-603203, Tamil Nadu'
            },
            {
                name: 'Dr. S. Kuruseelan',
                title: 'Associate Professor',
                affiliation: 'School of Electrical Engineering (SELECT), Vellore Institute of Technology, Chennai-600127'
            },
            {
                name: 'Dr. Saritha',
                title: 'Power Electronics Team Manager',
                affiliation: 'Schneider Electric, San Jose, California, USA'
            }
        ],
        'Electronics and Communication Engineering(International & National)': [
            {
                name: 'Dr. Arun Kumar Sivaraman',
                title: 'Research Scientist',
                affiliation: 'School of Computer Science and Technology, Algoma University, Brampton - ON L6V 1A3, Ontario, Canada'
            },
            {
                name: 'Prof. Lipo Wang',
                title: 'Professor',
                affiliation: 'Electrical and Electronic Engineering, Nanyang Technological University, Singapore 639798'
            },
            {
                name: 'Dr. P. Nirmal Kumar',
                title: 'Professor',
                affiliation: 'Department of Electronics and Communication Engineering, College of Engineering Guindy (CEG), Anna University, Chennai, Tamil Nadu'
            },
            {
                name: 'Dr. D. Vaithiyanathan',
                title: 'Associate Professor',
                affiliation: 'Department of Electronics and Communication Engineering, National Institute of Technology - Delhi, Delhi, 110040'
            }
        ],
        'Computer Science and Allied Departments(International & National)': [
            {
                name: 'Dr. R. Ramalakshmi',
                title: 'Professor',
                affiliation: 'Computer Science and Engineering, Kalasalingam Academy of Research and Education'
            },
            {
                name: 'Dr. Arun Raj Kumar P.',
                title: 'Associate Professor',
                affiliation: 'Department of Computer Science and Engineering, National Institute of Technology (NIT) Calicut, Kerala, India'
            },
            {
                name: 'Dr. Subbulakshmi T',
                title: 'Professor',
                affiliation: 'School of Computer Science and Engineering, VIT Chennai'
            },
            {
                name: 'Dr. Ajmery Sultana',
                title: 'Assistant Professor',
                affiliation: 'School of Computer Science and Technology, Algoma University, Brampton Campus'
            },
            {
                name: 'Prof. Xiaozhi Gao',
                title: 'Professor',
                affiliation: 'School of Computing, University of Eastern Finland'
            },
            {
                name: 'Prof. Sanghyuk Lee',
                title: 'Professor',
                affiliation: 'Department of Computer Science, New Uzbekistan University'
            },
            {
                name: 'Dr. Mohamed Uvaze Ahamed',
                title: 'Assistant Professor',
                affiliation: 'Department of Computer Science, New Uzbekistan University'
            },
            {
                name: 'Prof. Lorna Uden',
                title: 'Professor',
                affiliation: 'School of Computing, Staffordshire University, United Kingdom'
            },
            {
                name: 'Dr. Waseem Anwar',
                title: 'Assistant Professor - Cyber Security',
                affiliation: 'Department of Computer Science, German University of Technology in Oman (GUtech)'
            },
            {
                name: 'Dr. Prince Williams',
                title: 'Assistant Professor',
                affiliation: 'Department of Information Technology, University of Technology and Applied Sciences (UTAS), Sohar, Oman'
            },
            {
                name: 'Prof. Ruben Gonzalez Crespo',
                title: 'Professor',
                affiliation: 'Computer and Information Sciences, Universidad Internacional de la Rioja (UNIR), Spain'
            },
            {
                name: 'Dr. P. Thanapal',
                title: 'Professor and Head',
                affiliation: 'Systems and Software Engineering, VIT, Vellore'
            },
            {
                name: 'Dr. T. Sethukkarasi',
                title: 'Professor and Head',
                affiliation: 'Computer Science and Engineering, RMK Engineering College, Chennai'
            }
        ]
    };

    return (
        <section id="advisory" className="advisory-board" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        Advisory <span className="gradient-text">Board</span>
                    </h2>
                    <p className="section-subtitle">
                        Distinguished experts guiding ICSDET '26 towards excellence in research and innovation
                    </p>
                </motion.div>

                {Object.entries(advisoryByDepartment).map(([department, members], deptIndex) => (
                    <div key={department} className="department-section">
                        <motion.h3
                            className="department-title"
                            initial={{ opacity: 0, x: -30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                            transition={{ duration: 0.5, delay: deptIndex * 0.1 }}
                        >
                            {department}
                        </motion.h3>

                        <div className="advisory-grid">
                            {members.map((member, index) => (
                                <motion.div
                                    key={index}
                                    className="advisory-card card-glass"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                    transition={{ duration: 0.5, delay: (deptIndex * 0.1) + (index * 0.05) }}
                                >
                                    <div className="advisory-icon">
                                        <FaUserTie />
                                    </div>
                                    <h4 className="advisory-name">{member.name}</h4>
                                    <p className="advisory-title">{member.title}</p>
                                    <p className="advisory-affiliation">{member.affiliation}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AdvisoryBoard;
