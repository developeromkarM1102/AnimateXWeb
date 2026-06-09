import React from 'react'

const Video = ({ onLoaded }) => {
    return (
        <div className = 'h-full w-full overflow-hidden'>
            <video
                className ='h-full w-full object-cover'
                autoPlay
                muted
                loop
                playsInline
                onCanPlayThrough={onLoaded}
            >
                <source src = '/HeroVideo.mp4' type = 'video/mp4' />
            </video>
        </div>
    )
}

export default Video
