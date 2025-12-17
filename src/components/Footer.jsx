import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-cafe-light text-accent py-12">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand & Social */}
                    <div>
                        <img src="/MagsLOGO.png" alt="Mags Cafe" className="h-24 mb-6" />
                        <p className="text-accent mb-6 max-w-xs">
                            Brewing moments of joy, one cup at a time. Join us for the freshest ingredients and warmest vibes.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-primary transition-colors"><Instagram className="text-accent" /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Facebook className="text-accent" /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Twitter className="text-accent" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-display text-lg font-semibold mb-4 text-accent">Quick Links</h4>
                        <ul className="space-y-2 text-accent">
                            <li><a href="/menu" className="hover:text-cafe-brown transition-colors">Menu</a></li>
                            <li><a href="/about" className="hover:text-cafe-brown transition-colors">About Us</a></li>
                            <li><a href="/gallery" className="hover:text-cafe-brown transition-colors">Gallery</a></li>
                            <li><a href="/contact" className="hover:text-cafe-brown transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-display text-lg font-semibold mb-4 text-accent">Visit Us</h4>
                        <div className="space-y-3 text-accent">
                            <p className="flex items-center gap-3">
                                <MapPin className="text-accent" size={18} />
                                123 Coffee Lane, Brewtown, CA 90210
                            </p>
                            <p className="flex items-center gap-3">
                                <Phone className="text-accent" size={18} />
                                (555) 123-4567
                            </p>
                            <p className="flex items-center gap-3">
                                <Mail className="text-accent" size={18} />
                                hello@magscafe.com
                            </p>
                        </div>
                        <div className="mt-6 pt-6 border-t border-cafe-brown text-sm text-accent">
                            <p>Mon - Fri: 7am - 8pm</p>
                            <p>Sat - Sun: 8am - 9pm</p>
                        </div>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-cafe-brown text-center text-sm text-accent">
                    © {new Date().getFullYear()} Mags Cafe. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
