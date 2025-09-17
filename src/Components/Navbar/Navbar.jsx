import React, { useState } from 'react'
import logo from "../../assets/logo.png";
import img from "../../assets/img.webp";
import { NavLink } from 'react-router';

const Navbar = () => {
    const [user, setUser] = useState();
  return (
    <header>
        <nav className='bg-black text-white flex justify-around items-center py-5' >
            <div>
                <NavLink to="/">
                    <img src={logo} alt="" className='h-10 w-auto ' />
                </NavLink>
            </div>
            <div>
                <ul className='font-bold'>
                    <NavLink className="btn btn-ghost" to="/">Home</NavLink>
                    <NavLink className="btn btn-ghost" to="/login">Login</NavLink>
                    <NavLink className="btn btn-ghost" to="/about">About us</NavLink>
                    <NavLink className="btn btn-ghost" to="/tutorial">Tutorial</NavLink>
                </ul>
            </div>
            <div className='flex gap-4 items-center'>
                <input type="text" className='input text-black' placeholder='search' />
                <div className='dropdown dropdown-end'>
                    <div tabIndex={0} role='button' className='btn btn-ghost btn-circle avatar'>
                         <div className='rounded-full'>
                            <img src={img} alt="" className='h-10 w-12 object-fill' />
                         </div>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-[#7fffd4] rounded-box z-1 mt-3 w-42 p-2 shadow-lg text-black/50 font-bold">
                            <li><a href="">Profile</a></li>
                            <li><a href="">Setting</a></li>
                            <li><a href="">Logout</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    </header>
  )
}

export default Navbar
