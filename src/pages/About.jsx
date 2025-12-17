import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { Heart, Star, Users } from 'lucide-react';

const About = () => {
    return (
        <div className="pt-24 pb-20">
            {/* Our Story */}
            <section className="container mx-auto px-6 mb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="rounded-3xl overflow-hidden h-[500px]">
                            <img
                                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop"
                                alt="Cafe Interior"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">A Place to Unwind</h1>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            Mags Cafe started with a simple idea: to create a space where the neighborhood could come together over great drinks and good conversation.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            Whether you're here for your morning latte, a refreshing afternoon mojito, or just a quiet corner to read, we strive to make every visit special.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            We believe in quality ingredients, sustainable practices, and the power of a friendly smile. Welcome to our family.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Our Values */}
            <section className="bg-secondary py-20">
                <div className="container mx-auto px-6">
                    <SectionHeader title="Our Core Values" subtitle="What makes Mags Cafe special." center />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        {[
                            { icon: <Star className="w-10 h-10 text-yellow-500" />, title: 'Quality', desc: 'We never compromise on the quality of our beans, fruits, and milk.' },
                            { icon: <Heart className="w-10 h-10 text-red-500" />, title: 'Comfort', desc: 'Our space is designed to be your second home away from home.' },
                            { icon: <Users className="w-10 h-10 text-blue-500" />, title: 'Community', desc: 'We support local artists, suppliers, and our wonderful neighbors.' },
                        ].map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center p-8 bg-primary/20 rounded-2xl"
                            >
                                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                                    {value.icon}
                                </div>
                                <h3 className="font-display text-2xl font-semibold mb-4">{value.title}</h3>
                                <p className="text-gray-600">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
