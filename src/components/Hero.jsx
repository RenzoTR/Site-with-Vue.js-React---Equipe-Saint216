import React from 'react'
import { Circle, Sparkles, Heart, CirclePlay, Code, Palette, Zap, TriangleIcon, SquareIcon, CircleIcon } from 'lucide-react';
import hero from '../assets/hero2.jpg'

const Hero = () => {
  return (
    <div>
        <section className="relative mt-10 overflow-hidden bg-gray-50 py-12 px-4 sm:px-6 md:px-8 lg:py-16 lg:px-20 flex flex-col lg:flex-row items-center justify-between">
            <div
            className="flex-1 lg:ml-28 w-full max-w-xl space-y-6 relative z-20">
                <h2 
                className="text-5xl sm:text-5xl text-gray-900 text-center lg:text-left mt-10"
                data-aos='fade-right'>
                    MultiStackAi{"  "}
                    <span className="font-bold text-black lg:inline">
                        Developer
                    </span>
                </h2>
                <div 
                data-aos='fade-right'
                data-aos-delay='100'
                className="flex gap-3 mt-4 justify-center lg:justify-start">
                    <CircleIcon className="ml-4 w-10 h-10 text-purple-500" />
                    <TriangleIcon className="w-10 h-10 text-pink-500" />
                    <SquareIcon className="w-10 h-10 text-gray-900" />
                </div>
                <div 
                data-aos='zoom-in'
                data-aos-delay='200'
                className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-48 items-center lg:items-start">
                    <div className="bg-white w-72 rounded-3xl p-6 border border-gray-100 shadow-xl lg:shadow-2xl transition">
                        <div className="ml-4 w-10 h-10 flex items-center justify-center rounded-lg bg-purple-100 mb-4">
                            <span className="text-purple-600 w-6 h-6">
                                <Sparkles className="text-purple-600 w-6 h-6" />
                            </span>
                        </div>
                        <h3 className="ml-4 text-lg font-semibold text-gray-800">
                            Construção de Sites em Tempo Recorde
                        </h3>
                        <p className="ml-4 text-gray-500 text-sm mt-2"> 
                            Gere sites completos 
                        </p>

                    </div>


                    <div className="bg-white w-72 rounded-3xl p-6 border border-gray-100 shadow-xl lg:shadow-2xl transition">
                        <div className="ml-4 w-10 h-10 flex items-center justify-center rounded-lg bg-pink-100 mb-4">
                            <span className="text-purple-600 w-6 h-6">
                                <CirclePlay className="text-pink-600 w-6 h-6" />
                            </span>
                        </div>
                        <h3 className="ml-4 text-lg font-semibold text-gray-800">
                            Código clean e acessoria 24/7
                        </h3>
                        <p className="ml-4 text-gray-500 text-sm mt-2"> 
                            Atendimento personalizado 
                        </p>

                    </div>
                </div>
            </div>
            <div 
            data-aos='zoom-in'
            data-aos-delay='300'
            className='flex-1 mt-12 lg:mt-0 lg:ml-12 relative w-full flex justify-center'>
                <div 
                data-aos='fade-left'
                data-aos-delay='400'
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[600px] lg:h-[500px] overflow-hidden border-8 border-white shadow-lg lg:shadow-lg rounded-[60%_40%_30%_60%/60%_30%_70%_30%] relative z-10">
                    <img src={hero}
                    alt="Hero"
                    className='object-cover w-full h-full' />
                </div>

            </div>

        </section>
    </div>
  )
}

export default Hero
