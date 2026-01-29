function Search({ inputSearch, setInputSearch, onSearch }) {
  return (
    <div className="flex justify-center gap-3 w-full p-5">
      <input
        type="text"
        placeholder="Search character..."
        value={inputSearch}
        onChange={(e) => setInputSearch(e.target.value)}
        className="w-full md:w-1/2 p-3 rounded-lg text-white border focus:outline-none focus:ring-2 focus:ring-green-400"
      />

      <button
        onClick={onSearch}
        className="px-5 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg"
      >
        Search
      </button>
    </div>
  );
}

export default Search;
