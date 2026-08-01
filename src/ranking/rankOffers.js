import { cosineSimilarity } from "./cosineSimilarity.js"

export function rankOffers(
  offers,
  profileEmbedding
) {

  return offers
    .map(offer => ({

      ...offer,

      score:
        cosineSimilarity(
          profileEmbedding,
          offer.embedding
        )

    }))

    .sort(
      (a, b) =>
        b.score - a.score
    )

}