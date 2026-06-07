import React, { useState } from 'react'
import Video from '../components/Home/video'
import HomeHeroText from '../components/Home/HomeHeroText'
import HomeBottomText from '../components/Home/HomeBottomText'

const Home = () => {
    const [videoLoaded, setVideoLoaded] = useState(false)

    return (
        <>
            {!videoLoaded && (
                <div className='fixed inset-0 bg-black text-white flex items-center justify-center z-[9999]'>
                    <h1 className='text-3xl'>Loading...</h1>
                </div>
            )}

            <div className="relative min-h-screen w-full overflow-hidden">
                <div className="fixed inset-0 w-full h-full">
                    <Video onLoaded={() => setVideoLoaded(true)} />
                </div>

                <div className="relative min-h-screen flex flex-col justify-between text-white px-4 sm:px-6 md:px-10 lg:px-16 py-6 md:py-8">
                    <HomeHeroText />
                    <HomeBottomText />
                </div>
            </div>
        </>
    )
}

export default Home