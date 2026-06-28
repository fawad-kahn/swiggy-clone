import React from 'react'

const Footer = () => {
    return (
        <div className='bg-black'>
            <div className='max-w-[1200px] text-white flex justify-center gap-14 p-10'>
                <div className='px-4 max-w-[300px]'>
                    <div className='  flex items-center mb-2'>
                        <img className='w-[50px] h-[20Ppx] inline' src="images/logo.png" alt="" />
                        <a className='font-bold text-[20px] hover:text-[#fc8019] uppercase border-b-1' href="http://localhost:5173/">Swiggy</a>
                    </div>
                    <div className='text-[#686b78] text-[14px]'>
                        <p className='cursor-pointer hover:text-white hover:underline'>&copy; 2026 Captain Technologies Pvt. Ltd</p>
                    </div>
                </div>
 
                <div className='px-4 max-w-[300px] '>
                    <div className='flex items-center ml-0'>
                        <span className='text-xl font-bold border-b-1'>Company</span>
                    </div>
                    <div className='text-[#686b78] text-[14px] leading-8 '>
                        <p className='cursor-pointer hover:text-white hover:underline'>About</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Careers</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Term</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Swiggy One</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Swiggy Instamart</p>
                    </div>
                </div>

                <div className='px-4 max-w-[300px]'>
                    <div className=' flex items-center ml-0'>
                        <span className='text-xl font-bold border-b-1'>Contact US</span>
                    </div>
                    <div className='text-[#686b78] text-[14px] leading-8'>
                        <p className='cursor-pointer hover:text-white hover:underline'>Help & Support</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Partner with us</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Ride with us</p>
                    </div>
                </div>

                <div className='px-4 max-w-[300px]'>
                    <div className=' flex items-center ml-0'>
                        <span className='text-xl font-bold border-b-1'>We deliver to : </span>
                    </div>
                    <div className='text-[#686b78] text-[14px] leading-8'>
                        <p className='cursor-pointer hover:text-white hover:underline'>Matta</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Deoli</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Mingora</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Daghy One</p>
                        <p className='cursor-pointer hover:text-white hover:underline'>Galoch </p>
                    </div>
                </div>
            </div>
            <div className='text-[#b0b1ba] text-center p-6 font-serif underline'>
                <p>
                    Copyrights &copy; All Rights Reserved 2026, Swiggy. Powered By CAPTAIN LLC
                </p>
            </div>
        </div>
    )
}

export default Footer