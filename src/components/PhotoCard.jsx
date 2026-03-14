function PhotoCard({ photo, favoriteIds, dispatch }) {
  const isFavorite = favoriteIds.has(String(photo.id));

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 hover:-translate-y-1">
      <img
        src={`https://picsum.photos/id/${photo.id}/400/300`}
        loading="lazy"
        alt={photo.author}
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex justify-between items-center">
        <p className="font-medium text-gray-700 truncate">{photo.author}</p>

        <button
          aria-label="Toggle favorite"
          title="Toggle favorite"
          onClick={() =>
            dispatch({
              type: "TOGGLE_FAVORITE",
              payload: photo,
            })
          }
          className={`text-3xl transition-all duration-200 ${
            isFavorite
              ? "text-red-500 scale-110"
              : "text-gray-500 hover:text-red-400"
          }`}
        >
          {isFavorite ? "❤" : "♡"}
        </button>
      </div>
    </div>
  );
}

export default PhotoCard;
