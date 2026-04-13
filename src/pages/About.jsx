import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-pageBg min-h-screen text-primary pt-32 pb-24 px-8 md:px-16 overflow-hidden">
      <div className="max-w-[1000px] mx-auto text-center flex flex-col gap-12 mt-12">
        <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-[10px] uppercase tracking-[0.4em] text-secondary font-medium italic"
        >
          Our Heritage
        </motion.p>
        
        <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-4xl md:text-6xl font-serif italic tracking-wide leading-tight text-primary"
        >
            The Architect of Invisible Elegance
        </motion.h1>

        <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-[1px] w-32 bg-accent mx-auto"
        />

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="flex flex-col gap-8 text-sm md:text-base font-light text-secondary leading-relaxed max-w-[800px] mx-auto text-center"
        >
            <p>
                Established in 2025, GLADIUS stands at the intersection of modern sophistication and timeless olfactory artistry. We believe that true luxury is not about being seen; it's about being profoundly remembered. Our perfumes operate strictly beyond borders, crafted from the most elusive and sublime ingredients found on Earth.
            </p>
            <p>
                Every glass flacon we sculpt is an homage to minimalism. We strip away the unnecessary noise of the outside world, inviting you to discover your purest self through our enigmatic extracts. From blooming Mediterranean coasts to the deepest Oriental woods, each spray is a doorway.
            </p>
            
            <div className="mt-12 flex justify-center gap-8 text-[11px] uppercase tracking-[0.3em] font-medium text-primary">
                <Link to="/catalog/all" className="border border-primary px-8 py-4 hover:bg-primary hover:text-pageBg transition-colors">Discover the Code</Link>
                <Link to="/register" className="border border-accent text-accent px-8 py-4 hover:bg-accent hover:text-white transition-colors">Join the Circle</Link>
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
