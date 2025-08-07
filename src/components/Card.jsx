import React from 'react';
import { motion } from 'framer-motion'; // استيراد motion من framer-motion
import { Link } from 'react-router-dom';

const Card = ({ menu }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className='rounded-lg border-red-500 flex flex-col items-center space-y-4 py-4 px-6 bg-orange-50 shadow-orange-500 shadow-md'
    >
      <img src={menu.pizza} alt="food" className='w-48' />
      <h2 className='text-2xl font-semibold'>{menu.name}</h2>
      <p>{menu.desc}</p>
      <Link to={"/Menu"}>
        <button className='px-3 py-2 bg-red-500 text-white rounded-lg w-full'>Order Now</button>
      </Link>
    </motion.div>
  );
};

export default Card;
