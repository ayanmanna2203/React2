import React from 'react'
import  { AuthDashboard } from './components/DashBoard'
import withAuth from './utils/withAuth'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router'
import  { AuthProfile } from './components/Profile'

function App() {
  return (
    <div>
      {/* <DashBoard/> */}
      {/* <AuthDashboard/> */}
      <Navbar/>
      <Routes>
        <Route path='/' element={<p>Home</p>}/>
        <Route path='/dashboard' element={<AuthDashboard/>}/>
        <Route path='/Profile' element={<AuthProfile name ={"ayan"} role={"developer"}/>}/>
      </Routes>
    
    </div>
  )
}

export default App
