export function frontendFilter(offers) {

  const blockedTech = [
    "shopify",
    "wordpress",
    "magento"
  ]

  const allowedTech = [
    "javascript",
    "typescript",
    "vue"
  ]

  const titleBlocked = [
    "lead",
    "manager",
    "architect",
    "principal",
    "director",
    "head",
    "react developer",
    "react engineer"
  ]

  return offers.filter(offer => {

    const tech = offer.technology?.toLowerCase() || ""
    const title = offer.title?.toLowerCase() || ""

    const isBlockedTech =
      blockedTech.some(t => tech.includes(t)) ||
      blockedTech.some(t => title.includes(t))

    const isAllowedTech =
      allowedTech.some(t => tech.includes(t)) ||
      allowedTech.some(t => title.includes(t))

    const isTitleBlocked =
      titleBlocked.some(t => title.includes(t))

    return !isBlockedTech && isAllowedTech && !isTitleBlocked

  })

}