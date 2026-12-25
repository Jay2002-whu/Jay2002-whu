// Count author-linked commits on public, non-fork default branches over a rolling 12-month UTC window.
import {skyline} from './scenes.mjs';
const name='Jay2002-whu',now=new Date();
const endYear=now.getUTCFullYear(),endMonth=now.getUTCMonth();
const monthNames='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');
const slots=Array.from({length:12},(_,i)=>{
 const d=new Date(Date.UTC(endYear,endMonth-11+i,1));
 const y=d.getUTCFullYear(),m=d.getUTCMonth();
 return {year:y,month:m,label:monthNames[m],tag:y+'.'+String(m+1).padStart(2,'0')};
});
const sinceISO=new Date(Date.UTC(slots[0].year,slots[0].month,1)).toISOString();
const untilISO=new Date(Date.UTC(endYear,endMonth+1,1)).toISOString();
const counts=Array(12).fill(0),languages=counts.map(()=>new Map());
async function* paginate(path){
 for(let page=1;;page++){
  const url=new URL(path,'https://api.github.com');
  url.searchParams.set('per_page',100);url.searchParams.set('page',page);
  const res=await fetch(url,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN},signal:AbortSignal.timeout(20000)});
  if(res.status===409&&path.includes('/commits?'))return;
  if(!res.ok)throw Error('GitHub API status '+res.status+' on '+url.pathname);
  const items=await res.json();yield* items;
  if(items.length<100)return;
 }
}
let repositories=0;
for await(const repo of paginate('/users/'+name+'/repos?type=owner')){
 if(repo.private||repo.fork||repo.owner.login!==name)continue;
 repositories++;
 console.log(repo.full_name,repo.default_branch);
 const query=new URLSearchParams({sha:repo.default_branch,since:sinceISO,until:untilISO});
 for await(const c of paginate('/repos/'+repo.full_name+'/commits?'+query)){
  if(c.author?.id!==188536719)continue;
  const d=new Date(c.commit.author.date);
  const idx=(d.getUTCFullYear()-slots[0].year)*12+(d.getUTCMonth()-slots[0].month);
  if(idx<0||idx>=12)continue;
  const lang=repo.language||'Other',map=languages[idx];
  counts[idx]++;map.set(lang,(map.get(lang)||0)+1);
 }
}
const period=slots[0].tag+' - '+slots[11].tag;
console.log(period,counts);
if(!repositories)throw Error('No public source repositories returned, leaving the previous chart unchanged');
skyline(period,counts,languages.map(map=>[...map].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0]?.[0]),slots.map(s=>s.label));
