'use client'
import React from 'react'
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import {Autoplay, Navigation, Pagination} from 'swiper/modules';
// import Navigation from 'swiper/css/navigation';
// import Pagination from 'swiper/css/navigation';
const Carousel = () => {
  return (
    <Swiper 
        modules={[Autoplay,Navigation, Pagination]}
        slidesPerView={1} loop={true}
        spaceBetween={50}
        autoplay={{
            delay:2500,
            disableOnInteraction:false
        }}
        pagination={{clickable:true}}
        navigation
        className='mySwiper'

    >
            <SwiperSlide><img src="BKPLogo.jpg" alt="" className='picture1' /></SwiperSlide>
            <SwiperSlide><img src="BKP1.jpg" alt="" /></SwiperSlide>
            <SwiperSlide><img src="BKP2.jpg" alt="" /></SwiperSlide>
            <SwiperSlide><img src="BKP3.jpg" alt="" /></SwiperSlide>
    </Swiper>
  )
}

export default Carousel