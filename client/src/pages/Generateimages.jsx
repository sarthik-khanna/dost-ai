import { Image, Sparkles } from 'lucide-react';
import React, { useState } from 'react'
import axios from "axios"
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';


axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;
const Generateimages = () => {
    const Imagestyle = [
  "Realistic","Gibli style"," Anime style","Cartoon Style","Fantansy Style","Realistic Style","3D style","Portrait style  "
      ];
      const [selectedstyle, Setselectedstyle] = useState("Realistic");
      const [input, Setinput] = useState("");
    const [publish,Setpublish] = useState(false)

    const [loading, setLoading] = useState(false);
    const [content,setContent] = useState("")
    
    const {getToken} = useAuth()
      // Handler for form submit
      const handleSubmit = async(e) => {
        e.preventDefault();
try {
  setLoading(true)
  const prompt = ` Generate an image of${input} in the style ${selectedstyle} `
  const {data}  = await  axios.post("/api/ai/generate-image",{prompt,publish},{headers:{Authorization:`Bearer ${await getToken()}`}})
  if(data.success){
    setContent(data.content)
  }else{
    toast.error(data.message)
  }
  
} catch (error) {
  toast.error(error.message)
}
setLoading(false)
      }; 
  return (
  <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700'>
      {/* left col */}
      <form
        onSubmit={handleSubmit}
        className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 '
      >
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 text-[#00AD25]' />
          <h1 className='text-xl font-semibold'>AI Image   Generator</h1>
        </div>
        <p className='mt-6 text-sm font-medium'>Describe Your Image </p>
        <textarea
          onChange={(e) => Setinput(e.target.value)}
          value={input}
          rows={4}
          className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300'
          placeholder='Describe what to want to do in the image..... '
          required
        />
        <p className='mt-4 text-sm font-medium'>Style</p>
        <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/11'>
          {Imagestyle .map((item) => (
            <span
              onClick={() => Setselectedstyle (item)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedstyle  === item ? "bg-purple-50 text-purple-700" : "text-gray-500 border-gray-300"}`}
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
        <div className='my-6 flex items-center gap-2'>
<label className='relative cursor-pointer'>
  <input type="checkbox" onChange={(e)=>Setpublish(e.target.checked)} 
  checked={publish} className='sr-only peer'
  />
  <div className='w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-500 transition'></div>
  <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4'></span>
  <p className='text-sm'>Make this image public   </p>
</label>
        </div>
        <button
        disabled={loading}
          type="submit"
          className="mt-6 w-full flex items-center justify-center gap-2 py-2 text-base font-semibold rounded-md bg-green-300 text-blue-700 hover:bg-blue-200 transition"
        >
          {
            loading ?<span className='w-4 h-4  m-1 rounded-full border-2 border-t-transparent animate-spin'></span> :<Image className='w-5' /> 
          }
          
          Generate image
        </button>
      </form>
      {/* right col */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 '>
<div className='flex items-center gap-3'>
<Image className='w-5 h-5 text=[#8E37EB ]'/>
<h1 className='text-xl font-semibold'>Generated title</h1>
</div>

{
  !content ?(
<div className='flex-1 flex justify-center items-center '>
<div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
<Image className='w-9 h-9 text=[#4A7AFF]'/>
<p>Enter a topic and Click "Generate image " to get started</p>
</div>
</div>
  ):(
    <div className='mt-3 h-full '>
      <img src={content} alt="" className='w-full h-full' />
    </div>
  )
}

      </div>
    </div>
  )
}

export default Generateimages