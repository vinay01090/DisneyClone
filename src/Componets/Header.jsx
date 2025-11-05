import React, { useState } from 'react'
import logo from './../assets/Images/logo.png'
import { HiHome, HiMagnifyingGlass, HiStar, HiPlayCircle, HiTv } from "react-icons/hi2";
import { HiPlus, HiDotsVertical } from "react-icons/hi";
import HeaderItem from './HeaderItem';

function Header() {
  const [toggle, setToggle] = useState(false);

  const menu = [
    { name: 'HOME', icon: HiHome },
    { name: 'SEARCH', icon: HiMagnifyingGlass },
    { name: 'WATCH LIST', icon: HiPlus },
    { name: 'ORIGINALS', icon: HiStar },
    { name: 'MOVIES', icon: HiPlayCircle },
    { name: 'SERIES', icon: HiTv }
  ];

  return (
    <div className='fixed top-0 left-0 w-full bg-[#0c0d14] flex items-center justify-between px-6 py-4 z-50'>

      {/* Left section */}
      <div className='flex items-center gap-12'>
        <img src={logo} className='w-[95px] md:w-[120px] object-cover' />

        {/* Desktop menu */}
        <div className='hidden md:flex gap-10'>
          {menu.map((item, index) => (
            <HeaderItem key={index} name={item.name} Icon={item.icon} />
          ))}
        </div>

        {/* Mobile menu */}
        <div className='flex md:hidden gap-6 items-center'>
          {menu.slice(0, 3).map((item, index) => (
            <HeaderItem key={index} name={''} Icon={item.icon} />
          ))}

          <div className='relative' onClick={() => setToggle(!toggle)}>
            <HeaderItem Icon={HiDotsVertical} name={''} />

            {toggle && (
              <div className='absolute left-0 mt-2 bg-[#111] border border-gray-700 p-3 rounded-md'>
                {menu.slice(3).map((item, index) => (
                  <HeaderItem key={index} name={item.name} Icon={item.icon} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Avatar */}
      <img
        src="https://ps.w.org/user-avatar-reloaded/assets/icon-256x256.png?rev=2540745"
        className='w-[45px] rounded-full border border-gray-600'
      />
    </div>
  )
}

export default Header
