// import fs from 'fs/promises';
// import { saveJSON } from './src/utils/saveJSON.js';
// import { buildProfileText } from './src/profile/profileText.js';
// import { embedProfile } from './src/profile/embedProfile.js';
import { updateOffers } from './src/pipelines/updateOffers.js';
import { rankOffersPipeline } from './src/pipelines/rankOffersPipeline.js';
import { updateProfile } from './src/pipelines/updateProfile.js';

async function run() {
  await updateOffers();
  await updateProfile();
  await rankOffersPipeline();
}

run();
