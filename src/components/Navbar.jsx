import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <div className=' bg-amber-800 flex items-center justify-between py-5 px-10'>
      <h3>govender</h3>
      <div className='text-purple-950 flex items-center gap-10'>

    
<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/contact">Contact</Link>

      </div>
  </div>
  )
}

export default Navbar
