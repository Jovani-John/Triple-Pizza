import React from 'react';
import swiggy from "../assets/swiggy.png";
import zomato from "../assets/zomato.png";
import magicpin from "../assets/magicpin.png";
import chowman from "../assets/Chowman-Logo.png";
import { motion } from 'framer-motion';

const Partners = () => {
  const partnerLogos = [swiggy, zomato, magicpin, chowman];

  return (
    <div className='py-10 bg-white'>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className='text-center'
      >
        <h1 className='text-3xl lg:text-4xl font-bold mb-4 text-red-500'>Our Partners</h1>
        <p className='text-sm lg:text-xl'>“We collaborate with trusted partners to deliver exceptional value and quality to our customers.”</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        style={{
          maskImage: 'linear-gradient(to right, hsl(0 0% 0% / 0), hsl(0 0% 0% / 1) 10%, hsl(0 0% 0% / 1) 90%, hsl(0 0% 0% / 0))',
          WebkitMaskImage: 'linear-gradient(to right, hsl(0 0% 0% / 0), hsl(0 0% 0% / 1) 10%, hsl(0 0% 0% / 1) 90%, hsl(0 0% 0% / 0))',
        }}
        className='lg:max-w-6xl mx-auto mt-10 py-2 flex gap-4 flex-nowrap overflow-hidden'
      >
        {[1, 2].map((rowIndex) => (
          <div key={rowIndex} className='flex gap-4 loop-scroll'>
            {partnerLogos.map((logo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.2 }}
                viewport={{ once: true }}
                className='shadow-orange-200 shadow-md p-4 w-80 bg-white'
              >
                <img src={logo} alt={`partner-${i}`} />
              </motion.div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Partners;
