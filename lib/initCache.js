import { readFile } from 'fs/promises';
import {cache } from './cacheManager.js';
import {logger} from './logger.js';

const initialFiles = {
    frisianFacts: process.env.BASE_DATA_PATH + process.env.FRISIAN_FACTS_FILE_PATH,
    randomFacts: process.env.BASE_DATA_PATH + process.env.RANDOM_FACTS_FILE_PATH,
    cureSongLines: process.env.BASE_DATA_PATH + process.env.CURE_SONG_LINES_FILE_PATH
};

export const initializeCache = async () => {
    try {
        const keys = Object.keys(initialFiles);
        const rawData = await Promise.all(
            keys.map(key => readFile(initialFiles[key], 'utf-8'))
        );

        keys.forEach((key, index) => {
            const parsedData = JSON.parse(rawData[index]);
            
            // Seed into the cacheManager
            cache(key, parsedData);
            // Log out the counts dynamically if it's an array
            const count = Array.isArray(parsedData) ? parsedData.length : 'N/A';
            logger.info(`${key}: ${count} items cached.`);
        });

        logger.info("Startup cache successfully seeded!");
        
    } catch (err) {
        logger.error("❌ Failed to initialize app cache:", err);
        throw err;
    }
}