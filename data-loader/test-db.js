import { ChromaClient } from 'chromadb'

const client = new ChromaClient()
const collection = await client.getOrCreateCollection({ name: 'movies' })

console.log(await collection.query({
  queryTexts: ['A story about a space adventure'],
}))