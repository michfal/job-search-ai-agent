import fs from "fs/promises"
import { getAllOffers } from "./src/scrapers/index.js"
import { frontendFilter } from "./src/filters/frontendFilter.js"
import { scrapeJobDetails } from "./src/scrapers/jobDetails.js"
import { deduplicateOffers } from "./src/utils/deduplicateOffers.js"
import { saveJSON } from "./src/utils/saveJSON.js"
import { prepareOffers } from "./src/utils/prepareOffers.js"
import { embedOffers } from "./src/embeddings/embedOffers.js"

async function run() {

  const offers = await getAllOffers()

  const unique = deduplicateOffers(offers)
  const filtered = frontendFilter(unique)
  const jobDetails = await scrapeJobDetails(filtered)

  const prepared = prepareOffers(jobDetails)

  saveJSON("./data/raw_offers.json", prepared)

  console.log("Filtered offers:", filtered.length)

  const embedded = await embedOffers(prepared)

  await fs.writeFile(
  "data/offers-embedded.json",
  JSON.stringify(embedded, null, 2)
  );
  console.log("Saved embedded offers:", embedded.length)

}

run()