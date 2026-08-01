import fs from "fs/promises"
import { getAllOffers } from "./src/scrapers/index.js"
import { frontendFilter } from "./src/filters/frontendFilter.js"
import { scrapeJobDetails } from "./src/scrapers/jobDetails.js"
import { deduplicateOffers } from "./src/utils/deduplicateOffers.js"
import { saveJSON } from "./src/utils/saveJSON.js"
import { prepareOffers } from "./src/utils/prepareOffers.js"
import { embedOffers } from "./src/embeddings/embedOffers.js"
import { buildProfileText } from "./src/profile/profileText.js"
import { embedProfile } from "./src/profile/embedProfile.js"
import { rankOffers } from "./src/ranking/rankOffers.js"

async function run() {

  const offers = await getAllOffers()

  const filtered = frontendFilter(offers)
  console.log("Filtered frontend offers:", filtered.length)
  
  const jobDetails = await scrapeJobDetails(filtered)
  console.log("before dedupe:", jobDetails.length)


  const deduplicated = deduplicateOffers(jobDetails)
  console.log("Deduplicated offers:", deduplicated.length)

  const prepared = prepareOffers(deduplicated)
  console.log("Prepared offers:", prepared.length)
  saveJSON("./data/raw_offers.json", prepared)

  const embedded = await embedOffers(prepared)

  await fs.writeFile(
  "data/offers-embedded.json",
  JSON.stringify(embedded, null, 2)
  );
  console.log("Saved embedded offers:", embedded.length)

  const profileText = buildProfileText()
  const profileEmbedding = await embedProfile(profileText)

  saveJSON(
    "./data/profile_embedding.json",
    profileEmbedding
  )

  // cosine similarity
  const ranked =
  rankOffers(
    embedded,
    profileEmbedding
  )

saveJSON(
  "./data/ranked_offers.json",
  ranked
)

console.log(
  ranked
    .slice(0, 10)
    .map(x => ({
      score: x.score,
      title: x.title
    }))
)

}

run()