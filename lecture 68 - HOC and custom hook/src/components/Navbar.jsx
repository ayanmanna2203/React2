import React from 'react'
import { Link } from 'react-router'

function Navbar() {
  return (
    <div>
        
         <Link to={"/dashboard"}>Dashboard</Link>
         <br />
        <Link to={"/Profile"}>Profile</Link>
        <br />
        <Link to="/" >Home</Link>
    </div>
  )
}

export default Navbar