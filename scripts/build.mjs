import {copyFile,access,mkdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
await mkdir('public/styles',{recursive:true});
await copyFile('app/marcaweb.css','public/styles/site.css');
const built=spawnSync(process.execPath,['node_modules/vinext/dist/cli.js','build'],{stdio:'inherit',env:{...process.env,WRANGLER_SEND_METRICS:'false'}});
if(built.status!==0)process.exit(built.status||1);
await access('dist/server/index.js');
await access('dist/client/brand/marcaweb-logo.webp');
console.log('Worker e assets verificados.');
