import { useEffect, useState } from "react";
import Search from "./components/Search";
import Card from "./components/Card"

function App() {
  const [characters, setCharacters] = useState([]);
  const [inputSearch, setInputSearch] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => setCharacters(data.results));
  }, []);

  function handleSearch() {
    setSearch(inputSearch);
  }

  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="bg-gray-800 px-5">
      <Search
        inputSearch={inputSearch}
        setInputSearch={setInputSearch} 
        onSearch={handleSearch}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
      {filteredCharacters.map((char) => (
        <Card key={char.id} character={char} />
      ))}
    </div>
    </div>
    
  )
}

export default App;
