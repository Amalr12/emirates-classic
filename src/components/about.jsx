import { FiArrowUpRight } from "react-icons/fi";

export default function About() {
  return (
   <section className="px-6 md:px-16 py-16 grid md:grid-cols-2 gap-10 bg-[#e9dfd0]">

        <div>
          <span className="border border-black rounded-full px-4 py-2 text-xs">
            Who we are
          </span>

          <h2 className="text-3xl mt-6">
            Turn Your <b>Business</b>
            <br />
            Vision Into <b>Reality</b>
          </h2>

          <div className="flex gap-3 mt-2">
              <button className="bg-black  cursor-pointer text-[#c69b50] px-5 py-2 rounded-full text-sm">
                Learn More
              </button>
              <button className="bg-black cursor-pointer  text-[#c69b50] px-5 py-2 rounded-full text-sm ">
                <FiArrowUpRight />
              </button>
              <button className="border cursor-pointer border-black px-5 py-2 rounded-full text-sm">
                Gallery
              </button>
            </div>
        </div>

        <div>
          <div className="flex gap-4 text-sm font-semibold mb-4">
            <span className="underline cursor-pointer hover:text-[#c69b50]">01</span>
            <span className="underline cursor-pointer hover:text-[#c69b50]">02</span>
            <span className="underline cursor-pointer hover:text-[#c69b50]">03</span>
          </div>

          <p className="text-sm leading-6 text-gray-700">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Sed, nisi adipisci non numquam incidunt ut
            laoreet dolore magna aliquam erat volutpat.
            Ut enim ad minim veniam, quis nostrud exercitation.
          </p>
        </div>
      </section>
  );
}