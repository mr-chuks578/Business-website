import React from 'react'
import image1 from '../asset/NO1.jpg'
const Home = () => {
  return (
    <div style={{ backgroundImage: `url(${image1})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '100vh' }} className=' relative mt-14'>
      <div className='flex flex-col items-center justify-center gap-y-3 h-screen text-white inset-0 z-40 absolute'>
        <p className='text-2xl md:text-5xl font-bold'>Transform your look</p>
        <p className='text-2xl md:text-5xl font-bold'>Redefine your beauty</p>
        <h1>experince beauty treatement tellor to enhance your natutral padient and boost your confident</h1>
        <h2>easy luxeyour beauty our concern</h2>
        <button className='bg-yellow-400 px-6 py-2 rounded-full '>click to purches</button>
      </div>
      <p className='bg-black/45 absolute inset-0'></p>
    </div>
  )
}

export default Home