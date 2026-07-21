import { Router } from 'express'
const router = Router()
import { cache } from '../lib/cacheManager.js';

const randomFact = () => {
    const facts = cache('randomFacts')
    return facts[Math.floor(Math.random() * facts.length)];
}

router.get('/', function(req, res, next) {
    res.json(randomFact());
});

export default router;