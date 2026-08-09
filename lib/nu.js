import rssToJson from 'rss-to-json';
import { cache, hasCache, cacheAge } from './cacheManager.js';
import { logger } from './logger.js';

const cacheName = 'nuFeed';
const feedUrl = process.env.NU_FEED_URL;
const cacheDuration = 60 * 60 * 1000;

export const nuFeed = async () => {
  if (hasCache(cacheName) && cacheAge(cacheName) < cacheDuration) {
    logger.info(`From cache ${cacheName} age: ${cacheAge(cacheName)} ms`);
    return cache(cacheName);
  }

  const rss = await rssToJson.parse(feedUrl);
  cache(cacheName, rss);  
  logger.info(`Refreshed cache ${cacheName}`);
  return cache(cacheName); 
}

