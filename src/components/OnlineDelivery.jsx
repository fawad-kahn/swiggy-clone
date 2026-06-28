import React, { useEffect, useRef, useState } from 'react';
import Card from './Card';
import { MdFilterListAlt } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import img from "../../public/images/t1.jpeg";
import img1 from "../../public/images/t2.jpeg";
import img2 from "../../public/images/t3.jpeg";
import img3 from "../../public/images/t4.jpeg";
import img4 from "../../public/images/t5.jpeg";
import img5 from "../../public/images/t6.jpeg";
import img6 from "../../public/images/t7.jpeg";
import img7 from "../../public/images/t8.jpeg";
import img8 from "../../public/images/t9.jpeg";
import img9 from "../../public/images/t10.jpeg";

const OnlineDelivery = () => {

  const boxRef = useRef(null);
  const [isTop, setIsTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!boxRef.current) return;

      const top = boxRef.current.getBoundingClientRect().top;

      if (top <= 0) {
        setIsTop(true);
      } else {
        setIsTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>

      <div className='max-w-[1050px] mx-auto mb-10' ref={boxRef}>
        <div className='flex my-3 items-center justify-between'>
          <div className='text-[25px] font-bold mb-2'>Restaurant with online food delivery in Swat</div>
        </div>

        <div className={`box ${isTop ? "fixed top-0 z-[9999] bg-white w-full" : ""}`}>
          <div className='max-w-[1200px] flex my-4 text-[14px] font-semibold gap-4 cursor-pointer '>
            <div className='p-3 rounded-full shadow transition-all ease-in-out duration-300 hover:scale-105'>Filter <MdFilterListAlt className='inline' /></div>
            <div className='p-3 rounded-full shadow transition-all ease-in-out duration-300 hover:scale-105'>Sort By <IoIosArrowDown className='inline' /></div>
            <div className='p-3 rounded-full shadow transition-all ease-in-out duration-300 hover:scale-105'>Fast delivery</div>
            <div className='p-3 rounded-full shadow transition-all ease-in-out duration-300 hover:scale-105'>Nwe on Swiggy</div>
            <div className='p-3 rounded-full shadow transition-all ease-in-out duration-300 hover:scale-105'>Rating 4.0+</div>
            <div className='p-3 rounded-full shadow transition-all ease-in-out duration-300 hover:scale-105'>Pure Veg</div>
            <div className='p-3 rounded-full shadow transition-all ease-in-out duration-300 hover:scale-105'>Offers</div>
            <div className='p-3 rounded-full shadow transition-all ease-in-out duration-300 hover:scale-105'>Rs. 300-Rs.600</div>
            <div className='p-3 rounded-full shadow transition-all ease-in-out duration-300 hover:scale-105'>Less than Rs.300</div>
          </div>
        </div>

        <div className='grid grid-cols-4 gap-3 text-slate-700'>
          <Card img={img8} />
          <Card img={img7} />
          <Card img={img2} />
          <Card img={img6} />
          <Card img={img} />
          <Card img={img1} />
          <Card img={img9} />
          <Card img={img5} />
          <Card img={img3} />
          <Card img={img4} />

        </div>

      </div>

    </>
  )
}

export default OnlineDelivery