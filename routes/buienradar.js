import { Router } from 'express'
import { buienradarFeed } from '../lib/buienradar.js';

const router = Router()

router.get('/', async function(req, res, next) {
      const response = await buienradarFeed();
      res.send(response);
});

export default router;  