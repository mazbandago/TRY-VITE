import React from 'react'

function NavLink({text, href}) {
  return (
    <div>
        <a className='mx-3 my-2 font-bold border-b-2 border-b-transparent hover:border-b-red-500 transition duration-600 ease-in-out  ' href={href}>{text}</a>
    </div>
  )
}

export default NavLink;