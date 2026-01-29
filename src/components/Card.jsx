function Card({ character }) {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
      <img src={character.image} alt={character.name} className="w-full"/>
      <div className="p-4 text-white">
        <h2 className="text-lg font-bold">{character.name}</h2>
        <p className="text-sm">Status: {character.status}</p>
        <p className="text-sm">Species: {character.species}</p>
      </div>
    </div>
  );
}

export default Card;
