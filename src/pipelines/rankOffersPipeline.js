import { loadJSON, saveJSON } from '../utils/json.js';
import { rankOffers } from '../ranking/rankOffers.js';

export const rankOffersPipeline = async () => {
  const embedded = loadJSON('./data/offers-embedded.json');
  console.log('Saved embedded offers:', embedded.length);

  const profileEmbedding = loadJSON('./data/profile_embedding.json');

  // cosine similarity
  const ranked = rankOffers(embedded, profileEmbedding);

  saveJSON('./data/ranked_offers.json', ranked);

  console.log(
    ranked.slice(0, 10).map((x) => ({
      score: x.score,
      title: x.title,
      company: x.company,
      technology: x.technology,
      salary: x.salary,
    })),
  );
};
