import React, { useEffect, useState } from 'react'
import { dummyCreationData } from '../assets/assets';
import { Gem, Sparkle, Sparkles } from 'lucide-react';
import { Protect, useAuth } from '@clerk/clerk-react';
import CreationItems from '../components/CreationItems';
import axios from "axios";
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Dashboard = () => {
  const [creation,Setcreation] = useState([]);
  const [loading,setLoading] = useState(true)

  const{ getToken } = useAuth()

  const generateDashboard = async()=>{
    try {
      const {data} = await axios.get('/api/user/get-user-creations',{
        headers :{Authorization:`Bearer ${await getToken()}`}
      })
      if(data.success){
        Setcreation(data.creation)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
     toast.error(error.message) 
    }
    setLoading(false)
  }
  useEffect(()=>{
    generateDashboard();
  },[])
   return (
  <div className='h-full overflow-y-scroll p-6'>
<div className='flex justify-start gap-4 flex-wrap'>
  {/* total creation */}
  <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200'>
  <div className='text-slate-600'>
    <p className='text-sm'>Total Creation</p>
    <h2 className='text-xl font-semibold'>{creation.length}</h2>
  </div>
  <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-[#3588F2] to -[#0BB0D7] text-white flex justify-center items-center'>
    <Sparkles className='w-5 text-white'/>
  </div>
  </div>
    <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200'>
  <div className='text-slate-600'>
    <p className='text-sm'>Active Plan</p>
    <h2 className='text-xl font-semibold'>
      <Protect plan="premium" fallback="Premium">Premium</Protect>
    </h2>
  </div>
  <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF61C5] to -[#9E53EE] text-white flex justify-center items-center'>
    <Gem className='w-5 text-white'/>
  </div>
  </div>
</div>
<div className='space-y-3'>
    <p className='mt-6 mb-4'>
      Recent Creations 
    </p>
    {
      creation.map((item)=><CreationItems key={item.id} item={item}/>)
    }
  </div>


  </div>
  )
}

export default Dashboard