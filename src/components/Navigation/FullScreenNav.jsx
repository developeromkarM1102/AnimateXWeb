import React from 'react'
import { useNavigate } from 'react-router-dom'

const FullScreenNav = () => {

    const navigate = useNavigate();

    const CloseMenu = () => {
        navigate('/');
    }

    const openProjects = () => {
        navigate('/projects');
    }

    const openAgence = () => {
        navigate('/agence');
    }

    const openContact = () => {
        navigate('/contact');
    }

    const openHome = () => {
        navigate('/');
    }

    return (
        <div
            id="fullScreenNav"
            className="fixed top-0 left-0 w-full h-screen bg-black z-50 flex items-center justify-center text-white overflow-hidden"
        >

            <div onClick={CloseMenu} className="absolute top-2 right-5 text-5xl text-lime-300 cursor-pointer">
                ✕
            </div>

            <div className="relative w-full">

                <div onClick={openProjects} className="Link cursor-pointer py-4 text-center relative overflow-hidden">
                    <h1 className="font-[font1] text-[8vw] uppercase leading-none">
                        Projects
                    </h1>

                    <div className="moveLink absolute text-black bg-green-400 top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden">
                        <div className="flex moveX items-center gap-8 whitespace-nowrap">

                            <h2 className="font-[font1] text-[5vw] uppercase">
                                See all our projects
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />

                            <h2 className="font-[font1] text-[5vw] uppercase">
                                See all our projects
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                            <h2 className="font-[font1] text-[5vw] uppercase">
                                See all our projects
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                            
                            <h2 className="font-[font1] text-[5vw] uppercase">
                                See all our projects
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                        </div>
                    </div>
                </div>

                <div onClick={openAgence} className="Link cursor-pointer py-4 text-center relative overflow-hidden">
                    <h1 className="font-[font1] text-[8vw] uppercase leading-none">
                        Agence
                    </h1>

                    <div className="moveLink absolute text-black bg-amber-300 top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden">
                        <div className="flex moveX items-center gap-8 whitespace-nowrap">

                            <h2 className="font-[font1] text-[5vw] uppercase">
                                please visit our agence
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />

                            <h2 className="font-[font1] text-[5vw] uppercase">
                                please visit our agence
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                            <h2 className="font-[font1] text-[5vw] uppercase">
                                please visit our agence
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                            
                            <h2 className="font-[font1] text-[5vw] uppercase">
                                please visit our agence
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                        </div>
                    </div>
                </div>

                <div onClick={openContact} className="Link cursor-pointer py-4 text-center relative overflow-hidden">
                    <h1 className="font-[font1] text-[8vw] uppercase leading-none">
                        Contact
                    </h1>

                    <div className="moveLink absolute text-black bg-orange-400 top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden">
                        <div className="flex moveX items-center gap-8 whitespace-nowrap">

                            <h2 className="font-[font1] text-[5vw] uppercase">
                                Lets Connect
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />

                            <h2 className="font-[font1] text-[5vw] uppercase">
                                Lets Connect
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                            <h2 className="font-[font1] text-[5vw] uppercase">
                                Lets Connect
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                            
                            <h2 className="font-[font1] text-[5vw] uppercase">
                                Lets Connect
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                        </div>
                    </div>
                </div>

                <div onClick={openHome} className="Link cursor-pointer py-4 text-center relative overflow-hidden">
                    <h1 className="font-[font1] text-[8vw] uppercase leading-none">
                        Home
                    </h1>

                    <div className="moveLink absolute text-black bg-pink-400 top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden">
                        <div className="flex moveX items-center gap-8 whitespace-nowrap">

                            <h2 className="font-[font1] text-[5vw] uppercase">
                                Expore our blog
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />

                            <h2 className="font-[font1] text-[5vw] uppercase">
                                Explore our blog
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                            <h2 className="font-[font1] text-[5vw] uppercase">
                                Explore our blog
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                            
                            <h2 className="font-[font1] text-[5vw] uppercase">
                                Explore our blog
                            </h2>

                            <img
                                className="w-[9.5vw] h-20 object-cover rounded-full"
                                src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=874&auto=format&fit=crop"
                                alt=""
                            />
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default FullScreenNav