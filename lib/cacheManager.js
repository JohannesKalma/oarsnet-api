import {logger} from './logger.js';
const cacheData = new Map();

/**
 * Single overloaded function for getting/setting.
 * - cache('key')       -> Returns the raw cached value or undefined
 * - cache('key', val)  -> Sets the value along with a fresh timestamp
 */
export const cache = (key, value) => {

    // GET mode
    if (value === undefined) {
        const item = cacheData.get(key);
        return item ? item.value : undefined;
    }
    
    // SET mode
    cacheData.set(key, {
        value: value,
        timestamp: Date.now()
    });
    return value;
};

/**
 * Checks if a key exists in the cache
 */
export const hasCache = (key) => cacheData.has(key);

/**
 * Returns the age of the cached item in milliseconds.
 * Returns null if the key doesn't exist.
 */
export const cacheAge = (key) => {
    const item = cacheData.get(key);
    if (!item) return null;
    
    return Date.now() - item.timestamp;
};