import { Router } from 'express'
const router = Router()
import { cache } from '../lib/cacheManager.js';

const songLine = () => {
    const songLines = cache('cureSongLines')
    const line = songLines[Math.floor(Math.random() * songLines.length)];
    return line.replace(/  +/g, ' ');
}

router.get('/', function(req, res, next) {
    res.json({'songLine':songLine()});
});

export default router;