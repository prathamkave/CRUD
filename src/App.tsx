import React from 'react'
import Navbar from './components/Navbar'
import Card from './components/Card'
import AddProduct from './components/AddProduct'

function App() {

  return (
    <>
    <div >
    <div className='bg-gray-800 text-amber-50'>
      <Navbar />
    </div>
    <div>
      <Card/>
    </div>
    </div>
    </>
  )
}

export default App
