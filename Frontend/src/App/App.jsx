
import React from 'react'
import { RouterProvider } from 'react-router'
import { router } from '../App/App.routes.jsx'
import Navbar from '../Pages/Navbar.jsx'

const App = () => {
  return (
    <RouterProvider router={router}>
      <Navbar />
    </RouterProvider>
  )
}

export default App