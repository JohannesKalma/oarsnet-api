import {logger} from './logger.js';
const url = process.env.BUIENRADAR_FEED_URL;
import { cache,hasCache,cacheAge } from './cacheManager.js';

const cacheName = 'buienradarFeed';
const feedUrl = process.env.BUIENRADAR_FEED_URL;
const cacheDuration = 60 * 60 * 1000;

export const buienradarFeed = async () => {
  if (hasCache(cacheName) && cacheAge(cacheName) < cacheDuration) {
    logger.info(`From cache ${cacheName} age: ${cacheAge(cacheName)} ms`);
    return cache(cacheName);
  }

  const data = await fetch(feedUrl);
  cache(cacheName, data.json());
  logger.info(`Refreshed cache ${cacheName}`);
  return cache(cacheName); 
}
