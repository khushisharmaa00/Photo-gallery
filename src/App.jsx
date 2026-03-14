import React, {
  useState,
  useReducer,
  useMemo,
  useCallback,
  useEffect,
} from "react";
import { useFetchPhotos } from "./hooks/useFetchPhotos";
import { favoritesReducer } from "./reducer/favoritesReducer";
import SkeletonCard from "./components/SkeletonCard";
import PhotoCard from "./components/PhotoCard";

function App() {
  const { photos, loading, error } = useFetchPhotos(
    "https://picsum.photos/v2/list?limit=30",
  );

  const [favorites, dispatch] = useReducer(favoritesReducer, [], () => {
    try {
      const stored = localStorage.getItem("celebrare-favs");

      if (!stored) return [];

      const parsed = JSON.parse(stored);

      if (!Array.isArray(parsed)) return [];

      return parsed;
    } catch {
      return [];
    }
  });
  const favoriteIds = useMemo(() => {
    return new Set(favorites.map((f) => String(f?.id)));
  }, [favorites]);
  const [search, setSearch] = useState("");

  // Requirement 7: useMemo for filtering
  const filteredPhotos = useMemo(() => {
    return photos.filter((p) =>
      p.author.toLowerCase().includes(search.toLowerCase()),
    );
  }, [photos, search]);

  useEffect(() => {
    localStorage.setItem("celebrare-favs", JSON.stringify(favorites));
  }, [favorites]);
  // Requirement 7: useCallback for search handler
  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  if (error)
    return <div className="text-red-500 text-center mt-10">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl tracking-tight font-bold text-center mb-8 text-indigo-600">
        Celebrare Gallery
      </h1>

      {/* Search Input */}
      <div className="max-w-xl mx-auto mb-10 transition focus:scale-[1.02]">
        <input
          type="text"
          placeholder="Search by author..."
          className="w-full p-3 border border-gray-500 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none"
          value={search}
          onChange={handleSearch}
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPhotos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              favoriteIds={favoriteIds}
              dispatch={dispatch}
            />
          ))}
          {filteredPhotos.length === 0 && (
            <p className="text-center text-gray-500 col-span-4">
              No photos found for "{search}"
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
