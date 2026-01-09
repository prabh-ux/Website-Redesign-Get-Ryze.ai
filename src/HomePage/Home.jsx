import React from 'react'
import Hero from './components/Hero'
import BrandsScroller from './components/BrandsScroller'
import Features from './components/Features'
import Testimonials from './components/Testimonials'

const Home = () => {
    return (
        <div className=' space-y-5'>
            <Hero />
            <Features/>
            <BrandsScroller />
            <Testimonials/>
            
        </div>
    )
}

export default Home