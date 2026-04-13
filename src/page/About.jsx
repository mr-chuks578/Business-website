import React from 'react'
import about from '../asset/No2.jpg'
import Show from '../asset/NO1.jpg'
import sideImage from '../asset/No3.webp'
import { Link } from 'react-router-dom'
import { IoFlowerSharp } from "react-icons/io5";
import { GiFlowerStar } from "react-icons/gi";


const About = () => {
  return (
    <div className="w-full">

      {/* Hero Section */}
      <div style={{
        backgroundImage: `url(${about})`, backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
        className="mt-20 relative w-full h-[60vh]"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Text */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white gap-3">
          <h1 className="text-3xl md:text-5xl font-bold">About Us</h1>
          <p className="text-sm md:text-lg">
            <Link to="/" className="hover:underline">Home</Link> / About Us
          </p>
        </div>
      </div>

      {/* About Content Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* Image */}
        <div>
          <img src={sideImage} alt="About" className="w-full rounded-lg shadow-lg object-cover " />
        </div>

        {/* Text */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Who We Are
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            iaculis lectus metus, at dignissim tellus laoreet et. Aliquam
            vehicula, arcu sit amet lobortis vestibulum, neque nisi faucibus
            odio, vitae tempor sapien sem at enim.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Duis lacinia mauris nec lorem gravida, in aliquam sem vehicula.
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
            posuere cubilia curae. Suspendisse eget justo in tortor dapibus
            hendrerit et ac mi.
          </p>

          <button className="bg-yellow-400 text-white px-6 py-3 rounded-md hover:bg-gray-800 transition">
            Learn More
          </button>
        </div>

      </div>
      <div className='flex gap-x-4 items-center px-40 pb-4 text-3xl md-6xl'>
        <div>
          <img src={Show} alt="" className='w-screen h-200 rounded-lg shadow-lg object-cover' />
        </div>
        <div>
          <img src={Show} alt="" className='w-screen h-200 rounded-lg shadow-lg object-cover' />
        </div>
        <div>
          <img src={Show} alt="" className='w-screen h-200 rounded-lg shadow-lg object-cover' />
        </div>
        <div>
          <img src={Show} alt="" className='w-screen h-200 rounded-lg shadow-lg object-cover' />
        </div>
        <div>
          <img src={Show} alt="" className='w-screen h-200 rounded-lg shadow-lg object-cover' />
        </div>
      </div>

      <div className='flex gap-x-6 bg-yellow-700 p-10 mb-5 mx-5 grid md:grid-cols-3'>
        <div className=' bg-white p-20 hover:scale-75 transition-all duration-75 rounded-xl'>
          <h1 className='font-bold text-3xl' ><IoFlowerSharp /></h1>
          <h2 className='font-bold text-3xl'>Excellence</h2>
          <p>Duis lacinia mauris nec lorem gravida, in aliquam sem vehicula.
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
            posuere cubilia curae. Suspendisse eget justo in tortor dapibus
            hendrerit et ac mi.</p>
        </div>
        <div className=' bg-white p-20 text-center hover:scale-75 transition-all duration-75  rounded-xl'>
          <h1 className='font-bold text-3xl'><GiFlowerStar /></h1>
          <h2 className='font-bold text-3xl'>Passion </h2>
          <p>Duis lacinia mauris nec lorem gravida, in aliquam sem vehicula.
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
            posuere cubilia curae. Suspendisse eget justo in tortor dapibus
            hendrerit et ac mi.</p>
        </div>
        <div className=' bg-white p-20 hover:scale-75 transition-all duration-75 rounded-xl'>
          <h1 className='font-bold text-3xl' ><IoFlowerSharp /></h1>
          <h2 className='font-bold text-3xl'>Community</h2>
          <p>Duis lacinia mauris nec lorem gravida, in aliquam sem vehicula.
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
            posuere cubilia curae. Suspendisse eget justo in tortor dapibus
            hendrerit et ac mi.</p>
        </div>
      </div>

      <div className=' p-20 shadow-2xl m-10 rounded-xl text-center gap-y-8  md:6xl'>
        <h2 className='font-bold text-1xl'>Experience the smoothGlam Difference</h2>
        <br />
        <p>smoothGlam Difference smoothGlam Difference smoothGlam Difference</p>
        <br />
        <button className='bg-yellow-500 text-white rounded-xl p-2 hover:bg-black'>Book an Appointment</button>
      </div>

    </div>




  )
}

export default About