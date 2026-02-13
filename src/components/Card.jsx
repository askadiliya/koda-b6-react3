function Card({ character }) {
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">
      <img
        src={character.image}
        alt={character.name}
        className="w-full h-40 sm:h-48 md:h-56 object-cover"
      />

      <div className="p-3 sm:p-4 text-white">
        <h2 className="text-base sm:text-lg font-bold truncate">
          {character.name}
        </h2>

        <p className="text-xs sm:text-sm text-gray-300 mt-1">
          Status: <span className="font-semibold">{character.status}</span>
        </p>

        <p className="text-xs sm:text-sm text-gray-300">
          Species: <span className="font-semibold">{character.species}</span>
        </p>
      </div>
    </div>
  );
}

export default Card;
