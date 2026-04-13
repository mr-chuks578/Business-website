import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
const Header = () => {
    return (
        <div>
            <div className='flex justify-between items-center py-4 px-4 w-full fixed top-0 bg-white z-50'>
                <Link to='/'><div className='text-yellow-600 font-bold'><b className='text-black'>EASY</b> LUXE</div></Link>
                <div>
                    <ul className='flex gap-x-4 items-center'>
                        <li><Link to='/'>Home</Link></li>
                        <li><Link to='about'>About</Link></li>
                        <li><Link to='gallery'>Gallery</Link></li>
                        <li><Link to='contact'>Contact</Link></li>
                        <li><Link to='Form'>Form</Link></li>
                        <li><FaShoppingCart /></li>
                        <li className='bg-yellow-300 text-white px-4 py-1 text-sm rounded-full'><Link to='/'>Book Now</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Header