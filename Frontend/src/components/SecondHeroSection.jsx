import react from 'react'
import Hero from '../assets/SecondHero.png'

function  SecondHeroSection(){
  return (
    <div className="  flex flex-col  items-center justify-between">
      
     
      <img src={Hero} alt="Hero" className="w-700 h-90 mt-6 md:mt-0"/>
    </div>
  );
};

export default SecondHeroSection;
