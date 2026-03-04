import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white rounded-2xl border border-slate-100 p-6 ${hover ? 'card-hover' : ''} ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Card;
