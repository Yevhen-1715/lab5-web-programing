// backend/server.js
import express from 'express';
import { nanoid } from 'nanoid';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const publicDir = [ // шукаємо папку зі статикою
  path.resolve(__dirname, '../public'),
  path.resolve(process.cwd(), 'public')
].find(p => fs.existsSync(p));

const app  = express();
const PORT = Number(process.env.PORT) || 3003;

app.use(express.static(publicDir, { extensions: ['html'] }));
app.get('/', (_r, res) => res.sendFile(path.join(publicDir, 'index.html')));
app.get(['/create','/create.html'], (_r, res) => res.sendFile(path.join(publicDir, 'create.html')));
app.get(['/edit','/edit.html'],     (_r, res) => res.sendFile(path.join(publicDir, 'edit.html')));

app.use(express.json());

// ===== In-memory дані =====
let animals = []; // після рестарту буде порожньо

// валідація
function validate(b, isUpdate=false){
  const e=[]; const has=k=>Object.prototype.hasOwnProperty.call(b,k);
  if(!isUpdate||has('title'))       if(!b.title||String(b.title).trim().length<3) e.push('title >= 3');
  if(!isUpdate||has('description')) if(!b.description||String(b.description).trim().length<5) e.push('description >= 5');
  if(!isUpdate||has('expense'))     {const n=Number(b.expense); if(!Number.isFinite(n)||n<=0)e.push('expense > 0');}
  if(!isUpdate||has('type'))        if(!b.type||String(b.type).trim()==='') e.push('type required');
  return e;
}

// ===== REST =====
app.get('/api/animals', (_req, res)=> res.json(animals));

app.get('/api/animals/:id', (req,res)=>{
  const a=animals.find(x=>String(x.id)===String(req.params.id));
  if(!a) return res.status(404).json({error:'Not found'}); res.json(a);
});

app.post('/api/animals', (req,res)=>{
  const errors=validate(req.body,false);
  if(errors.length) return res.status(400).json({errors});
  const a={
    id:nanoid(8),
    title:String(req.body.title).trim(),
    description:String(req.body.description).trim(),
    expense:Number(req.body.expense),
    type:String(req.body.type).trim()
  };
  animals.push(a);
  res.status(201).json(a);
});

app.put('/api/animals/:id', (req,res)=>{
  const errors=validate(req.body,false);
  if(errors.length) return res.status(400).json({errors});
  const i=animals.findIndex(x=>String(x.id)===String(req.params.id));
  if(i===-1) return res.status(404).json({error:'Not found'});
  animals[i]={...animals[i],
    title:String(req.body.title).trim(),
    description:String(req.body.description).trim(),
    expense:Number(req.body.expense),
    type:String(req.body.type).trim()
  };
  res.json(animals[i]);
});

app.delete('/api/animals/:id', (req,res)=>{
  const i=animals.findIndex(x=>String(x.id)===String(req.params.id));
  if(i===-1) return res.status(404).json({error:'Not found'});
  const removed=animals.splice(i,1)[0];
  res.json({ok:true, removed});
});

app.listen(PORT, ()=>{
  console.log(`Server on http://localhost:${PORT}`);
  console.log('Serving static from:', publicDir);
});
