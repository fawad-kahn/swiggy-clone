import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

const category = () => {

    const [slide, setSlide] = useState(0);
    

    const nextSlide = () => {
        console.log(slide.length);
        // if (slide.length -8 == slide) return false;
        setSlide(slide + 3);
    }

    const prevSlide = () => {
        if(slide == 0) return false;
        setSlide(slide - 3);
    }


    return (
        <div className='max-w-[1050px] mx-auto '>
            <div className='flex my-3 items-center justify-between'>
                <div className='text-[25px] font-bold'>What's on your mind?</div>
                <div className='flex'>
                    <div className='flex  justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 cursor-pointer' onClick={prevSlide}><FaArrowLeft /></div>
                    <div className='flex  justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 cursor-pointer' onClick={nextSlide}><FaArrowRight /></div>
                </div>
            </div>

            <div className='flex overflow-hidden'>
                <div style={{
                    transform: `translate( -${slide * 100}px)`
                }} className='flex w-[150px] shrink-0 duration-500 cursor-pointer'>
                    <img className='transition-all ease-in-out duration-300 hover:scale-105' src="images/1.jpeg" alt="" />
                    <img className='transition-all ease-in-out duration-300 hover:scale-105' src="images/2.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/3.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/4.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/5.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/6.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/7.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/8.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/9.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/10.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/11.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/12.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/13.jpeg" alt="" />
                    <img className=' transition-all ease-in-out duration-300 hover:scale-105' src="images/14.jpeg" alt="" />
                </div>
            </div>
            <hr className='my-6 text-[#686b78]'/>
        </div>
    )
}

export default category