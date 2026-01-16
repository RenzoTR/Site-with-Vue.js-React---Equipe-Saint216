import React from 'react'
import about from '../assets/about.jpg'
import { Circle, Target, Sparkles, Heart, CirclePlay, Code, Palette, Users, Zap, TriangleIcon, SquareIcon, CircleIcon } from 'lucide-react';

const About = () => {
  return (
    <section id='about' className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-purple-50 py-12 px-4 sm:py-16 md:py-20 md:px-12 lg:px-20 flex flex-col lg:flex-row items-center justify-between">
        <div className="flex-1 w-full lg:mr-8 xl:mr-12 relative order-2 lg:order-1 mt-10 lg:mt-0">
            <div
            className="w-full max-w-md mx-auto lg:max-w-lg xl:max-w-xl h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[500px] overflow-hidden shadow-lg md:shadow-xl relative z-10 -rotate-2 rounded-[40%_60%_70%_30%/40%_50%_60%_60%] hover:rotate-0 transition-transform duration-700"
            data-aos='fade-right'
            data-aos-delay='200'
            >
                <img src={about} alt="About" 
                className='object-cover w-full h-full transform hover:scale-110 transition-transform duration-700'/>
            </div>
        <div className="hidden md:block absolute border-2 border-purple-500 -bottom-4 -right-4 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full z-0"
        data-aos='zoom-in'
        data-aos-delay='500'></div>
        <div className="hidden md:block absolute border-2 border-pink-500 -top-4 -right-4 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full z-0"
        data-aos='zoom-in'
        data-aos-delay='600'></div> 
        </div>
        <div className="flex-1 w-full max-w-2xl mx-auto lg:mx-0 space-y-6 md:space-y-8 relative z-20 order-1 lg:order-2">
            <div className="mb-6 md:mb-8" data-aos='fade-left'>
                <h2 className='text-3xl sm:text-4xl md:text-5xl text-gray-900 text-center lg:text-left'>
                    Habilities{''}
            <span className="font-bold text-black block lg:inline">
                Overview<span className='text-purple-500'>.</span>
            </span>
                </h2>
            <div className="flex gap-3 mt-4 justify-center lg:justify-start">
                <CircleIcon className="ml-4 w-10 h-10 text-purple-500" />
                <TriangleIcon className="w-10 h-10 text-pink-500" />
                <SquareIcon className="w-10 h-10 text-gray-900" />
            </div>
        </div>
        <p className="text-base sm:text-lg text-gray-700 leading-relaxed text-center lg:text-left"
        data-aos='fade-left'
        data-aos-delay='100'
        >
            Da criação de WebPages com back-end integrado, à telas e paineis customizados, as competências da equipe <span className="text-pink-600">216</span> são amplas: com o desbravamento em tempo integral de novas tecnologias com MachineLearning, a especialização nas mais diversas áreas se tornou uma realidade: <span className="font-semibold text-purple-600">Não existem limites</span><span className="text-pink-500">.</span>

        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 
        md:gap-6 mt-8 md:mt-10"
        data-aos='fade-up'
        data-aos-delay='200'
        >
         <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border border-gray-100 shadow-md md:shadow-lg transition-all hover:shadow-xl">
            <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-lg bg-purple-100 mb-3 md:mb-4">
                <Users className='text-purple-600 w-5 h-5 md:w-6 md:h-6'/>  
            </div>
            <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2">
                Time Especializado
            </h3>
            <p className="text-gray-600 text-xs md:text-sm">
                Equipe com profissionais integrados à novas tecnologias do mercado, sempre buscando aprimoramento
            </p>
         </div>
         <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border border-gray-100 shadow-md md:shadow-lg transition-all hover:shadow-xl">
            <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-lg bg-pink-100 mb-3 md:mb-4">
                <Target className='text-pink-600 w-5 h-5 md:w-6 md:h-6'/>  
            </div>
            <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2">
                Nosso Objetivo
            </h3>
            <p className="text-gray-600 text-xs md:text-sm">
                Entregar tudo que as diversas multifacetas da Inteligência Artificial tem à oferecer, do back ao front-end
            </p>
         </div>
        </div>
        </div>
        
    </section>
  )
}

export default About
