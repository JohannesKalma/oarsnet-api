import { Router } from 'express'
const router = Router()
import { cache } from '../lib/cacheManager.js';

const frisianFact = () => {
    const facts = cache('frisianFacts')
    return facts[Math.floor(Math.random() * facts.length)];
}

router.get('/', function(req, res, next) {
    res.json(frisianFact());
});

export default router;