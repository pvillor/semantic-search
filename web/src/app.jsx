import { useEffect, useState } from "react";
import { ChromaClient } from 'chromadb'

import { MovieCard } from "./components/movie-card";

export function App() {
  const [chromaCollection, setChromaCollection] = useState(null)
  const [movies, setMovies] = useState([])
  const [query, setQuery] = useState("")

  async function handleQueryDatabase(event) {
    event.preventDefault()
    const response =  await chromaCollection.query({
      queryTexts: [query],
    })

    const distances = response['distances'][0].map(distance => ((1 - distance) + 1) / 2)

    setMovies([])

    for (let i = 0; i < response['ids'].length; i++) {
      setMovies(preMovies => [
        ...preMovies,
        {
          id: response.ids[0][i],
          distance: distances[i],
          title: response.metadatas[0][i].title,
          synopsis: response.metadatas[0][i].synopsis,
          tags: response.metadatas[0][i].tags.split(", ")
        }
      ])
    }
  }
  
  useEffect(() => {
    const initializeChroma = async () => {
      const chromaClient = new ChromaClient()
      const collection = await chromaClient.getOrCreateCollection({ name: 'movies', space: 'cosine' })

      setChromaCollection(collection)
    }

    initializeChroma()
  }, [])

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

      <div className="flex-1 flex flex-col gap-1.25 w-xl max-h-full overflow-y-auto">
        {movies.map(movie => (
          <MovieCard key={movie.title} {...movie} />
        ))}
      </div>
    </main>
  )
}
