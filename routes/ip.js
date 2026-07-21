import { Router } from 'express'
const router = Router()

router.get('/', function(req, res, next) {
    const headers = req.headers;
    res.send(headers['x-forwarded-for']);
});

export default router;