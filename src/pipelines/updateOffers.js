import fs from 'fs/promises';
import { getAllOffers } from '../scrapers/index.js';
import { frontendFilter } from '../filters/frontendFilter.js';
import { scrapeJobDetails } from '../scrapers/jobDetails.js';
import { deduplicateOffers } from '../utils/deduplicateOffers.js';
import { prepareOffers } from '../utils/prepareOffers.js';
import { embedOffers } from '../embeddings/embedOffers.js';
import { saveJSON } from '../utils/saveJSON.js';
import { sortByCompany } from '../utils/sortByCompany.js';

export const updateOffers = async () => {
  const offers = await getAllOffers();
  console.log('All offers:', offers.length);

  const filtered = frontendFilter(offers);
  console.log('Filtered frontend offers:', filtered.length);

  const jobDetails = await scrapeJobDetails(filtered);
  console.log('before dedupe:', jobDetails.length);
  saveJSON('./data/with_details.json', jobDetails);

  // Sort by company (for analytic)
  // const sortedByCompany = await sortByCompany(offers);
  // saveJSON('./data/data_by_company.json', sortedByCompany);
  // console.log(sortedByCompany);

  const deduplicated = deduplicateOffers(jobDetails);
  console.log('Deduplicated offers:', deduplicated.length);

  // Sort by company (for analytic)
  const sortedByCompany = await sortByCompany(deduplicated);
  saveJSON('./data/data_by_company.json', sortedByCompany);

  const prepared = prepareOffers(deduplicated);
  console.log('Prepared offers:', prepared.length);
  saveJSON('./data/raw_offers.json', prepared);

  const embedded = await embedOffers(prepared);

  await fs.writeFile(
    'data/offers-embedded.json',
    JSON.stringify(embedded, null, 2),
  );
  //   console.log('Saved embedded offers:', embedded.length);

  console.log('updateOffers.js loaded');
};
