import { FiArrowUpRight } from "react-icons/fi";
import { FaAngleDown } from "react-icons/fa";

import { FaRegCircleUser } from "react-icons/fa6";
export default function Statistics() {
  return (
   <section className="bg-black text-white px-4 sm:px-6 lg:px-16 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-center">

        <div className="min-w-0">
          <h3 className="text-sm sm:text-base text-[#c69b50] font-semibold">Lorem ipsum</h3>
          <p className="text-[10px] sm:text-xs text-gray-400">Lorem ipsum dolor sit amet.</p>
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <button className="border border-[#c69b50] cursor-pointer px-2.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-sm mt-2 min-h-9 sm:min-h-10">
                More info
              </button>
               <button aria-label="More information" className="bg-[#c69b50] w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center cursor-pointer rounded-full text-lg mt-2 shrink-0">
                   <FiArrowUpRight />
              </button>
             
          </div>
        </div>
      

        <div className="min-w-0">
          <h3 className="text-sm sm:text-base text-[#c69b50] font-semibold">Lorem ipsum</h3>
          <p className="text-[10px] sm:text-xs text-gray-400">Lorem ipsum dolor sit amet.</p>
           <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <button className="border border-[#c69b50] cursor-pointer px-2.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-sm mt-2 min-h-9 sm:min-h-10">
                More info
              </button>
               <button aria-label="More information" className="bg-[#c69b50] w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center cursor-pointer rounded-full text-lg mt-2 shrink-0">
                   <FiArrowUpRight />
              </button>
             
          </div>
        </div>

        <div className="bg-[#e9dfd0] text-black rounded-full p-3 min-w-0">
          <p className="text-[10px] sm:text-xs">Professionals</p>
          <h2 className="text-lg sm:text-2xl font-bold">120+</h2>
        </div>
        <div className="flex items-center bg-[#c69b50] cursor-pointer justify-center rounded-full p-3 sm:p-5 gap-1.5 sm:gap-2 min-h-14 min-w-0">
            <FaRegCircleUser className="text-xl sm:text-3xl text-white shrink-0" />
             <button className="text-xs sm:text-base">
           Contact 
           
        </button>
         <FaAngleDown className="text-white cursor-pointer shrink-0" />
        </div>
       
      </section>
  );
}