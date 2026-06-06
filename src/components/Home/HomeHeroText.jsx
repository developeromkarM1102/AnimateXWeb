import React from 'react'
import Video from './video'

const HomeHeroText = () => {
    return (
        <div className='font-[font1] pt-7 text-center flex flex-col items-center justify-center mt-30 sm:mt-0'>
            <div className='text-[10vw] sm:text-[7.5vw] uppercase leading-[11vw] sm:leading-[9.5vw] flex justify-center items-center'>
                Welcome Buddies
            </div>

            <div className='text-[10vw] sm:text-[8.5vw] uppercase leading-[11vw] sm:leading-[9.5vw] flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2'>

                <span>To</span>

                <div className='h-[12vw] w-[35vw] sm:h-[8vw] sm:w-[24vw] md:w-[20vw] lg:w-[16vw] rounded-full overflow-hidden'>
                    <Video />
                </div>

                <span className='text-cyan-400'>Enjoy</span>

                <span>The</span>

            </div>

            <div className='text-[10vw] sm:text-[8.5vw] uppercase leading-[11vw] sm:leading-[9.5vw] flex justify-center items-center'>
                Best Experience
            </div>

        </div>
    )
}

export default HomeHeroText