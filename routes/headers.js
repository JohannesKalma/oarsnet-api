import express from 'express'
import { readFile } from 'fs/promises';
import MarkdownIt from 'markdown-it';

const router = express.Router()
router.use(express.json());

const md = new MarkdownIt();
const doc2html = async () => {
   let markdown = await readFile(process.env.BASE_DATA_PATH + '/headers.md', 'utf8');
   let boilerplate = await readFile(process.env.BASE_DATA_PATH + '/template.html', 'utf8');
   const rendered = md.render(markdown);
   const html = boilerplate.replace('%%content%%', rendered);

   return html;
}

router.get('/', async function(req, res, next) {
    const html = await doc2html();
    res.send(html);
});

function ret(req){
    let return_json={}
    return_json["query"]=req.query;
    return_json["data"]=req.body;
    return_json["json"]=req.body;
    return_json["headers"]=req.headers;
    return_json['rawHeaders']=req.rawHeaders;
    return(return_json);
};

router.get('/get', async function(req, res, next) {
    res.json(ret(req));
});

router.post('/post', async function(req, res, next) {
    res.json(ret(req));
});


export default router;