// Narrow check: source imports in modules must not reach app/features; UI must not reach consumers. Not a general dependency analyzer.
import { readdirSync, readFileSync } from 'node:fs';
import { join,resolve,relative,dirname } from 'node:path';
const root=process.cwd(), app=resolve(root,'apps/content-deck/src'), ui=resolve(root,'packages/ui/src');
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):/\.tsx?$/.test(e.name)?[join(dir,e.name)]:[]);}
const problems=[]; for(const [dir,role] of [[join(app,'modules'),'module'],[ui,'ui']])for(const f of files(dir)){
 const source=readFileSync(f,'utf8');for(const m of source.matchAll(/(?:from\s*|import\s*\(?\s*)['"]([^'"]+)['"]/g)){const spec=m[1];const dest=spec.startsWith('.')?resolve(dirname(f),spec):spec;
 if(role==='module'&&(dest.startsWith(join(app,'features')+'/')||dest.startsWith(join(app,'app')+'/')||spec==='@human-infrastructure/ui'||spec.startsWith('react')))problems.push(`${relative(root,f)} → ${spec}`);
 if(role==='ui'&&(dest.startsWith(app+'/')||spec==='@human-infrastructure/content-deck'))problems.push(`${relative(root,f)} → ${spec}`);
 }} if(problems.length){console.error(problems.join('\n'));process.exitCode=1;}else console.log('Boundary check passed (limited static import patterns).');
