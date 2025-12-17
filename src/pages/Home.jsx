import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Leaf, Coffee, Smile, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import DrinkCard from '../components/DrinkCard';
import SectionHeader from '../components/SectionHeader';
import FeatureSteps from '../components/FeatureSteps';
import CarouselCard from '../components/CarouselCard';

const Home = () => {
    const featuredDrinks = [
        {
            name: 'Classic Latte',
            description: 'Rich espresso with steamed milk and a light layer of foam. The perfect pick-me-up.',
            price: '$4.50',
            image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop'
        },
        {
            name: 'Mint Mojito',
            description: 'Refreshing blend of lime, fresh mint, and sparkling water. Non-alcoholic zest.',
            price: '$5.00',
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop'
        },
        {
            name: 'Berry Blast Smoothie',
            description: 'A creamy mix of strawberries, blueberries, and raspberries. Packed with antioxidants.',
            price: '$5.50',
            image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=800&auto=format&fit=crop'
        },
        {
            name: 'Sunrise Juice',
            description: 'Freshly squeezed orange and carrot juice with a hint of ginger.',
            price: '$4.00',
            image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800&auto=format&fit=crop'
        }
    ];

    return (
        <div className="pt-32 md:pt-20"> {/* Increased padding top for fixed navbar on mobile */}

            {/* Hero Section */}
            <section className="min-h-[85vh] flex items-center bg-primary/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-100/20 rounded-l-[100px] -z-10 hidden md:block" />

                <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="pl-0 md:pl-8"
                    >
                        <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
                            Sip, Relax & <br />
                            <span className="text-cafe-brown">Enjoy</span>
                        </h1>
                        <p className="text-gray-600 text-lg md:text-xl mb-8 leading-relaxed max-w-lg">
                            Fresh lattes, colorful mojitos, smoothies, and juices made with love. Your cozy corner awaits at Mags Cafe.
                        </p>
                        <div className="flex gap-4">
                            <Link to="/menu" className="bg-accent text-white px-8 py-3 rounded-full font-medium hover:bg-black/80 transition-all flex items-center gap-2">
                                View Menu <ChevronRight size={18} />
                            </Link>
                            <Link to="/contact" className="bg-white text-accent px-8 py-3 rounded-full font-medium border border-gray-200 hover:border-gray-400 transition-all">
                                Visit Us
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-white rounded-full blur-3xl opacity-60 -z-10" />
                        <img
                            src="/heroimg.png"
                            alt="Delicious Coffee"
                            className="rounded-3xl shadow-xl w-full max-w-md mx-auto object-cover aspect-[4/5] md:aspect-square"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Customer Favorites Showcase */}
            <motion.section
                className="py-24 bg-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
            >
                <div className="container mx-auto px-6">
                    <FeatureSteps
                        features={[
                            {
                                step: 'Step 1',
                                title: 'Classic Latte',
                                content: 'Rich espresso with steamed milk and a light layer of foam. The perfect pick-me-up.',
                                image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop'
                            },
                            {
                                step: 'Step 2',
                                title: 'Mint Mojito',
                                content: 'Refreshing blend of lime, fresh mint, and sparkling water. Non-alcoholic zest.',
                                image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop'
                            },
                            {
                                step: 'Step 3',
                                title: 'Berry Blast Smoothie',
                                content: 'A creamy mix of strawberries, blueberries, and raspberries. Packed with antioxidants.',
                                image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=800&auto=format&fit=crop'
                            }
                        ]}
                        title="Customer Favorites"
                        autoPlayInterval={5000}
                        imageHeight="h-[400px]"
                    />
                </div>
            </motion.section>

            {/* Why Mags Cafe */}
            <section className="py-24 bg-primary/20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-3xl md:text-4xl font-bold text-accent mb-4">Why Mags Cafe</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Discover what makes our cafe special through our core values and commitment to quality.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.2, ease: "easeInOut" } }}
                            whileTap={{ scale: 0.98 }}
                            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 max-w-xs mx-auto w-full"
                        >
                            <div className="h-96 overflow-hidden relative">
                                <motion.img
                                    src="/ingredient.jpg"
                                    alt="Fresh Ingredients"
                                    className="w-full h-full object-cover"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-accent/70 to-transparent flex flex-col justify-end p-6">
                                    <h3 className="font-display text-xl font-semibold mb-3 text-white text-left">Fresh Ingredients</h3>
                                    <p className="text-white text-left">We source locally and create real flavors without artificial syrups.</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.2, ease: "easeInOut" } }}
                            whileTap={{ scale: 0.98 }}
                            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 max-w-xs mx-auto w-full"
                        >
                            <div className="h-96 overflow-hidden relative">
                                <motion.img
                                    src="/mojito.jpg"
                                    alt="Crafted Drinks"
                                    className="w-full h-full object-cover"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-accent/70 to-transparent flex flex-col justify-end p-6">
                                    <h3 className="font-display text-xl font-semibold mb-3 text-white text-left">Crafted Drinks</h3>
                                    <p className="text-white text-left">Every cup is prepared with precision and passion by our expert baristas.</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.2, ease: "easeInOut" } }}
                            whileTap={{ scale: 0.98 }}
                            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 max-w-xs mx-auto w-full"
                        >
                            <div className="h-96 overflow-hidden relative">
                                <motion.img
                                    src="/cozy.jpeg"
                                    alt="Cozy Atmosphere"
                                    className="w-full h-full object-cover"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-accent/70 to-transparent flex flex-col justify-end p-6">
                                    <h3 className="font-display text-xl font-semibold mb-3 text-white text-left">Cozy Atmosphere</h3>
                                    <p className="text-white text-left">A warm, welcoming space designed for you to relax and unwind.</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="py-24 bg-accent text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="font-display text-4xl font-bold mb-6">Your perfect drink is waiting.</h2>
                    <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">Come visit us today or check out our full menu online.</p>
                    <Link to="/menu" className="bg-white text-accent px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors inline-block">
                        Explore Menu
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
