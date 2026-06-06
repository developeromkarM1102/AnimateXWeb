import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
    return (
        <div className='font-[font2] flex flex-wrap items-center justify-center gap-3 sm:gap-5 mb-3'>
            <Link
                className='text-[6vw] sm:text-[5vw] md:text-[4.5vw] uppercase border-2 border-white hover:border-amber-400 rounded-full hover:bg-green-500 hover:text-black px-4 py-2 md:p-3 leading-none transition-all'
                to='/projects'
            >
                Projects
            </Link>

            <Link
                className='text-[6vw] sm:text-[5vw] md:text-[4.5vw] uppercase border-2 border-white hover:border-amber-400 rounded-full hover:bg-green-500 hover:text-black px-4 py-2 md:p-3 leading-none transition-all'
                to='/agence'
            >
                Agence
            </Link>
        </div>
    )
}

export default HomeBottomText