import { FiArrowUpRight } from "react-icons/fi";
export default function HomeHero() {
  return (
   <section className="relative min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
          className="absolute inset-0 w-full h-full object-cover"
          alt="City buildings"
        />

        <div className="absolute inset-0 bg-[#e9dfd0]/65"></div>

        <div className="relative z-10 px-4 sm:px-8 lg:px-16 py-6 sm:py-8 lg:py-10">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center text-black gap-2 sm:gap-3">
            <img className="h-16 w-16 sm:h-24 sm:w-24 lg:h-[150px] lg:w-[150px] object-contain" src="/EMIRATES CLASSIC LOGO.png" alt="Emirates Classic logo" />
     <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold leading-tight">
               EMIRATES <br /> CLASSIC
            </h2>
            </div>
           

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <button className="bg-black cursor-pointer text-[#c69b50] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm min-h-10">
                Let's get started
              </button>
              <button aria-label="Get started" className="bg-black cursor-pointer text-[#c69b50] px-4 sm:px-5 py-2 rounded-full text-sm min-h-10 min-w-10">
                <FiArrowUpRight />
              </button>
              <button className="border cursor-pointer border-black px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm min-h-10">
                More info
              </button>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-12 max-w-lg">
            <h1 className="text-3xl sm:text-4xl md:text-5xl leading-tight">
              Turn Your <b>Business</b>
              <br />
              Vision Into <b>Reality</b>
            </h1>

            <p className="text-xs sm:text-sm mt-4 max-w-xs sm:max-w-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.
            </p>
          </div>
        </div>
      </section>

  );
}