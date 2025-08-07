import React from 'react';
import chef from "../assets/chef.png";
import playstore from "../assets/playstore.png";
import appstore from "../assets/appstore.png";
import chefcook from '../assets/Chefcook.json';
import Lottie from 'lottie-react';
import { motion } from 'framer-motion';

const KeyFeatures = () => {
  return (
    <div className='bg-orange-50 py-20' id='about'>
      <div className='flex flex-col lg:flex-row mx-auto max-w-7xl'>

        {/* Lottie Animation */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className='lg:w-1/2 flex items-center justify-center'
        >
          <Lottie animationData={chefcook} className='w-[500px]' />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className='lg:w-1/2 px-6 lg:px-0 flex flex-col space-y-3 lg:space-y-7 justify-center'
        >
          <h2 className='text-red-600 font-semibold text-lg lg:text-xl'>KEY FEATURES</h2>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className='text-4xl lg:text-6xl font-bold'
          >
            Enjoy a Seamless <span className='text-red-500'>Ordering</span> Experience
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            From fast delivery to a wide selection of cuisines, our food ordering service has everything you need to satisfy your cravings.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className='flex gap-0 lg:gap-3 pt-4'
          >
            <img src={playstore} alt="playstore" className='w-30 h-10' />
            <img src={appstore} alt="appstore" className='w-30 h-10' />
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
};

export default KeyFeatures;
