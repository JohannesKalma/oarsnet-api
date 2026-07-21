import rssToJson from 'rss-to-json';
import { cache, hasCache, cacheAge } from './cacheManager.js';

const cacheName = 'rtlFeed';
const feedUrl = process.env.RTL_FEED_URL;
const cacheDuration = 60 * 60 * 1000;

export const rtlFeed = async () => {
  if (hasCache(cacheName) && cacheAge(cacheName) < cacheDuration) {
    console.log(`From cache ${cacheName} age: ${cacheAge(cacheName)} ms`);  
    return cache(cacheName);
  }

  const rss = await rssToJson.parse(feedUrl);
  cache(cacheName, rss);  
  console.log(`Refreshed cache ${cacheName}`);
  return cache(cacheName); 
}

