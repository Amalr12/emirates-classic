export default function Footer () {
    return (
       

<footer className="bg-black text-white px-6 md:px-16 pt-14 pb-6">

  {/* TOP FOOTER */}
  <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">

    {/* LOGO & DESCRIPTION */}
    <div>
      <h2 className="text-2xl font-bold tracking-wide">
        <span className="text-[#c69b50]">◆</span> EMIRATES
        <br />
        <span className="ml-8">CLASSIC</span>
      </h2>

      <p className="text-gray-400 text-sm mt-5 leading-6">
        Turn your business vision into reality.
        We provide professional business solutions
        to help your company grow and succeed.
      </p>

      <div className="flex gap-3 mt-6">
        {["f", "in", "X", "◎"].map((item, index) => (
          <a
            key={index}
            href="#"
            className="w-9 h-9 rounded-full border border-[#c69b50]
            flex items-center justify-center text-[#c69b50]
            hover:bg-[#c69b50] hover:text-black transition cursor-pointer"
          >
            {item}
          </a>
        ))}
      </div>
    </div>

    {/* QUICK LINKS */}
    <div>
      <h3 className="text-lg font-semibold mb-5">
        Quick Links
      </h3>

      <ul className="space-y-3 text-sm text-gray-400">
        <li><a href="#" className="hover:text-[#c69b50] cursor-pointer">Home</a></li>
        <li><a href="#" className="hover:text-[#c69b50] cursor-pointer">About Us</a></li>
        <li><a href="#" className="hover:text-[#c69b50] cursor-pointer">Services</a></li>
        <li><a href="#" className="hover:text-[#c69b50] cursor-pointer">Gallery</a></li>
        <li><a href="#" className="hover:text-[#c69b50] cursor-pointer">Contact</a></li>
      </ul>
    </div>

    {/* OUR SERVICES */}
    <div>
      <h3 className="text-lg font-semibold mb-5">
        Our Services
      </h3>

      <ul className="space-y-3 text-sm text-gray-400">
        <li><a href="#">Business Setup</a></li>
        <li><a href="#">Typing Services</a></li>
        <li><a href="#">Business Consultation</a></li>
        <li><a href="#">Documentation</a></li>
        <li><a href="#">Corporate Services</a></li>
      </ul>
    </div>

    {/* CONTACT DETAILS */}
    <div>
      <h3 className="text-lg font-semibold mb-5">
        Get In Touch
      </h3>

      <div className="space-y-4 text-sm text-gray-400">
        <p>
          <span className="text-[#c69b50]">⌖</span>
          {" "}Dubai, United Arab Emirates
        </p>

        <p>
          <span className="text-[#c69b50]">☎</span>
          {" "}+971 XX XXX XXXX
        </p>

        <p>
          <span className="text-[#c69b50]">✉</span>
          {" "}info@emiratesclassic.com
        </p>
      </div>

      <button className="mt-6 bg-[#c69b50] text-black
        rounded-full px-5 py-2 text-sm font-medium cursor-pointer
        hover:bg-[#e9dfd0] transition">
        Contact Us →
      </button>
    </div>

  </div>

  {/* NEWSLETTER */}
  <div className="border-t border-gray-700 py-8
    flex flex-col md:flex-row justify-between gap-5">

    <div>
      <h3 className="text-lg font-semibold">
        Subscribe to Our Newsletter
      </h3>
      <p className="text-gray-400 text-sm mt-2">
        Get the latest business updates and news.
      </p>
    </div>

    <div className="flex w-full md:w-[400px] h-12">
      <input
        type="email"
        placeholder="Enter your email address"
        className="bg-[#e9dfd0] text-black px-4
        rounded-l-full outline-none w-full text-sm"
      />

      <button className="bg-[#c69b50] text-black
        px-5 rounded-r-full text-sm font-semibold
        hover:bg-white transition cursor-pointer">
        Subscribe
      </button>
    </div>

  </div>

  {/* BOTTOM FOOTER */}
  <div className="border-t border-gray-700 pt-6
    flex flex-col md:flex-row justify-between
    items-center gap-4 text-xs text-gray-400">

    <p>
      © 2026 Emirates Classic. All Rights Reserved.
    </p>

    <div className="flex gap-5">
      <a href="#" className="hover:text-[#c69b50]">
        Privacy Policy
      </a>
      <a href="#" className="hover:text-[#c69b50]">
        Terms & Conditions
      </a>
    </div>

    <p>
      Designed with <span className="text-[#c69b50]">®AmalR</span>
    </p>

  </div>

</footer>

      );
}