import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-6">
            <SectionHeader title="Get in Touch" subtitle="We'd love to hear from you." center />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="bg-primary/20 p-8 rounded-2xl space-y-8">
                        <div className="flex items-start gap-4">
                            <MapPin className="text-accent w-6 h-6 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Visit Us</h3>
                                <p className="text-gray-600">123 Coffee Lane<br />Brewtown, CA 90210</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Phone className="text-accent w-6 h-6 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Call Us</h3>
                                <p className="text-gray-600">(555) 123-4567</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Mail className="text-accent w-6 h-6 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                                <p className="text-gray-600">hello@magscafe.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Clock className="text-accent w-6 h-6 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Opening Hours</h3>
                                <p className="text-gray-600">Mon - Fri: 7am - 8pm</p>
                                <p className="text-gray-600">Sat - Sun: 8am - 9pm</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 h-64 rounded-2xl overflow-hidden">
                        {/* Google Maps Embed */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d432.64444026977355!2d38.761107464328596!3d9.030633080295349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85a553dcdc83%3A0xa63e6aed1c5fcb45!2sMags%20Caf%C3%A9!5e0!3m2!1sen!2set!4v1765966405278!5m2!1sen!2set"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowfullscreen=""
                            loading="lazy"
                            referrerpolicy="no-referrer-when-downgrade"
                            title="Mags Cafe Location Map"
                        ></iframe>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
                >
                    <h3 className="font-display text-2xl font-bold mb-6">Send us a message</h3>
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                            <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors" placeholder="Your Name" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors" placeholder="your@email.com" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                            <textarea id="message" rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors" placeholder="How can we help you?"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-accent text-white font-medium py-3 rounded-lg hover:bg-black/80 transition-colors">
                            Send Message
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
