import { MovieTag } from "./movie-tag";

export function MovieCard({ id, title, synopsis, tags, distance }) {
  const omdbKey = import.meta.env.VITE_OMDB_API_KEY

  return (
    <div className="border border-zinc-700 rounded-md w-full p-5 space-y-5">
      <div className="flex gap-4">
        <img className="h-56 rounded-sm" src={`https://img.omdbapi.com/?apikey=${omdbKey}&i=${id}`} alt={title} />

        <div className="space-y-2">
          <h3 className="text-lg font-semibold">
            <a href={`https://www.imdb.com/title/${id}`} target="_blank">{title}</a>
          </h3>

          <p className="text-sm text-zinc-300 max-h-46 overflow-y-auto">{synopsis}</p>
        </div>
      </div>

      <progress className="w-full h-2 progress-bar" value={distance} max={1} />

      <div className="flex justify-center gap-3 flex-wrap">
        {tags.map(tag => (
          <MovieTag key={tag} tag={tag} />
        ))}
      </div>
    </div>
  )
}