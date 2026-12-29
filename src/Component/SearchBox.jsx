import locationIcon from "../assets/icons/Slocation.png";
import homeIcon from "../assets/icons/home.png";
import priceIcon from "../assets/icons/price.png";

function SearchBox() {
  return (
    <div className="bg-[#DEC9BB] rounded-2xl flex items-center gap-4 px-6 py-8 w-full shadow-md">

      {/* Location */}
      <div className="flex-1 flex items-center justify-between bg-white rounded-xl px-5 py-3.5 cursor-pointer">
        <span className="text-[#2B1B12] text-sm font-medium">Location</span>
        <img src={locationIcon} alt="location" className="w-5 h-5 object-contain" />
      </div>

      {/* Type */}
      <div className="flex-1 flex items-center justify-between bg-white rounded-xl px-5 py-3.5 cursor-pointer">
        <span className="text-[#2B1B12] text-sm font-medium">Type</span>
        <img src={homeIcon} alt="type" className="w-5 h-5 object-contain" />
      </div>

      {/* Price Range */}
      <div className="flex-1 flex items-center justify-between bg-white rounded-xl px-5 py-3.5 cursor-pointer">
        <span className="text-[#2B1B12] text-sm font-medium">Price Range</span>
        <img src={priceIcon} alt="price" className="w-5 h-5 object-contain" />
      </div>

      {/* Button */}
      <button className="bg-[#2B1B12] text-white text-sm font-semibold px-8 py-3.5 rounded-xl whitespace-nowrap">
        Sign up
      </button>

    </div>
  );
}

export default SearchBox;
