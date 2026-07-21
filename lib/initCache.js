import { readFile } from 'fs/promises';
import {cache } from './cacheManager.js';

const initialFiles = {
    frisianFactsFilePath: process.env.BASE_DATA_PATH + process.env.FRISIAN_FACTS_FILE_PATH,
    randomFactsFilePath: process.env.BASE_DATA_PATH + process.env.RANDOM_FACTS_FILE_PATH,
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
            console.log(` - ${key}: ${count} items cached.`);
        });

        console.log("🚀 Startup cache successfully seeded!");
        
    } catch (err) {
        console.error("❌ Failed to initialize app cache:", err);
        throw err;
    }
}