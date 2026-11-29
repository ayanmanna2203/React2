import React from 'react'
import withAuth from '../utils/withAuth'

 function DashBoard() {
  return (
    <div>DashBoard</div>
  )
}

export const AuthDashboard =  withAuth(DashBoard)
