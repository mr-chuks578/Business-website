import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";

const Footer = () => {
    return (
        <div className='flex justify-center items-center pl-1 md:pl-6 py-3 bg-gradient-to-r from-black to-blue-900 text-white'>
            <div className='grid md:grid-cols-4 gap-x-4'>
                <div>
                    <p>Easy Luxe</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec iaculis lectus metus, at dignissim tellus laoreet et. </p>
                    <p className='flex items-end gap-x-4 mt-4'>
                        <FaFacebook />hhhjj
                        <AiFillTikTok />hhhhh
                    </p>
                </div>
                <div>
                    <p>Quick Link</p>
                    <p>Home</p>
                    <p>About</p>
                    <p>Gallery</p>
                    <p>Contact</p>
                </div>
                <div>
                    <p>Contact Us </p>
                    <p className='flex gap-x-3'> <FaFacebook /> Facebook </p>
                    <p className='flex gap-x-3'> <AiFillTikTok /> Tiktok </p>
                    <p className='flex gap-x-3'> <FaFacebook /> Facebook </p>
                    <p className='flex gap-x-3'> <AiFillTikTok /> Tiktok </p>
                    <p className='flex gap-x-3'> <FaFacebook /> Facebook </p>
                    <p className='flex gap-x-3'> <AiFillTikTok /> Tiktok </p>
                </div>
                <div>
                    <p>News Later</p>
                    <p>subscribe subscribe </p>
                    <p>subscribe subscribes</p>

                    <div className="flex-1 bg-yellow-600 rounded-xl  outline-none mr-4">

                        <input
                            type="text"
                            placeholder="Search... "
                            className="flex-1 bg-white rounded-xl  outline-none pr-12 pl-2" />
                    </div>
                    <br />
                    <div className="flex-1 bg-yellow-600   outline-none mr-4 ">

                        <input
                            type="text"
                            placeholder="Search... "
                            className="flex-1 bg-white   outline-none pr-12 pl-2" />
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Footer