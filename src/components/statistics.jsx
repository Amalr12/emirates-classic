import { FiArrowUpRight } from "react-icons/fi";
import { FaAngleDown } from "react-icons/fa";

import { FaRegCircleUser } from "react-icons/fa6";
export default function Statistics() {
  return (
   <section className="bg-black text-white px-6 md:px-16 py-5 grid grid-cols-2 md:grid-cols-4 gap-5 items-center">

        <div>
          <h3 className="text-[#c69b50] font-semibold">Lorem ipsum</h3>
          <p className="text-xs text-gray-400">Lorem ipsum dolor sit amet.</p>
          <div className="flex items-center gap-2 mt-2">
            <button className="border border-[#c69b50] cursor-pointer px-5 py-1 rounded-full text-sm mt-2">
                More info
              </button>
               <button className="bg-[#c69b50] px-5 py-1 cursor-pointer rounded-full text-lg mt-2">
                   <FiArrowUpRight />
              </button>
             
          </div>
        </div>
      

        <div>
          <h3 className="text-[#c69b50] font-semibold">Lorem ipsum</h3>
          <p className="text-xs text-gray-400">Lorem ipsum dolor sit amet.</p>
           <div className="flex items-center gap-2 mt-2">
            <button className="border border-[#c69b50] cursor-pointer px-5 py-1 rounded-full text-sm mt-2">
                More info
              </button>
               <button className="bg-[#c69b50] px-5 py-1 cursor-pointer rounded-full text-lg mt-2">
                   <FiArrowUpRight />
              </button>
             
          </div>
        </div>

        <div className="bg-[#e9dfd0] text-black rounded-full p-3">
          <p className="text-xs">Professionals</p>
          <h2 className="text-xl font-bold">120+</h2>
        </div>
        <div className="flex items-center bg-[#c69b50] cursor-pointer justify-center rounded-full p-5  gap-2">
            <FaRegCircleUser className="text-3xl text-white" />
             <button className="">
           Contact 
           
        </button>
         <FaAngleDown className="text-white cursor-pointer" />
        </div>
       
      </section>
  );
}