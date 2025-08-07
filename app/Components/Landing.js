import React from 'react'
import Carousel from './Carousel'
import { BiDonateHeart } from "react-icons/bi";

const Landing = () => {
  return (
    <div className='myLanding bg-[#402A1D]'>
      <div className='landingPage flex justify-between items-center py-10 px-10 gap-8 text-white'>
        <div id="moto" className='flex-1 flex items-center justify-center'>
          <h1 className='text-[2rem] transform -translate-y-[9%] font-semibold text-center tracking-tight'>
            Lighting the Path to Change with Basti Ki Pathshala Foundation
          </h1>
        </div>
        <div id='carousel' className='flex-1 flex gap-5 flex-col items-center justify-center'>
          <Carousel />
          <button className='donatebutton flex justify-center items-center gap-2 text-[1.2rem] font-medium px-4 py-2 border-none tracking-tight rounded-[0.5vw] text-white bg-[#fcb101] active:scale-90 ease-in duration-[0.3s]'>
            <BiDonateHeart/> Donate Now
          </button>
        </div>
        <div id="mission" className='flex-1 justify-center items-center text-center'>
          <h1 className='text-[2rem] font-semibold '>Our Mission</h1>
          <p className='text-xl tracking-tight '>
            Join us in our mission to break the barriers of education in underserved communities. With your support, we can provide quality education to children living in slum areas, empowering them with the knowledge and skills they need to build a brighter future. Together, let's make a difference. Take action today and be a part of the change!
          </p>
        </div>
      </div>
    </div>
  )
}

export default Landing