import axios from "axios"

export async function scrapeJobDetails(offers) {

  const requests = offers.map(async (offer) => {

    try {

      const url = `https://nofluffjobs.com/api/posting/${offer.id}`

      const { data } = await axios.get(url)

      return {
        ...offer,
        description: data.description,
        requirements: data.requirements,
        niceToHave: data.niceToHave,
        responsibilities: data.responsibilities
      }

    } catch (err) {

      console.log("Błąd:", offer.url)

      return offer

    }

  })

  return Promise.all(requests)

}