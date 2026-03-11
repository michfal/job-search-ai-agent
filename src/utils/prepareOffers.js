import { buildOfferText } from "./buildOfferText.js"

export function prepareOffers(offers) {

  return offers.map(offer => {

    const { stack, text } = buildOfferText(offer)

    return {
      ...offer,
      stack,
      text
    }

  })

}