export function deduplicateOffers(offers) {

  const unique = new Map()

  for (const offer of offers) {

    const key = [
      offer.company,
      offer.title,
      JSON.stringify(offer.requirements.musts)
    ].join("|")


    if (!unique.has(key)) {

      unique.set(key, {
        ...offer,
        locations: []
      })

    }


    const location = offer.id.split("-").pop()

    unique.get(key).locations.push(location)

  }

  return [...unique.values()]

}