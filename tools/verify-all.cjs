'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const scripts=fs.readdirSync(__dirname).filter(x=>/^test-[a-z]+\.cjs$/.test(x)).sort();
assert.equal(scripts.length,9,'Eight original chapter tests plus gallery must remain');
const dirs=require('../package.json').files.filter(d=>fs.existsSync(path.join(root,d,'package.json')));
assert.equal(dirs.length,8);
function run(args){const r=spawnSync(process.execPath,args,{stdio:'inherit',env:process.env});if(r.error)throw r.error;if(r.status!==0)process.exit(r.status||1);}
for(const f of [...scripts.map(x=>path.join(__dirname,x)),...dirs.map(d=>path.join(root,d,d+'.js')),path.join(root,'gallery.js')])run(['--check',f]);
run([path.join(__dirname,'test-gallery.cjs')]);
run([path.join(__dirname,'verify-contracts.cjs')]);
console.log('Eight chapter source files and nine original test scripts checked statically; gallery and seven silent interaction candidates verified. Waveform initialization, native audio, and musical exports are intentionally not executed.');
