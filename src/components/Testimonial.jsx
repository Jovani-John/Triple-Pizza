import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonial = () => {

  const testimonials = [
    {
      id: 1,
      name: "Eman Ahmed",
      rating: 5,
      text: "The flavors at this restaurant are absolutely incredible! Every dish I've tried has been a delightful experience.",
      jop:"Photographer"
    },
    {
      id: 2,
      name: "Omar Adnan",
      rating: 4,
      text: "Great food and excellent service. The staff was very attentive and knowledgeable about the menu.",
      jop:"Doctor"
    },
    {
      id: 3,
      name: "Hesham Ahmed",
      rating: 5,
      text: "This place is a hidden gem! The attention to detail in both the food presentation and taste is remarkable.",
      jop:"Engineer"
    },
    {
      id: 4,
      name: "Ahmed Ali",
      rating: 5,
      text: "I've been to many restaurants, but this one stands out. The ambiance, the service, and most importantly, the food are all top-notch.",
      jop:"Teacher"
    },
    {
      id: 5,
      name: "Aser Yassen",
      rating: 4,
      text: "A wonderful dining experience! The fusion of flavors in their signature dishes is truly unique and delightful.",
      jop:"Actor"
    }
  ];

  return (
    <div className='py-10 bg-or'>
      <motion.h1
        className='text-center text-3xl lg:text-4xl font-bold'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        What Our Customers Say
      </motion.h1>

      <div className='max-w-6xl mx-auto py-10 px-3'>
        <Swiper
          style={{
            "--swiper-pagination-color": "#EF4444",
            "--swiper-pagination-bullet-inactive-color": "#999999",
            "--swiper-pagination-bullet-inactive-opacity": "1",
            "--swiper-pagination-bullet-size": "10px",
            "--swiper-pagination-bullet-horizontal-gap": "6px"
          }}
          modules={[Pagination, Autoplay]}
          loop={true}
          speed={600}
          autoplay={{ delay: 5000 }}
          slidesPerView={3}
          spaceBetween={30}
          breakpoints={{
            320: { slidesPerView: 1 },
            480: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{
            el: ".swiper-pagination",
            type: "bullets",
            clickable: true,
          }}
          className="mySwiper"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={item.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className='border border-gray-400 shadow-md shadow-orange-500 rounded-lg flex flex-col p-4'
              >
                <div className='flex'>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} fill={i < item.rating ? 'true' : undefined} />
                  ))}
                </div>
                <p className='py-3'>{item.text}</p>
                <div className='flex justify-between items-center'>
                  <div>
                    <h3 className='font-semibold text-red-500 text-lg'>{item.name}</h3>
                    <p className='text-sm mt-1'>{item.jop}</p>
                  </div>
                  <Quote className='text-red-400' />
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
          <div className='swiper-pagination my-10 gap-1 relative'></div>
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonial;
