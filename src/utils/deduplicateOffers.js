export function deduplicateOffers(offers) {

  const seen = new Set()

  return offers.filter(offer => {

    if (seen.has(offer.id)) {
      return false
    }

    seen.add(offer.id)

    return true

  })

}