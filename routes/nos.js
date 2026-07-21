import { Router } from 'express'
import { nosFeed } from '../lib/nos.js';

const router = Router()

router.get('/', async function(req,res,next){
      const response = await nosFeed();
      res.json(response);
    }
);

export default router;  