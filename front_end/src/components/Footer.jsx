import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant flex flex-col md:flex-row justify-between items-center px-4 md:px-16 py-6 gap-4 mt-auto z-10">
      <div className="font-headline-md text-xl font-bold tracking-tighter text-primary flex items-center gap-2">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3YsZfjx9vNU4e_8EVPAJ5Qby2I6cUn48Cs4cokdl5hpihMYH11f42SbP9wPNl-pzR8--lwY8SbLtct9FhQbkSY5Giso5HDISHYnQ0AU5Py8K0q30T0cnQ44RCGCgnOsFx87BdjNxT8ApBBamJzWorKI9dWwHMKyN0TwpxLL5MjATphnb8m0kqHRa0S0Z1tAtvM0nUyWmneAyFflZ0o2SzedxTKt9rk59LK8IWRvDbYh7hXzXfSFOE"
          alt="ENIGMA Logo"
          className="h-6 w-6 rounded-sm opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
        />
        ENIGMA SYSTEMS
      </div>

      <div className="font-mono text-xs text-on-surface-variant">
        &copy; {new Date().getFullYear()} ENIGMA HARDWARE LABS. ALL RIGHTS RESERVED.
      </div>

      <div className="flex gap-6 font-mono text-xs text-on-surface-variant">
        <a href="#privacy" className="hover:text-primary transition-colors">
          Privacy Policy
        </a>
        <a href="#terms" className="hover:text-primary transition-colors">
          Terms of Service
        </a>
        <a href="#warranty" className="hover:text-primary transition-colors">
          Warranty Protocol
        </a>
      </div>
    </footer>
  );
};

export default Footer;
