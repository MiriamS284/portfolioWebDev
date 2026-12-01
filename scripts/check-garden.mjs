import { createClient } from '@sanity/client';
import { readFileSync } from 'fs';

const envFile = readFileSync('.env.local', 'utf-8');
const env = {};
envFile.split('\n').forEach(line => {
  const [key, ...val] = line.split('=');
  if (key && val.length) env[key.trim()] = val.join('=').trim();
});

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  token: env.SANITY_API_TOKEN,
  apiVersion: '2024-01-01',
  useCdn: false
});

console.log('=== Published ===');
const published = await client.fetch('*[_type == "gardenEntry" && !(_id in path("drafts.**"))]{_id, "title": title.de, "slug": slug.current}');
published.forEach(e => console.log(e._id, '-', e.title || '(no title)', '-', e.slug));

console.log('\n=== Drafts ===');
const drafts = await client.fetch('*[_type == "gardenEntry" && _id in path("drafts.**")]{_id, "title": title.de, "slug": slug.current}');
drafts.forEach(e => console.log(e._id, '-', e.title || '(no title)', '-', e.slug));
if (!drafts.length) console.log('(keine Drafts)');
