import { FiArrowUpRight } from "react-icons/fi";

export default function About() {
  return (
   <section className="px-4 sm:px-6 lg:px-16 py-10 sm:py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 bg-[#e9dfd0]">

        <div className="min-w-0">
          <span className="border border-black rounded-full px-4 py-2 text-xs">
            Who we are
          </span>

          <h2 className="text-2xl sm:text-3xl mt-5 sm:mt-6 leading-tight">
            Turn Your <b>Business</b>
            <br className="hidden sm:block" />
            Vision Into <b>Reality</b>
          </h2>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4">
              <button className="bg-black cursor-pointer text-[#c69b50] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm min-h-10">
                Learn More
              </button>
              <button aria-label="Learn more" className="bg-black cursor-pointer text-[#c69b50] w-10 h-10 inline-flex items-center justify-center rounded-full text-sm shrink-0">
                <FiArrowUpRight />
              </button>
              <button className="border cursor-pointer border-black px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm min-h-10">
                Gallery
              </button>
            </div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-semibold mb-4">
            <span className="underline cursor-pointer hover:text-[#c69b50]">01</span>
            <span className="underline cursor-pointer hover:text-[#c69b50]">02</span>
            <span className="underline cursor-pointer hover:text-[#c69b50]">03</span>
          </div>

          <p className="text-[13px] sm:text-sm leading-6 text-gray-700">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Sed, nisi adipisci non numquam incidunt ut
            laoreet dolore magna aliquam erat volutpat.
            Ut enim ad minim veniam, quis nostrud exercitation.
          </p>
        </div>
      </section>
  );
}