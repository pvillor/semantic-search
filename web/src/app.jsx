import { useState } from "react";

import { MovieCard } from "./components/movie-card";
import { useChroma } from "./db/init";
import { useQuery } from "./db/query";
import { ErrorIndicator } from "./components/error-indicator";

// const CHROMA_COLLECTION_NAME = 'movies'
const CHROMA_COLLECTION_NAME = 'movies-gemini'

export function App() {
  const [movies, setMovies] = useState([])
  const [query, setQuery] = useState('')
  const [error, setError] = useState(null)
  const [collection] = useChroma(CHROMA_COLLECTION_NAME)

  async function handleQueryDatabase(event) {
    event.preventDefault()

    // try {
      const moviesResponse = await useQuery(collection, query)

      setMovies(moviesResponse)
    // } catch (error) {
    //   setError(error.message)
    // }
  }

  return (
    <main className="h-screen flex flex-col justify-center items-center gap-8 py-10 px-4">
      <h1 className="font-bold text-2xl">Movie Recommender</h1>

      <form className="flex flex-col items-center gap-4">
        <textarea
          className="bg-zinc-950 focus:outline-1 focus:outline-purple-900 rounded-lg p-3 min-w-xl" 
          value={query}
          onChange={event => setQuery(event.target.value)}
        />

        <button 
          className="bg-purple-900 px-5 py-2 rounded-lg cursor-pointer hover:bg-purple-950"
          onClick={handleQueryDatabase}
        >
          Submit
        </button>
      </form>

      {error !== null && (
        <ErrorIndicator
          message={error}
        />
      )}

      <div className="flex-1 flex flex-col gap-1.25 w-xl max-h-full overflow-y-auto">
        {movies.map(movie => (
          <MovieCard key={movie.title} {...movie} />
        ))}
      </div>
    </main>
  )
}
