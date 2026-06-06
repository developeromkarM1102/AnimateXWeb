import React from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useLocation } from 'react-router-dom'

const Stair = () => {

    const currenPath = useLocation().pathname;

    
    useGSAP(() => {
        
        const tl = gsap.timeline();

        tl.from('.stair', {
            height: 0,
            duration: 1,
            stagger: {
                amount: -0.2
            }
        }),
            tl.to('.stair', {
                y: '100%',
                stagger: {
                    amount: -0.2
                }
            }),
            tl.to('.stair', {
                opacity: 0,
            })

    },{
    dependencies: [currenPath],
    revertOnUpdate: true
});

    return (
        <div>
            <div className=' h-screen w-full flex fixed z-20 top-0 pointer-events-none'>
                <div className='stair h-full w-1/5 bg-black'></div>
                <div className='stair h-full w-1/5 bg-black'></div>
                <div className='stair h-full w-1/5 bg-black'></div>
                <div className='stair h-full w-1/5 bg-black'></div>
                <div className='stair h-full w-1/5 bg-black'></div>
            </div>
        </div>
    )
}

export default Stair
