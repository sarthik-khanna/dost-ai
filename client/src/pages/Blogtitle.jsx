import { useAuth } from '@clerk/clerk-react';
import { Sparkles,Hash } from 'lucide-react';
import React from 'react'
import { useState } from 'react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import axios from "axios"

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;
const Blogtitle = () => {
    const Blogcategory = [
"General","Technology","health","Bussiness","Lifestyle","Education","Travel","Food"
    ];
    const [selectedcategory, Setselectedcategory] = useState("General");
    const [input, Setinput] = useState("");
    const [loading, setLoading] = useState(false);
const [content,setContent] = useState("")

const {getToken} = useAuth()
  
    // Handler for form submit
    const handleSubmit = async(e) => {
      e.preventDefault();
      try {
        setLoading(true);
        const prompt =`Generate a blog title for the keyword ${input} in the category ${selectedcategory}`
        const {data}  = await  axios.post("/api/ai/generate-blog-title",{prompt},{headers:{Authorization:`Bearer ${await getToken()}`}})
        if(data.success){
          setContent(data.content)
        }else{
          toast.error(data.message)
        }
      } catch (error) {
        toast.error(error.message )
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
          <Sparkles className='w-6 text-[#8E37EB]' />
          <h1 className='text-xl font-semibold'>AI Title Generator</h1>
        </div>
        <p className='mt-6 text-sm font-medium'>Keyword </p>
        <input
          onChange={(e) => Setinput(e.target.value)}
          value={input}
          type="text"
          className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300'
          placeholder='Future of artificial intelligence is.... '
          required
        />
        <p className='mt-4 text-sm font-medium'>Category  </p>
        <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/11'>
          {Blogcategory.map((item) => (
            <span
              onClick={() => Setselectedcategory(item)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedcategory === item ? "bg-purple-50 text-purple-700" : "text-gray-500 border-gray-300"}`}
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
        <br />
        <button disabled={loading}
          type="submit"
          className="mt-6 w-full flex items-center justify-center gap-2 py-2 text-base font-semibold rounded-md bg-purple-300 text-blue-700 hover:bg-blue-200 transition"
        >
          {loading ? <span className='w-4 h-4 m-1 rounded-full border-2 border-t-transparent animate-spin'></span> : <Hash className='w-5' />}
          Generate title
        </button>
      </form>
      {/* right col */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 '>
        <div className='flex items-center gap-3'>
          <Hash className='w-5 h-5 text-[#8E37EB]'/>
          <h1 className='text-xl font-semibold'>Generated title</h1>
        </div>
        {
          !content ?(
            <div className='flex-1 flex justify-center items-center '>
              <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
                <Hash className='w-9 h-9 text-[#4A7AFF]'/>
                <p>Enter a topic and Click "Generate title" to get started</p>
              </div>
            </div>
          ) :(
            <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-600'>
              <div className='reset-tw'>
                <Markdown>{content}</Markdown>
              </div>
            </div>
          )
        }
      </div>
    </div>
  )
}

export default Blogtitle;