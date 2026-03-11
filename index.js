import { getAllOffers } from "./src/scrapers/index.js"
import { frontendFilter } from "./src/filters/frontendFilter.js"
import { scrapeJobDetails } from "./src/scrapers/jobDetails.js"
import { deduplicateOffers } from "./src/utils/deduplicateOffers.js"
import { saveJSON } from "./src/utils/saveJSON.js"
import { prepareOffers } from "./src/utils/prepareOffers.js"

async function run() {

  const offers = await getAllOffers()

  const unique = deduplicateOffers(offers)
  const filtered = frontendFilter(unique)
  const jobDetails = await scrapeJobDetails(filtered)

  const prepared = prepareOffers(jobDetails)

  saveJSON("./data/raw_offers.json", prepared)

  console.log("Filtered offers:", filtered.length)

}

run()