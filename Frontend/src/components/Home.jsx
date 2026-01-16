import React from 'react'
import HeroSection from './HeroSection'
import Navbar from './Navbar'
import Category from './Category'
import SecondHeroSection from './SecondHeroSection'

function Home() {
  return (
    <div>
        <HeroSection/>
        <Category/>
        <SecondHeroSection/>
        <Category/>
    </div>
  )
}

export default Home