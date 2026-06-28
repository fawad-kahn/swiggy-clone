import React, { useState } from 'react';
import { RxCaretDown } from "react-icons/rx";
import { IoSearchSharp } from "react-icons/io5";
import { CiDiscount1 } from "react-icons/ci";
import { LuBadgeHelp } from "react-icons/lu";
import { GoPerson } from "react-icons/go";
import { IoCartOutline } from "react-icons/io5";

const Header = () => {

    const [toggle, setToggle] = useState(false);

    function showSidemenu() {
        setToggle(true);
    }

    const hideSideMenu = () => {
        setToggle(false)
    }

    const links = [
        {
            icon: <IoSearchSharp />,
            name: "Search"
        },
        {
            icon: <CiDiscount1 />,
            name: "offers",
            sup: "New"
        },
        {
            icon: <LuBadgeHelp />,
            name: "Helps"
        },
        {
            icon: <GoPerson />,
            name: "SignIn"
        },
        {
            icon: <IoCartOutline />,
            name: "Cart",
            sup: "(3)"
        }
    ]


    return (
        <>
            <div className='black-overly w-full h-full fixed duration-500' onClick={hideSideMenu} style={{
                opacity: toggle ? 1 : 0,
                visibility: toggle ? "visible" : "hidden"
            }}>
                <div onClick={(e) => {
                    e.stopPropagation();
                }} className='w-[400px] bg-white h-full absolute duration-[400ms]'
                    style={{
                        left: toggle ? `0%` : `-100%`
                    }}></div>
            </div>
            <header className='p-[15px] text-[#686b78] shadow-xl sticky top-0 bg-white z-[9999]'>
                <div className='max-w-[1050px] mx-auto flex items-center'>
                    <div className='w-[100px] '>
                        <img src="images/logo.png" className='w-full' alt="" />
                    </div>
                    <div className=''>
                        <span className='font-bold border-b-3'>Shahibagh</span> Kabal Swat KP, Pakistan <RxCaretDown onClick={showSidemenu} fontSize={25} className='inline font-bold hover:cursor-pointer text-[#fc8019] ' />
                    </div>
                    <nav className='flex list-none gap-6 ml-auto text-[17px] font-semibold'>
                        {
                            links.map(
                                (links, index) => {
                                    return <li key={index} className='flex items-center gap-2 hover:cursor-pointer hover:text-[#fc8019] hover:border-b-1'>
                                        {links.icon}
                                        {links.name}
                                        <sup className='text-[#fc8019]'>{links.sup}</sup>
                                    </li>
                                }
                            )
                        }
                    </nav>
                </div>
            </header>
        </>
    )
}

export default Header;