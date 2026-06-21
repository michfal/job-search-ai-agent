import fs from "fs/promises"
import axios from "axios"
import path from "path"

export async function embedOffers() {

  const file = path.resolve('data', 'raw_offers.json')

  const raw = await fs.readFile(
    file,
    "utf8"
  )

  const offers = JSON.parse(raw)

  const embedded = []

for (const offer of offers) {
  const res = await axios.post(
    "http://localhost:11434/api/embeddings",
    {
      model: "nomic-embed-text",
      prompt: offer.text
    }
  )

  embedded.push({
    ...offer,
    embedding: res.data.embedding
  })

}

return embedded;
}

embedOffers()