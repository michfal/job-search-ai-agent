import fs from "fs"
import { getAllOffers } from "./src/scrapers/index.js"
import { saveJSON } from "./src/utils/saveJSON.js"

async function run() {

  const offers = await getAllOffers()

  saveJSON("./data/raw_offers.json", offers)

  console.log("Zapisano ofert:", offers.length)
  
  //console.log(offers.slice(0,3))

}

run()