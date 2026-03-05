import axios from "axios"

export async function scrapeNoFluffJobs() {

  const url = "https://nofluffjobs.com/api/posting"

  const { data } = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  })

  const filteredOffers = data.postings.filter(
    job => job.category === "frontend" && job.seniority?.includes("Mid")
  )

  const offers = filteredOffers.map(job => ({
    id: job.id,
    title: job.title,
    company: job.name,
    seniority: job.seniority,
    technology: job.technology,
    remote: job.fullyRemote,
    salary: job.salary,
    url: "https://nofluffjobs.com/job/" + job.url,
    source: "nofluffjobs",
    scrapedAt: Date.now()
  }))

  return offers
}