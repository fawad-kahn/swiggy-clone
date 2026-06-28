import React from 'react';
import { IoIosStar } from "react-icons/io";
import { FcOk } from "react-icons/fc";

const Card = (props) => {
    return (
        <>
            <div className='w-[230px] shrink-0 grow mb-3'>
                <div className='h-[182px] rounded-[15px] overflow-hidden relative transition-all ease-in-out duration-300 hover:scale-105'>
                    <img className='object-cover w-full h-full ' src={props.img} alt="" />
                    <div className='image-overly absolute w-full h-full top-0 flex items-end p-3 text-white text-[20px] font-bold mx- tracking-tighter'>
                        Item at $10
                    </div>
                </div>
                <div className='mt-2 text-xl font-bold'>
                    Pizza Hut
                </div>
                <div className='flex items-center gap-1'>
                    <FcOk className='inline size-5' /> <span className='font-bold'>4.3</span>
                    <span className='ml-3'>30 - 40 mins</span>
                </div>
                <div className='font-semibold'>
                    <p>Pizzas</p>
                    <p>Kabal Swat</p>
                </div>
            </div>
        </>
    )
}

export default Card