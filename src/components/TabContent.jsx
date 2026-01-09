import { motion, AnimatePresence } from 'framer-motion';
import './TabContent.css';

const TabContent = ({ children }) => {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                className="tab-content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
};

export default TabContent;
