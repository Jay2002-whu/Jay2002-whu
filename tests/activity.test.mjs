import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,rmSync,mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
function simulate(items,options={}){
 const cwd=mkdtempSync(join(tmpdir(),'skyline-'));
 mkdirSync(join(cwd,'assets'));
 const script=`
 const now='2027-01-02T08:00:00Z';
 global.Date=class extends Date{constructor(...a){super(...(a.length?a:[now]))}};
 const fixture=${JSON.stringify(items)},options=${JSON.stringify(options)};
 const repo={owner:{login:'Jay2002-whu'},full_name:'Jay2002-whu/Jay2002-whu',default_branch:'main',language:'JavaScript'};
 global.fetch=async url=>{
  if(url.pathname.startsWith('/users'))return Response.json(options.missing?[]:[repo,{...repo,private:true},{...repo,fork:true}]);
  if(options.error)return new Response('unavailable',{status:503});
  const pg=Number(url.searchParams.get('page'));
  return Response.json(fixture.slice((pg-1)*100,pg*100));
 };
 await import('${new URL('../activity.mjs',import.meta.url)}');
 `;
 try{
  const run=spawnSync(process.execPath,['--input-type=module','-e',script],{cwd,encoding:'utf8'});
  if(run.status)throw Error(run.stderr);
  return ['commits','commits-night'].map(name=>readFileSync(join(cwd,'assets',name+'.svg'),'utf8').match(/aria-label="([^"]+)"/)[1]);
 }finally{rmSync(cwd,{recursive:true,force:true})}
}
function item(date,id=188536719){return {author:{id},commit:{author:{date}}}}
test('UTC year rollover, pagination, ownership and day/night parity',()=>{
 const result=simulate([...Array(100).fill(item('2026-02-01')),item('2026-01-31'),item('2026-12-11'),item('2027-01-01'),item('2027-01-02',11),item('2027-02-01')]);
 assert.equal(result[0],result[1]);
 assert.match(result[0],/2026.02 - 2027.01 monthly public commits: 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1$/);
});
test('a legitimate inactive year moves the chart forward',()=>{
 const result=simulate([]);
 assert.match(result[0],/2026.02 - 2027.01 monthly public commits: (0, ){11}0$/);
});
test('API errors and missing repository lists must not publish zeros',()=>{
 assert.throws(()=>simulate([],{error:true}));
 assert.throws(()=>simulate([],{missing:true}));
});
