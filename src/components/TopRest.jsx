import React from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import Card from "./Card";
import img from "../../public/images/t1.jpeg";
import img1 from "../../public/images/t2.jpeg";
import img2 from "../../public/images/t3.jpeg";
import img3 from "../../public/images/t4.jpeg";
import img4 from "../../public/images/t5.jpeg";
import img5 from "../../public/images/t6.jpeg";
import img6 from "../../public/images/t7.jpeg";

const TopRest = () => {
    return (
        <div className='max-w-[1050px] mx-auto mb-10'>
            <div className='flex my-3 items-center justify-between'>
                <div className='text-[25px] font-bold mb-2'>Top Restaurant chains in KP</div>
                <div className='flex'>
                    <div className='flex  justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 cursor-pointer'><FaArrowLeft /></div>
                    <div className='flex  justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 cursor-pointer' ><FaArrowRight /></div>
                </div>
            </div>

            <div className='flex gap-5 overflow-hidden'>

                <Card img={img} />
                <Card img={img1} />
                <Card img={img2} />
                <Card img={img3} />
                <Card img={img4} />
                <Card img={img5} />
                <Card img={img6} />
                
            </div>

            <hr className='mt-10 text-[#686b78]' />
        </div>
    )
}

export default TopRest