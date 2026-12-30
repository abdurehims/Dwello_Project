import house from "../assets/images/heroImage.png";
import SearchBox from "./SearchBox";

function Hero() {
  return (
    <section className="bg-[#FAF4EE] relative pb-20">

      {/* Hero row: text left, image right */}
      <div className="max-w-6xl mx-auto px-10 pt-20 pb-32 flex items-center justify-between relative">

        {/* Left text — takes ~38% */}
        <div className="flex flex-col z-10 w-[38%]">
          <h1 className="text-[#2B1B12] text-6xl font-extrabold leading-tight tracking-tight">
            Find Your
            <br />
            Dream Home
          </h1>

          <p className="mt-5 text-[#6B5347] text-sm leading-6 max-w-[260px]">
            Explore our curated selection of exquisite
            properties meticulously tailored to your
            unique dream home vision
          </p>

          <button className="mt-10 w-fit bg-[#2B1B12] text-white text-[15px] font-semibold px-8 py-3.5 rounded-xl">
            Sign up
          </button>
        </div>

        {/* Right image — takes ~62%, positioned absolutely to bleed right */}
        <div className="absolute right-[-40px] top-0 bottom-0 w-[93%]">
          <img
            src={house}
            alt="Modern luxury home"
            className="w-full h-full object-contain object-right-bottom scale-[1.3] origin-bottom-right mt-16"
          />
        </div>

      </div>

      {/* Search box floats over bottom of hero */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-4xl px-10 z-20">
        <SearchBox />
      </div>

    </section>
  );
}

export default Hero;
