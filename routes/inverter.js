import { Router } from 'express'
import { today } from '../lib/solarEdgeInverter.js';

const router = Router()

router.get('/today', async function(req, res, next) {
      const response = await today();
      res.send(response);
});

export default router;  