import react from 'react'
import Hero from '../assets/Hero.png'

function  HeroSection(){
  return (
    <div className=" flex flex-col items-center justify-center m-2">
      
      <img src={Hero} alt="Hero" className="w-300 h-90 mt-6 md:mt-0"/>
    </div>
  );
};

export default HeroSection;
