import { Router } from 'express'
import { nuFeed } from '../lib/nu.js';

const router = Router()

router.get('/', async function(req,res,next){
      const response = await nuFeed();  
      res.json(response);
    }
);

export default router;  