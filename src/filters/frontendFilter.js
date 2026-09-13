export function frontendFilter(offers) {
  const blockedTech = ['shopify', 'wordpress', 'magento'];

  const allowedTech = ['javascript', 'typescript', 'vue', 'nuxt', 'frontend'];

  const titleBlocked = [
    'lead',
    'manager',
    'architect',
    'principal',
    'director',
    'head',
    'full stack',
    'full-stack',
    'fullstack',
  ];

  // console.log(
  //   offers.slice(0, 10).map((offer) => ({
  //     title: offer.title,
  //     technology: offer.technology,
  //   })),
  // );

  return offers.filter((offer) => {
    const tech = offer.technology?.toLowerCase() || '';
    const title = offer.title?.toLowerCase() || '';

    const isBlockedTech =
      blockedTech.some((t) => tech.includes(t)) ||
      blockedTech.some((t) => title.includes(t));

    const isAllowedTech =
      allowedTech.some((t) => tech.includes(t)) ||
      allowedTech.some((t) => title.includes(t));

    const isTitleBlocked = titleBlocked.some((t) => title.includes(t));

    return !isBlockedTech && isAllowedTech && !isTitleBlocked;
  });
}
