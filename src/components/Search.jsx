import { IoSearch } from "react-icons/io5";

const Search = () => {
  return (
    <form>
      <div className="flex items-center gap-4 mb-8">
        <button type="submit" className="bg-[#F2968F] p-3 rounded-full">
          <IoSearch size={35} className="text-white" />
        </button>

        <input
          name="query"
          type="search"
          placeholder="search breeds"
          className="border-[0.08em] text-gray-400 font-medium flex-1 p-4 rounded-full border-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
        />
      </div>
    </form>
  );
};

export default Search;
