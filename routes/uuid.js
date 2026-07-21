import { Router } from 'express'
import crypto from 'crypto';

const router = Router()

const randomUUID = () => {
    return crypto.randomUUID();
}

router.get('/', function(req, res, next) {
    res.send(randomUUID());
}); 

export default router;