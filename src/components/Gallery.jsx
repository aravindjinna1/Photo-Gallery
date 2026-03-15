import { useState, useReducer, useCallback, useMemo } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouritesReducer, loadFavourites, ACTIONS } from "../reducers/favouritesReducer";
import PhotoCard from "./PhotoCard";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";

function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [favourites, dispatch] = useReducer(favouritesReducer, [], loadFavourites);

  const [query, setQuery] = useState("");


  const handleSearchChange = useCallback((e) => {
    setQuery(e.target.value);
  }, []);


  const handleToggleFavourite = useCallback((id) => {
    dispatch({ type: ACTIONS.TOGGLE_FAVOURITE, payload: id });
  }, []);


  const filteredPhotos = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return photos;
    return photos.filter((p) =>
      p.author.toLowerCase().includes(trimmed)
    );
  }, [photos, query]);

  const favouritesCount = favourites.length;

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
 
      <header className="sticky top-0 z-20 bg-[#0f0f0f]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-3 flex-1">
            
            <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                className="w-4 h-4 text-rose-400">
                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
              </svg>
            </div>
            <h1 className="font-display text-xl font-semibold tracking-tight text-white">
              Photo Gallery
            </h1>
            {favouritesCount > 0 && (
              <span className="text-xs font-medium bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded-full">
                {favouritesCount} saved
              </span>
            )}
          </div>

          <div className="relative w-full sm:w-72">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"
              className="w-4 h-4 text-white/30 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={handleSearchChange}
              placeholder="Search by author…"
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-rose-500/50 focus:bg-white/8 transition-all font-body"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <>
            <p className="text-white/30 text-xs mb-5 font-body tracking-wide">
              {filteredPhotos.length === photos.length
                ? `${photos.length} photos`
                : `${filteredPhotos.length} of ${photos.length} photos`}
              {query && ` matching "${query}"`}
            </p>

            {filteredPhotos.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 gap-2">
                <p className="text-white/40 font-body">No photos match that search.</p>
                <button
                  onClick={() => setQuery("")}
                  className="text-rose-400 text-sm underline hover:no-underline font-body"
                >
                  Clear search
                </button>
              </div>
            ) : (
           
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredPhotos.map((photo) => (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    isFavourite={favourites.includes(photo.id)}
                    onToggle={handleToggleFavourite}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default Gallery;
