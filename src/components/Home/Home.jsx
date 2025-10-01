import React from 'react'
import Clock from './Clock';
import { Link } from 'react-router-dom';
import MyCard from './MyCard';

function Home() {
  return (
    <div>
       <nav className='flex items-centre justify-between bg-black text-white'>
             <Link to="/"className='mx-3 my-3 h-20 font-bold'>Home</Link>
             <Link to ="/App"className='mx-3 my-3 h-20 font-bold'>My App</Link>
             <Link to ="/About"className='mx-3 my-3 h-20 font-bold'>About</Link>
        </nav> 

    <Clock />

    <MyCard />
    </div>
  )
}

export default Home;