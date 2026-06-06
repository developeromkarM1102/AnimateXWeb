import React from 'react'
import ProjectCards from '../components/Projects/ProjectCards'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Projects = () => {

  const projects = [
    {
      image1: 'https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960.jpg?w=1280&h=960&s=b5151821a8c0d9603263d7ec827bee9b',
      image2: 'https://k72.ca/images/caseStudies/OKA/OKA_thumbnail.jpg?w=1280&h=960&s=c12c27c9db3c521e4c82a246a8d5c022'
    },
    {
      image1: 'https://k72.ca/images/caseStudies/COUP_FUMANT/CF_thumbnail.jpg?w=1280&h=960&s=c119303a20520c4188aa3f592038fd4c',
      image2: 'https://k72.ca/images/caseStudies/SollioAg/thumbnailimage_SollioAg.jpg?w=1280&h=960&s=3085861fabc3a15e7f8f8a01c07afa4f'
    },
    {
      image1: 'https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960.jpg?w=1280&h=960&s=b5151821a8c0d9603263d7ec827bee9b',
      image2: 'https://k72.ca/images/caseStudies/OKA/OKA_thumbnail.jpg?w=1280&h=960&s=c12c27c9db3c521e4c82a246a8d5c022'
    },
    {
      image1: 'https://k72.ca/images/caseStudies/COUP_FUMANT/CF_thumbnail.jpg?w=1280&h=960&s=c119303a20520c4188aa3f592038fd4c',
      image2: 'https://k72.ca/images/caseStudies/SollioAg/thumbnailimage_SollioAg.jpg?w=1280&h=960&s=3085861fabc3a15e7f8f8a01c07afa4f'
    }
  ]

  useGSAP(() => {
    gsap.utils.toArray('.hero').forEach((card) => {
      gsap.from(card, {
        height: '100px',
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          end: 'top 30%',
          scrub: true,
        }
      })
    })
  })

  return (
    <div className='p-3 sm:p-4'>

      <div className='pt-[20vh] sm:pt-[40vh]'>
        <h2 className='font-[font1] text-black text-[14vw] sm:text-[10vw] md:text-[9vw] uppercase'>
          Projects
        </h2>
      </div>

      <div className='lol'>
        {projects.map((elem, index) => (
          <div
            key={index}
            className='hero w-full h-[700px] md:h-[350px] flex flex-col md:flex-row gap-2 text-white mb-6 md:mb-12'
          >
            <ProjectCards
              image1={elem.image1}
              image2={elem.image2}
            />
          </div>
        ))}
      </div>

    </div>
  )
}

export default Projects