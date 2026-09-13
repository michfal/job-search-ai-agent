import { saveJSON } from '../utils/saveJSON.js';
import { buildProfileText } from '../profile/profileText.js';
import { embedProfile } from '../profile/embedProfile.js';

export const updateProfile = async () => {
  const profileText = buildProfileText();
  const profileEmbedding = await embedProfile(profileText);
  saveJSON('./data/profile_embedding.json', profileEmbedding);
  console.log('Profile updated');
};
