import React from 'react';
import SectionHeader from '../components/SectionHeader';
import DrinkCard from '../components/DrinkCard';

const Specials = () => {
    const specials = [
        {
            name: 'Pumpkin Spice Latte',
            description: 'Seasonal favorite with real pumpkin puree and warming spices.',
            price: '$5.50',
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop',
            badge: 'SEASONAL'
        },
        {
            name: 'Rosemary Grapefruit Mocktail',
            description: 'A sophisticated blend of fresh grapefruit juice and rosemary syrup.',
            price: '$6.00',
            image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=800&auto=format&fit=crop',
            badge: 'NEW'
        },
        {
            name: 'Affogato',
            description: 'Vanilla bean gelato drowned in a double shot of hot espresso.',
            price: '$5.00',
            image: 'https://images.unsplash.com/photo-1598346762291-aee88549193f?q=80&w=800&auto=format&fit=crop',
            badge: 'POPULAR'
        }
    ];

    return (
        <div className="pt-24 pb-20 container mx-auto px-6">
            <SectionHeader title="Specials & Seasonal" subtitle="Try something unique today." center />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                {specials.map((item, index) => (
                    <div key={index} className="relative group">
                        <div className="absolute top-4 right-4 z-10 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            {item.badge}
                        </div>
                        <DrinkCard {...item} delay={index * 0.1} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Specials;
