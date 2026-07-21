import { Router } from 'express'
import { rtlFeed } from '../lib/rtl.js';

const router = Router()

router.get('/', async function(req,res,next){
      const response = await rtlFeed();  
      res.json(response);
    }
);

export default router;  