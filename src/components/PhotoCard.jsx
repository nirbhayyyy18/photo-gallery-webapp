function PhotoCard({ photo, dispatch, favourites }) {
  const isFav = favourites.includes(photo.id);

  return (
    <div className="rounded bg-white p-2 shadow">
      <img
        src={photo.download_url}
        alt={photo.author}
        className="h-48 w-full rounded object-cover"
      />

      <div className="mt-2 flex justify-between">
        <p>{photo.author}</p>

        <button
          type="button"
          aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
          className={`rounded-full p-1 transition-colors ${
            isFav ? "text-red-500" : "text-slate-400 hover:text-red-500"
          }`}
          onClick={() =>
            dispatch({
              type: "TOGGLE_FAV",
              payload: photo.id,
            })
          }
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill={isFav ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 21s-6.716-4.35-9.192-8.083C.737 9.81 1.593 5.25 5.7 4.217c2.3-.578 4.38.466 5.3 2.2.92-1.734 3-2.778 5.3-2.2 4.107 1.033 4.963 5.593 2.892 8.7C18.716 16.65 12 21 12 21Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default PhotoCard;
