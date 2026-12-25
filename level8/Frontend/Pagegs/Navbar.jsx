import React from 'react'
import { Link } from 'react-router-dom'
import Home from './Home'

const Navbar = () => {
  return (
    <header className='bg-red-950 text-white p-3 flex justify-between align-middle items-center'>
      <div className="text-white text-shadow-black font-bold text-[30px] ">Bada Bussiness</div>
      <ul className='flex text-[17px] gap-7 pr-3 font-semibold cursor-pointer'>
      <Link to="/"> <li className='hover:text-rose-500'>Home </li></Link>
        <li className='hover:text-rose-500'>About</li>
        <li className='hover:text-rose-500'>Contsct</li>
      <Link to="signup">  <li className='hover:text-rose-500'>SignUp/Login</li></Link>
      </ul>
    </header>
  )
}

export default Navbar