import React from 'react'

function MyCard() {
  return (
    <div className='container mx-auto bg-grey-400 rounded shadow-xl p-6 my-20 '>
        <h2 className='font-bold text-xl sm:text-2xl  '>My First Card Using Tailwind Css</h2>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sint, inventore aliquid consequuntur quas molestias</p>
        <button className='border rounded bg-black text-white font-semibold p-3 my-4 hover:bg-blue-500'>Click Me</button>
    </div>
  )
}

export default MyCard;