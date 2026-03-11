import { cleanHtml } from "./cleanHtml.js"

export function buildOfferText(offer) {

  const techKeywords = [
    "vue",
    "nuxt",
    "javascript",
    "typescript",
    "html",
    "css",
    "mysql",
    "git",
    "rest",
    "ssr"
  ]

  const stackArray =
    offer.requirements?.musts
      ?.map(r => r.value)
      .filter(v =>
        techKeywords.some(t =>
          v.toLowerCase().includes(t)
        )
      ) || []

  const stack = stackArray.join(", ")

  const requirementsText =
    offer.requirements?.description || ""

  const description =
    cleanHtml(requirementsText).slice(0, 1200)

  const text = `
Title:
${offer.title}

Stack:
${stack}

Description:
${description}
`.trim()

  return {
    stack: stackArray,
    text
  }

}