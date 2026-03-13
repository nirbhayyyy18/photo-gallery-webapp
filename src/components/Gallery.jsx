import { useState, useMemo, useCallback, useReducer, useEffect } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import SearchBar from "./SearchBar";
import PhotoCard from "./PhotoCard";
import { favouriteReducer } from "../reducer/favouriteReducer";

function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const initialState = JSON.parse(localStorage.getItem("favourites")) || [];

  const [favourites, dispatch] = useReducer(favouriteReducer, initialState);

  useEffect(() => {

    localStorage.setItem("favourites", JSON.stringify(favourites));

  }, [favourites]);

  const handleSearch = useCallback((value) => {

    setSearch(value);

  }, []);

  const filteredPhotos = useMemo(() => {

    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );

  }, [photos, search]);

  if (loading) {
    return (
      <div className="mt-10 flex flex-col items-center justify-center gap-4">
        <div
          className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900"
          aria-hidden="true"
        />
        <p className="text-center text-xl text-slate-700">Loading photos...</p>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500 mt-10">{error}</p>;
  }

  return (

    <div className="p-6">

      <SearchBar search={search} setSearch={handleSearch} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

        {filteredPhotos.map((photo) => (

          <PhotoCard
            key={photo.id}
            photo={photo}
            dispatch={dispatch}
            favourites={favourites}
          />

        ))}

      </div>

    </div>
  );
}

export default Gallery;
