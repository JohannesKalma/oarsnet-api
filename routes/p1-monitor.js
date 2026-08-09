import { Router } from 'express'
import { powergasDay,powerCurrent } from '../lib/p1Monitor.js';

const router = Router()

router.get('/today', async function(req, res, next) {
      const response = await powergasDay();
      res.send(response);
});

router.get('/current', async function(req, res, next) {
      const response = await powerCurrent();
      res.send(response);
});


export default router;  