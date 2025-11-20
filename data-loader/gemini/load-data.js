import { GoogleGenAI } from '@google/genai'
import { ChromaClient } from 'chromadb'
import csv from 'csv-parser'
import fs from 'node:fs'

const genai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEN_AI_API_KEY })

const client = new ChromaClient()
const collection = await client.getOrCreateCollection({ name: 'movies_gemini' })

const ids = []
const documents = []
const metadatas = []

fs.createReadStream('mpst_full_data.csv')
  .pipe(csv())
  .on('data', (row) => {
    const document = { 'title': row['title'], 'tags': row['tags'], 'synopsis': row['plot_synopsis'] }

    ids.push(row['imdb_id']),
    documents.push(JSON.stringify(document)),
    metadatas.push(document)
  })
  .on('end', async () => {
    let startIndex = 0

    while (startIndex < ids.length) {
      let endIndex = startIndex + 100

      console.log(`Embedding documents from ${startIndex} to ${endIndex}`)

      const documentsToEmbed = documents.slice(startIndex, endIndex)

      const response = await genai.models.embedContent({
        model: 'models/text-embedding-004',
        contents: documentsToEmbed,
        config: { 'taskType': 'retrieval_document' }
      })

      console.log(`Adding records from ${startIndex} to ${endIndex}`)

      await collection.add({
        ids: ids.slice(startIndex, endIndex),
        embeddings: response.embeddings.map(e => e.values),
        documents: documentsToEmbed,
        metadatas: metadatas.slice(startIndex, endIndex),
      })

      startIndex = endIndex
    }

    console.log('Done! 🚀')
  })
