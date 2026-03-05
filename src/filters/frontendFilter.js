export function frontendFilter(offers) {

  const blocked = [
    "shopify",
    "wordpress",
    "magento"
  ]

  const allowed = [
    "javascript",
    "typescript",
    "vue",
    "react",
    "angular"
  ]

  return offers.filter(offer => {

    const tech = offer.technology?.toLowerCase() || ""

    const isBlocked = blocked.some(t => tech.includes(t))

    const isAllowed = allowed.some(t => tech.includes(t))

    return !isBlocked && isAllowed

  })

}