import { getAllOffers } from "./src/scrapers/index.js"
import { saveJSON } from "./src/utils/saveJSON.js"
import { frontendFilter } from "./src/filters/frontendFilter.js"

async function run() {

  const offers = await getAllOffers()

  const filtered = frontendFilter(offers)

  saveJSON("./data/raw_offers.json", filtered)

  console.log("Filtered offers:", filtered.length)

}

run()