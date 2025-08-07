'use client'
import React from 'react'
import 'antd/dist/reset.css'; 
import { Typography } from 'antd';
const {Title, Text} =Typography;

const AboutUs= () => {
  return (
    <div className='about w-[100%] p-10'>
        <div className="aboutheading flex justify-center items-end tracking-tighter text-center h-[20rem]">  
            <h1 className='text-[8rem] font-bold underline'>About Us</h1>
        </div>
        <div className="aboutcontent flex justify-center items-center text-center">
            <div className='work text-[2.5rem] text-zinc-800 font-bold '><h1>We Work Together</h1></div>
            <div><p className='text-[1.1rem] text-zinc-700 font-light tracking-wide'>At Basti Ki Pathshala Foundation, collaboration is at the heart of everything we do. Under the banner of ‘We Work Together,’ we embrace the power of unity, recognizing that real change comes from collective action. Our dedicated team, passionate volunteers, generous donors, and supportive community members all play integral roles in our mission to break the barriers of education in underserved communities. Together, we strive towards a common goal: to empower every child with the opportunity to thrive. Through shared vision, shared values, and shared effort, we pave the way for a brighter, more inclusive future for all.</p></div>
        </div>
    </div>

  )
}

export default AboutUs