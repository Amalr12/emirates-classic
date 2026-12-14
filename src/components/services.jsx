import { FiArrowUpRight } from "react-icons/fi";
export default function Services() {
  return (
  <section className="px-4 sm:px-6 md:px-16 py-10 sm:py-14 bg-[#e9dfd0]">

        <span className="border border-black rounded-full px-4 py-2 text-xs">
          Services
        </span>

        <div className="flex flex-col gap-5 mt-5 mb-8 sm:flex-row sm:justify-between sm:items-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
            Turn Your <b>Business</b>
            <br className="hidden sm:block" />
            Vision Into Reality
          </h2>

         <div className="flex w-full sm:w-auto sm:justify-end gap-2">
             <button className="flex-1 sm:flex-none bg-black text-white cursor-pointer rounded-full px-5 py-2 min-h-10 text-sm">
               Learn More 
             </button>
              <button aria-label="Learn more" className="shrink-0 bg-black text-white cursor-pointer rounded-full w-10 h-10 inline-flex items-center justify-center text-lg">
                ↗
             </button>
         </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">

          <div className="bg-black text-white rounded-xl p-2">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902"
              className="w-full h-44 object-cover rounded-lg"
              alt="Business meeting"
            />

            <div className="p-3 flex justify-between items-center gap-4">
             <div>
                 <h3 className="font-semibold">Business Setup</h3>
                 <p className="text-xs text-gray-400 mt-2">
                   Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                 </p>
             </div>
              <button className=" bg-[#c69b50] text-white font-bold cursor-pointer rounded-full px-5 py-2 text-lg">
                   <FiArrowUpRight />
                </button>
            </div>
           
          </div>

          <div className="bg-black text-white rounded-xl p-2">
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72"
              className="w-full h-44 object-cover rounded-lg"
              alt="Business consultation"
            />

             <div className="p-3 flex justify-between items-center gap-4">
             <div>
                 <h3 className="font-semibold">Typing Service</h3>
                 <p className="text-xs text-gray-400 mt-2">
                   Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                 </p>
             </div>
              <button className=" bg-[#c69b50] text-white cursor-pointer font-bold rounded-full px-5 py-2 text-lg">
                   <FiArrowUpRight />
                </button>
            </div>
          </div>

          <div className="bg-black text-white rounded-xl p-2">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
              className="w-full h-44 object-cover rounded-lg"
              alt="Office services"
            />

            <div className="p-3 flex justify-between items-center gap-4">
             <div>
                 <h3 className="font-semibold">Business Setup</h3>
                 <p className="text-xs text-gray-400 mt-2">
                   Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                 </p>
             </div>
              <button className=" bg-[#c69b50] cursor-pointer text-white font-bold rounded-full px-5 py-2 text-lg">
                   <FiArrowUpRight />
                </button>
            </div>
          </div>

        </div>
      </section>
  );
}