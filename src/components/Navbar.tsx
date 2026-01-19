import React from 'react'

const Navbar = () => {
  return (
    <>
        <div className='flex justify-between p-4'>
            <h1>ProductList</h1>
            <div className='flex gap-6'>
            <a href="/">Home</a>
            <a href="">About</a>
            <a href="">Products</a>
            <a href="">Contact</a>
            </div>
        </div>
    </>
  )
}

export default Navbar