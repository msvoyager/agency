import React, { useState } from 'react'
import assets from '../assets/assets'
import ThemeToggleBtn from './ThemeToggleBtn'
const Navbar = ({theme, setTheme}) => {
    const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className='flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70'>
        <img src={theme === 'dark' ? assets.logo_dark : assets.logo } className='w-32 sm:w-40' alt="logo" />

        <div className={`text-gray-700 dark:text-white sm:text-sm ${!sidebarOpen ? "max-sm:h-0 max-sm:w-0 overflow-hidden" : "max-sm:h-60 max-sm:w-60"} max-sm:fixed top-4 right-1 rounded-lg   max-sm:flex-col max-sm:items-center max-sm:bg-primary/80 max-sm:backdrop-blur-md max-sm:text-white 
        max-sm:pt-15 flex sm:items-center j gap-5 transition-all`}>
            <img src={assets.close_icon} className='w-5 absolute right-4 top-4 sm:hidden' onClick={() => setSidebarOpen(false)} alt="" />
            <a  onClick={() => setSidebarOpen(false)} href="#" className='sm:hover:text-primary'>Home</a>  
            <a  onClick={() => setSidebarOpen(false)} href="#services" className='sm:hover:text-primary'>Services</a> 
            <a  onClick={() => setSidebarOpen(false)} href="#our-work" className='sm:hover:text-primary'>Our Work</a>
            <a  onClick={() => setSidebarOpen(false)} href="#contact-us" className='sm:hover:text-primary'>Contact Us</a> 
        </div>

        <div className='flex items-center gap-2 sm:gap-4'>

            <ThemeToggleBtn  theme={theme} setTheme={setTheme}/>

            <img src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} className={`w-8 sm:hidden ${sidebarOpen ?  "max-sm:hidden" : "sm-hidden" }`} onClick={() => {setSidebarOpen(true);}} alt="" />

            <a href="#contact-us" className='text-sm max-sm:hidden flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointor hover:scale-103 transition-all'>
                Connect <img src={assets.arrow_icon} width={14} alt="" />
            </a>
            
        </div>
    </div>
  )
}

export default Navbar
