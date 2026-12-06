import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = new URL('../', import.meta.url).pathname;
const required = ['index.html','style.css','app.js','manifest.json','sw.js','icon.svg','n8n/creatorflow-workflow.json'];
for (const file of required) {
  if (!fs.existsSync(path.join(root,file))) throw new Error(`Missing required file: ${file}`);
}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for (const asset of ['style.css','app.js','manifest.json','icon.svg']) {
  if (!html.includes(asset)) throw new Error(`HTML does not reference ${asset}`);
}
JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
const wf=JSON.parse(fs.readFileSync(path.join(root,'n8n/creatorflow-workflow.json'),'utf8'));
if (!wf.nodes?.length || !wf.connections) throw new Error('n8n workflow structure is incomplete');
const js=fs.readFileSync(path.join(root,'app.js'),'utf8');
new vm.Script(js);
console.log(`OK: ${required.length} required assets, manifest JSON, n8n workflow JSON, app.js syntax.`);
