import { buildOfferText } from "./buildOfferText.js"

export function prepareOffers(offers) {

  return offers.map(offer => ({
    ...offer,
    text: buildOfferText(offer)
  }))

}