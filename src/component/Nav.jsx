import React from 'react'

export const Nav = () => {
  return (
    <div>Nav

      <header className='bg-green-300 p-10 text-center text-2xl font-bold text-white  flex justify-between'>
        <h1>Hello</h1>
        <nav>
          <ul className='flex gap-5'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li className=''>Contact</li>
          </ul>
        </nav>
      </header>
    </div>
  )
}
