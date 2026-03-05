import { scrapeNoFluffJobs } from "./nofluffjobs.js"

export async function getAllOffers() {

  const nofluff = await scrapeNoFluffJobs()

  return [
    ...nofluff
  ]

}