import React from 'react';
import { motion } from 'framer-motion';

const DrinkCard = ({ name, description, price, image, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: delay }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
        >
            <div className="h-48 overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-xl font-semibold text-accent">{name}</h3>
                    {price && <span className="font-medium text-cafe-brown">{price}</span>}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
            </div>
        </motion.div>
    );
};

export default DrinkCard;
