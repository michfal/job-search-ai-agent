import { cleanHtml } from "./cleanHtml.js"

export function buildOfferText(offer) {

  const requirementsText =
    offer.requirements?.description || ""

  const musts =
    offer.requirements?.musts
      ?.map(r => r.value)
      .join(", ") || ""

  const nices =
    offer.requirements?.nices
      ?.map(r => r.value)
      .join(", ") || ""

  const description = cleanHtml(requirementsText)

  return `
Title:
${offer.title}

Technology:
${offer.technology}

Requirements:
${musts}

Nice to have:
${nices}

Description:
${description}
  `.trim()

}