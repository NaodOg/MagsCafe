import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';

const Menu = () => {
    const [activeTab, setActiveTab] = useState('All');

    const menuItems = [
        { category: 'Lattes', name: 'Classic Latte', price: '$4.50', desc: 'Espresso with steamed milk.', image: 'https://images.unsplash.com/photo-1572286258217-155d8eb3d70a?q=80&w=600&auto=format&fit=crop' },
        { category: 'Lattes', name: 'Vanilla Latte', price: '$5.00', desc: 'Scented with Madagascar vanilla.', image: 'https://images.unsplash.com/photo-1570968992193-6e58269659b8?q=80&w=600&auto=format&fit=crop' },
        { category: 'Lattes', name: 'Caramel Latte', price: '$5.25', desc: 'Topped with rich caramel drizzle.', image: 'https://images.unsplash.com/photo-1599398054066-846f28917f38?q=80&w=600&auto=format&fit=crop' },
        { category: 'Lattes', name: 'Iced Latte', price: '$4.75', desc: 'Chilled espresso over ice.', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5c7dd8b?q=80&w=600&auto=format&fit=crop' },

        { category: 'Mojitos', name: 'Classic Mojito', price: '$6.00', desc: 'Lime, mint, soda water.', image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32d?q=80&w=600&auto=format&fit=crop' },
        { category: 'Mojitos', name: 'Strawberry Mojito', price: '$6.50', desc: 'Fresh muddled strawberries.', image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?q=80&w=600&auto=format&fit=crop' },
        { category: 'Mojitos', name: 'Passion Fruit Mojito', price: '$6.75', desc: 'Exotic passion fruit pulp.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop' },

        { category: 'Smoothies', name: 'Mango Smoothie', price: '$5.50', desc: 'Tropical mango delight.', image: 'https://images.unsplash.com/photo-1623595119785-98505638c3c4?q=80&w=600&auto=format&fit=crop' },
        { category: 'Smoothies', name: 'Berry Smoothie', price: '$5.75', desc: 'Mixed berries power blend.', image: 'https://images.unsplash.com/photo-1625473480065-22b0c3458bf2?q=80&w=600&auto=format&fit=crop' },

        { category: 'Juices', name: 'Orange Juice', price: '$4.00', desc: '100% freshly squeezed.', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=600&auto=format&fit=crop' },
        { category: 'Juices', name: 'Detox Green', price: '$5.00', desc: 'Cucumber, apple, celery.', image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?q=80&w=600&auto=format&fit=crop' },
    ];

    const categories = ['All', 'Lattes', 'Mojitos', 'Smoothies', 'Juices'];

    const filteredItems = activeTab === 'All'
        ? menuItems
        : menuItems.filter(item => item.category === activeTab);

    return (
        <div className="pt-24 pb-20 container mx-auto px-6">
            <SectionHeader title="Our Menu" subtitle="Handcrafted drinks for every mood." center />

            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveTab(cat)}
                        className={`px-6 py-2 rounded-full font-medium transition-all ${activeTab === cat
                                ? 'bg-accent text-white shadow-md'
                                : 'bg-white text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Menu Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                <AnimatePresence>
                    {filteredItems.map((item) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={item.name}
                            className="flex bg-white rounded-xl overflow-hidden p-4 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="ml-6 flex flex-col justify-center w-full">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-display font-semibold text-lg">{item.name}</h3>
                                    <span className="font-medium text-cafe-brown">{item.price}</span>
                                </div>
                                <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default Menu;
