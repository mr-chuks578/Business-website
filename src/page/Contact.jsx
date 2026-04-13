import React from 'react'
import image1 from '../asset/No4.webp'
import { Link } from 'react-router-dom'
import { FaFacebook } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";

const contact = () => {
  
  return (

    <div>
      <div style={{
        backgroundImage: `url(${image1})`, backgroundSize: 'cover',
        backgroundPosition: 'center', width: '100%', height: '100vh'
      }}
        className=' relative mt-14 '>

        <div className='flex flex-col items-center justify-center gap-y-3 h-screen text-white inset-0 z-40 absolute'>
          <h1 className='text-2xl md:text-5xl font-bold'>Contact Us</h1>

          <p className="text-sm md:text-lg">
            <Link to="/" className="hover:underline">Home</Link> / Contact Us
          </p>
        </div>
        <div><p className=' bg-black/45 absolute inset-0'></p></div>

      </div>
      <div>
        <div className='flex flex-col bg-white  gap-y-4'>
          <h2>get in touch</h2>
          <p className='flex gap-x-3'> <FaFacebook /> Facebook </p>
          <p className='flex gap-x-3'> <AiFillTikTok /> Tiktok </p>
          <p className='flex gap-x-3'> <FaFacebook /> Facebook </p>
          <p className='flex gap-x-3'> <AiFillTikTok /> Tiktok </p>
          <p className='flex gap-x-3'> <FaFacebook /> Facebook </p>
          <p className='flex gap-x-3'> <AiFillTikTok /> Tiktok </p>
        </div>
      </div>
<div>
        <div className='bg-green-950 p-40'>
          <form action="">
            <input type="text" name="name" id="name" className='bg-black text-wrap p-2' />
            <input type="text" email="email" id="email" className='bg-black text-wrap p-2' />
            <input type="text" message="message" id="message" className='bg-black text-wrap p-2' />

          </form>
        </div>
</div>
      

    </div>

  )
}

export default contact