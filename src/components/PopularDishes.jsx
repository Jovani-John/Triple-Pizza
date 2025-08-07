import React from 'react'
import Card from './Card'
import pizza1 from '../assets/pizza1.png'
import pizza2 from '../assets/pizza2.png'
import pizza3 from '../assets/pizza3.png'
import { motion } from 'framer-motion'

const PopularDishes = () => {

    const menu = [
        {
            id: 1,
            pizza: pizza1,
            name: "Margherita Classic",
            desc: "Fresh mozzarella, San Marzano tomatoes, fresh basil, extra virgin olive oil on our signature thin crust",
            rating: 4
        },
        {
            id: 2,
            pizza: pizza2,
            name: "BBQ Chicken Delight",
            desc: "Grilled chicken breast, BBQ sauce, red onions, bell peppers, and melted cheddar cheese",
            rating: 4
        },
        {
            id: 3,
            pizza: pizza3,
            name: "Pepperoni Supreme",
            desc: "Premium pepperoni, mozzarella cheese, rich tomato sauce with our special blend of Italian herbs",
            rating: 4
        },

    ]

    return (
        <div className='py-10 px-5 lg:px-0 lg:py-20 bg-gray-800' id='menu'>
            <div className='text-center max-w-7xl mx-auto'>
                <motion.h1
                    className='text-3xl lg:text-4xl font-bold text-red-500'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Popular Dishes
                </motion.h1>

                <motion.p
                    className='lg:text-xl text-sm pt-2 text-white'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    Check out our most popular and highly-rated dishes.
                </motion.p>

                <div className='grid grid-cols-1 lg:grid-cols-3 pt-11 gap-7'>
                    {
                        menu.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
                            >
                                <Card menu={item} />
                            </motion.div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default PopularDishes
