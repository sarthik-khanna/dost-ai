import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { X, Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useUser,SignIn } from '@clerk/clerk-react';
const Layout = () => {
  const navigate = useNavigate();
  const [sidebar, Setsidebar] = useState(false);
  const {user} = useUser();
  return  user ?(
    <div className='flex flex-col h-screen'>
      <nav className="flex flex-col sm:flex-row items-start sm:items-center px-4 py-2 w-full">
        <img
          src={assets.logo}
          alt="logo"
          className="w-20 h-auto cursor-pointer"
          onClick={() => navigate("/")}
        />
        <div className="sm:ml-2 mt-2 sm:mt-0">
          {sidebar ? (
            <X onClick={()=>Setsidebar(false)} className='w-6 h-6 text-gray-600 sm:hidden'/>
          ) : (
            <Menu onClick={()=>Setsidebar(true)} className="w-6 h-6 text-gray-600 sm:hidden" />
          )}
        </div>
      </nav>
      <hr className="border-gray-200 my-2" />
      <div className='flex-1 w-full flex h-[calc(100vh-64px)]'>
        <Sidebar sidebar={sidebar} Setsidebar={Setsidebar}/>
        <div className='flex-1 bg-[#F4F7FB]'>
          <Outlet />
        </div>
      </div>
    </div>
  ):(
<div className='flex items-center justify-center h-screen'>
  <SignIn />
</div>
  )
}

export default Layout