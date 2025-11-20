import { GoogleGenAI } from '@google/genai'

export async function useQuery(collection, queryText) {
  let response

  switch (collection.name) {
    case 'movies_gemini':
      response = await queryWithGeminiEmbedding(collection, queryText)
      break
    default:
      response = await queryWithDefaultEmbedding(collection, queryText)
      break
  }
  
  const movies = []

  const distances = response['distances'][0].map(distance => ((1 - distance) + 1) / 2)

  for (let i = 0; i < response['ids'].length; i++) {
    movies.push({
      id: response.ids[0][i],
      distance: distances[i],
      title: response.metadatas[0][i].title,
      synopsis: response.metadatas[0][i].synopsis,
      tags: response.metadatas[0][i].tags.split(", ")
    })
  }

  return movies
}

async function queryWithGeminiEmbedding(collection, query) {
  const genai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GOOGLE_GEN_AI_API_KEY })

  const response = await genai.models.embedContent({
    model: 'models/text-embedding-004',
    contents: [query],
    config: { 'taskType': 'retrieval_document' }
  })
console.log(response)
  const queryEmbeddings = response.embeddings[0].values

  return collection.query({
    queryEmbeddings,
  })
}

function queryWithDefaultEmbedding(collection, query) {
  return collection.query({
    queryTexts: [query],
  })
}