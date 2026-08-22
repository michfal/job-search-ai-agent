import fs from 'fs/promises';
import { getAllOffers } from '../scrapers/index.js';
import { frontendFilter } from '../filters/frontendFilter.js';
import { scrapeJobDetails } from '../scrapers/jobDetails.js';
import { deduplicateOffers } from '../utils/deduplicateOffers.js';
import { prepareOffers } from '../utils/prepareOffers.js';
import { embedOffers } from '../embeddings/embedOffers.js';
import { saveJSON } from '../utils/saveJSON.js';

export const updateOffers = async () => {
  const offers = await getAllOffers();

  const filtered = frontendFilter(offers);
  console.log('Filtered frontend offers:', filtered.length);

  const jobDetails = await scrapeJobDetails(filtered);
  console.log('before dedupe:', jobDetails.length);

  const deduplicated = deduplicateOffers(jobDetails);
  console.log('Deduplicated offers:', deduplicated.length);

  const prepared = prepareOffers(deduplicated);
  console.log('Prepared offers:', prepared.length);
  saveJSON('./data/raw_offers.json', prepared);

  const embedded = await embedOffers(prepared);

  await fs.writeFile(
    'data/offers-embedded.json',
    JSON.stringify(embedded, null, 2),
  );
  //   console.log('Saved embedded offers:', embedded.length);
};
