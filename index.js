import { updateOffers } from './src/pipelines/updateOffers.js';
import { rankOffersPipeline } from './src/pipelines/rankOffersPipeline.js';
import { updateProfile } from './src/pipelines/updateProfile.js';

async function run() {
  await updateOffers();
  await updateProfile();
  await rankOffersPipeline();
}

run();
