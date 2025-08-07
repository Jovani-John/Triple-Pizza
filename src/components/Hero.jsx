import React from 'react'
import { motion } from 'framer-motion'
import pizza from "../assets/pizza1.png"
import playStore from "../assets/playstore.png"
import appStore from "../assets/appstore.png"
import star from "../assets/star.png"
import starOutline from "../assets/star-outline.png"
import time from "../assets/time.png"
import cabbage from "../assets/cabbage.png"
import tomatocut from "../assets/tomatocut.png"
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className='bg-orange-50 h-[600px]'>
      <Navbar />
      <div className='flex lg:flex-row flex-col items-center justify-center p-5 lg:max-w-7xl mx-auto relative'>

        {/* Text Section */}
        <motion.div
          className='lg:w-1/2 lg:space-y-6 lg:px-10 relative z-20'
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className='flex gap-0 lg:gap-2'
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src={playStore} alt="playstore" className='w-28 h-10' />
            <img src={appStore} alt="appstore" className='w-28 h-10' />
          </motion.div>

          <motion.h1
            className='font-bold text-4xl lg:text-6xl tracking-normal mt-4 lg:mt-0'
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className='text-red-500'>Delicious</span> Meals Delivered to Your Doorsteps.
          </motion.h1>

          <motion.p
            className='text-sm text-gray-600 my-3'
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Discover a world of culinary delights with our food delivery service.
            Enjoy fast, reliable delivery and a wide selection of mouthwatering dishes.
          </motion.p>

          <motion.div
            className='flex gap-3'
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Link to={"/Menu"}>
            <button className='bg-red-500 px-3 py-2 z-20 rounded-lg text-white hover:bg-red-600 hover:scale-110 transition-all'>Order Now</button>
            </Link>
            <Link to={"/Contact-us"}>
            <button className='bg-white px-3 py-2 rounded-lg border z-20 border-red-500 text-red-500 hover:bg-white hover:scale-110 transition-all'>Contact Now</button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Image Section */}
        <motion.div
          className='lg:w-1/2 w-[260px] relative'
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <img src={pizza} alt="food" className='mx-auto spin' />

          {/* Time badge */}
          <motion.div
            className='bg-red-50 gap-1 text-lg flex border-red-200 border items-center absolute bottom-16 lg:right-14 px-4 py-2 rounded-full'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <img src={time} alt='time' className='lg:w-12 lg:h-12 w-6' />
            <p className='leading-4 text-sm font-semibold'>Super Fast<br /> Delivery</p>
          </motion.div>

          {/* Tomato */}
          <motion.img
            src={tomatocut}
            alt="tomato"
            className="absolute hidden lg:block lg:bottom-20 lg:left-4 lg:w-32 w-20"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.3 }}
          />

          {/* Rating badge */}
          <motion.div
            className='bg-red-50 leading-none flex flex-col gap-1 text-lg px-4 py-2 border-red-200 border absolute top-10 right-36 rounded-full items-center'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.4 }}
          >
            <p className='leading-4 text-sm font-semibold'>Good Rating</p>
            <div className='flex'>
              <img src={star} width={15} height={15} alt='star' />
              <img src={star} width={15} height={15} alt='star' />
              <img src={star} width={15} height={15} alt='star' />
              <img src={star} width={15} height={15} alt='star' />
              <img src={starOutline} width={15} height={15} alt='star' />
            </div>
          </motion.div>

          {/* Restaurants badge */}
          <motion.div
            className='flex flex-col bg-red-50 border-red-200 border px-6 py-2 absolute top-32 left-44 lg:top-16 lg:left-24 rounded-full items-center'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.6 }}
          >
            <h1 className='text-red-500 lg:text-2xl text-xl font-bold'>3+ </h1>
            <p className='text-sm font-semibold'>Restaurants </p>
          </motion.div>
        </motion.div>

        {/* Cabbage image */}
        <motion.img
          src={cabbage}
          alt="cabbage"
          className="cabbage-float absolute top-[350px] right-5 z-10 lg:w-44 w-20"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.8 }}
        />
      </div>
    </div>
  )
}

export default Hero
