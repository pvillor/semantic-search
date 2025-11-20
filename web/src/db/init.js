import { ChromaClient } from "chromadb";
import { useEffect, useState } from "react";

export function useChroma(collectionName) {
  const [chromaCollection, setChromaCollection] = useState(null)
  
  useEffect(() => {
    const initializeChroma = async () => {
      const chromaClient = new ChromaClient()
      const collection = await chromaClient.getOrCreateCollection({ 
        name: collectionName, 
        space: 'cosine' 
      })

      setChromaCollection(collection)
    }

    initializeChroma()
  }, [])

  return [chromaCollection]
}