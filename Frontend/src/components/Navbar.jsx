import React from "react";
import { Facebook, Youtube, Instagram } from "lucide-react";
import Logo from '../assets/logo.png'

function Navbar(){
  return (
    <div className="w-full">
      <div className="bg-[#f7efe9] text-sm text-purple-900 font-light px-8 py-2 flex justify-between items-center">
        <p>Welcome to Wonky online eCommerce store.</p>

        <div className="flex items-center gap-3">
          <span className="font-bold">Follow us:</span>
          <Facebook size={16} className="cursor-pointer" />
          <Youtube size={16} className="cursor-pointer" />
          <Instagram size={16} className="cursor-pointer" />
        </div>
      </div>

      <div className="bg-[#f7efe9] px-8 py-4 flex items-center gap-6">
        <img src={Logo} alt="Logo" className="w-10 h-10 " /> 

        <div className="flex-1 max-w-md justify-between">
          <input
          
            type="text"
            placeholder="Search here"
            className="w-full px-4 py-2 bg-white rounded-md outline-none border border-gray-200"
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
