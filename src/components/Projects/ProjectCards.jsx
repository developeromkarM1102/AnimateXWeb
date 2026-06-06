import React from 'react'

const ProjectCards = (props) => {
  return (
    <>
      <div className='w-full md:w-1/2 group h-full flex overflow-hidden transition-all relative rounded-none hover:rounded-[30px] md:hover:rounded-[50px]'>
        <img
          className='h-full w-full object-cover'
          src={props.image1}
          alt=''
        />

        <div className='absolute opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center top-0 left-0 bg-black/20 h-full w-full'>
          <h2 className='text-sm sm:text-xl md:text-3xl cursor-pointer uppercase font-[font1] border-2 px-3 py-1 md:px-4 rounded-full'>
            View Project
          </h2>
        </div>
      </div>

      <div className='w-full md:w-1/2 group h-full flex overflow-hidden transition-all relative rounded-none hover:rounded-[30px] md:hover:rounded-[50px]'>
        <img
          className='h-full w-full object-cover'
          src={props.image2}
          alt=''
        />

        <div className='absolute opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center top-0 left-0 bg-black/20 h-full w-full'>
          <h2 className='text-sm sm:text-xl md:text-3xl cursor-pointer uppercase font-[font1] border-2 px-3 py-1 md:px-4 rounded-full'>
            View Project
          </h2>
        </div>
      </div>
    </>
  )
}

export default ProjectCards