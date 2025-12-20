import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

const Body = () => {
  return (
    <div>
      <div className="min-h-screen bg-slate-500 text-white">
      <Navbar/>
      <Outlet/>
    <Footer/>
    </div>
    </div>
  )
}

export default Body
