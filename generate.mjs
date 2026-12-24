import inscription from './inscription.mjs';
// Rebuild the two standalone, script-free animated SVGs with node generate.mjs.
import {writeFileSync} from 'node:fs';
const glyphs={
J:'11111/00011/00011/00011/11011/11011/01110',A:'01110/11011/11011/11111/11011/11011/11011',Y:'11011/11011/11011/01110/00100/00100/00100',
2:'11110/00011/00011/01110/11000/11000/11111',0:'01110/11011/11011/11011/11011/11011/01110',
'-':'0000/0000/0000/1111/0000/0000/0000',W:'1100011/1100011/1101011/1101011/1111111/1110111/1100011',H:'11011/11011/11011/11111/11011/11011/11011',U:'11011/11011/11011/11011/11011/11011/01110',
E:'11111/11000/11000/11110/11000/11000/11111',L:'11000/11000/11000/11000/11000/11000/11111',I:'1111/0110/0110/0110/0110/0110/1111',S:'01111/11000/11000/01110/00011/00011/11110',N:'110011/111011/111011/110111/110111/110011/110011',D:'11110/11011/11011/11011/11011/11011/11110',' ':'000/000/000/000/000/000/000'};
for(const dark of [false,true]){
let seed=791;const rand=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n);
let out='';
const c=(day,night)=>'#'+(dark?night:day),ink='#13243e',cream='#fff6cf',sun='#ffcd65',white='#fffefa';
const box=(x,y,w,h,col)=>{if(w>0&&h>0)out+='<path fill="'+col+'" d="M'+Math.round(x)+' '+Math.round(y)+'h'+Math.round(w)+'v'+Math.round(h)+'h-'+Math.round(w)+'z"/>'};
const group=(cl='',x=0,y=0)=>{out+='<g transform="translate('+x+' '+y+')"><g class="'+cl+'">'},end=()=>out+='</g></g>';
function disc(x,y,r,col){for(let j=-r;j<=r;j++){let w=Math.round(Math.sqrt(r*r-j*j));box(x-w,y+j,2*w+1,1,col)}}
function shine(x,y,col){box(x-2,y,5,1,col);box(x,y-2,1,5,col)}
function logo(word,y){
 let width=[...word].reduce((n,ch)=>n+glyphs[ch].indexOf('/')+2,0)-2;
 const scale=3;
 let px=[],x=Math.floor((480-width*scale)/2);
 for(const ch of word){
 const rows=glyphs[ch].split('/');
 rows.forEach((row,j)=>{for(const m of row.matchAll(/1+/g))px.push([x+m.index*scale,y+j*scale,m[0].length*scale,j,ch])});
 x+=(rows[0].length+2)*scale;
 }
 for(const [dy,pad,col] of [[4,2,'#305074'],[2,2,ink],[0,2,ink],[0,1,'#17263c']])for(const [x,v,w] of px)box(x-pad,v+dy-pad,w+2*pad,scale+2*pad,col);
 for(const [x,v,w,j,ch] of px)box(x,v,w,scale,ch==='-'?'#54e6d1':['#fff9c5','#ffe999','#ffd669','#ffbd49','#f9a339','#ec8330','#c35c29'][j]);
}
const sky=[c('79cbeb','101736'),c('8fd8ef','18234a'),c('a2e1f1','25305c'),c('b3e8ee','343e70'),c('c3edeb','514a7d'),c('fff1ca','865981')];
for(let j=0;j<6;j++)box(0,j*22,480,24,sky[j]);
if(dark)for(let j=0;j<94;j++){group(j%4?'':'tw');box(rand(480),rand(93),1+rand(2),1,cream);end()}
for(let i=0;i<5;i++){group(i%2?'tw':'');shine([37,155,298,411,452][i],[33,17,13,29,47][i],white);end()}
disc(391,36,23,c('a6e0e8','292f59'));disc(391,36,20,c('fbe9b6','56567a'));disc(391,36,18,cream);if(dark)disc(397,29,16,sky[1]);
function cloud(x,y,u){
 group('drift',x,y);
 const shade=c('c4e3ea','393d69'),face=c('fefdf0','474b79'),rim=c('ffffff','706594');
 for(let i=0;i<7;i++){let h=[2,5,9,14,11,6,2][i]*u;box(i*7*u,-h,9*u,h+2,shade);box(i*7*u,-h,8*u,h-1,face);box(i*7*u,-h,8*u,1,rim)}
 box(-6,y%3,62*u,2,shade);box(4,5,24*u,1,shade);box(34*u,4,20,1,face);end()
}
for(let a of [[-23,69,2],[67,82,1],[102,30,1],[197,89,1],[313,68,1],[408,61,2],[300,27,1]])cloud(...a);
for(let i=0;i<30;i++)box(rand(480),12+rand(74),7+rand(19),1,c('e5f3ef','373862'));
function mountain(y,col,phase){
 for(let x=0;x<480;x+=3){
 let top=y+Math.round(Math.sin(x/18+phase)*6+Math.sin(x/43+phase)*7)+rand(3);
 box(x,top,3,145-top,col)}
}
mountain(103,c('98c9d8','494e76'),1);mountain(113,c('77afc5','373f66'),3);
// Distant skyline and riverside towers.
for(let x=0;x<480;){
 let w=6+rand(11),y=102+rand(26),face=c('86b5c6','354460'),side=c('6498b3','273554');
 if(x>100&&x<200)y-=rand(21);
 box(x,y,w,147-y,face);box(x,y,3,147-y,side);box(x+2,y-2,w-5,2,side);
 for(let i=x+5;i<x+w-1;i+=4)for(let j=y+3;j<139;j+=4)if(rand(4))box(i,j,2,1,c('bbdee0',rand(3)?'576087':'ffd486'));
 x+=w+rand(3)
}
function tower(x,y,w,h){
 const side=c('436c8c','172643'),face=c('649fbb','293956');
 box(x,y,w,h,side);box(x+3,y,w-6,h,face);
 for(let j=y+3;j<y+h;j+=4){box(x+2,j,w-4,1,c('b5e5e5',rand(3)?'455270':'f7ae68'));if(rand(2))box(x+w-4,j,2,1,sun)}
 box(x+w-3,y+1,1,h-1,c('e2f2eb','677396'))
}
tower(150,86,15,54);tower(152,80,11,6);tower(155,76,6,4);box(157,71,1,5,ink);tower(171,96,13,43);
for(let i=0;i<5;i++)tower(282+i*2,92-i*4,21-i*3,48+i*4);
tower(314,101,14,40);tower(343,94,10,43);
const pine=c('20586a','142340'),jade=c('2b807d','22385a'),leaf=c('4ca18b','315077'),mint=c('9dca91','577295');
function shrub(x,y,r){disc(x,y,r,pine);disc(x-1,y-2,r-1,jade);disc(x-2,y-4,r-3,leaf);for(let j=0;j<6;j++)box(x-r+rand(2*r),y-r+rand(r),2+rand(3),2,rand(2)?mint:jade)}
for(let x=-4;x<490;x+=7)shrub(x,141-rand(6),7+rand(4));
for(let j=0;j<32;j++)shrub(rand(134),119+rand(25),8+rand(8));
function pagoda(x,y){
 group('',x,y);
 const red=c('b94f32','94373b'),wall=c('ffdf94','f49b48'),roof=c('783f36','512842');
 box(-1,-7,2,12,ink);box(-1,-8,2,3,sun);
 for(let i=0;i<5;i++){
 let w=12+i*3,t=i*11;
 box(-w+4,t+5,2*w-8,11,roof);box(-w+5,t+6,w*2-11,9,wall);
 for(let k=-w+6;k<w-5;k+=4){box(k,t+7,2,7,red);box(k+2,t+8,2,3,dark?cream:ink)}
 box(-w,t+13,w*2,2,red);box(-w,t+12,w*2,1,sun);
 for(let a=-w;a<=w;a++){
 let z=t+Math.round((i?3:6)*Math.min(1,Math.abs(a)/w))+1-(Math.abs(a)>w-3?2:0);
 box(a,z,1,4,roof);box(a,z-1,1,2,red);box(a,z-1,1,1,i%2?sun:'#ff9f40');
 if(Math.abs(a)===w)box(a,z-2,1,3,ink);
 }
 }
 box(-28,59,56,3,ink);box(-26,58,52,2,cream);end()
}
pagoda(76,57);
for(let j=0;j<17;j++)shrub(rand(136),130+rand(12),7+rand(8));
function tree(x,y,h){
 box(x-1,y-h,3,h,ink);
 for(let i=0;i<6;i++){
 let w=2+i*1.6,top=y-h+i*h/8;
 for(let j=0;j<4;j++){
 box(x-w-j,top+j*2,(w+j)*2,3,pine);box(x-w-j,top+j*2,w+j,2,jade);box(x-w-j,top+j*2,3,1,leaf)
 }}
}
for(let j=0;j<21;j++)tree(392+rand(93),148,28+rand(37));
for(let x=0;x<31;x+=8)tree(x,142,45+rand(39));
function house(x,y,w){
 const brick=c('cc5a39','a04647'),shadow=c('633946','33253e');
 box(x,y,w,24,shadow);box(x+1,y,w-5,23,c('ffdfaa','c37858'));box(x+w-6,y,5,23,c('e49a68','734154'));
 for(let i=3;i<w-6;i+=7)for(let j=5;j<23;j+=10){box(x+i-1,y+j-1,6,8,shadow);box(x+i,y+j,4,5,dark?sun:'#508499');box(x+i,y+j,2,2,cream)}
 box(x-1,y+13,w+2,2,shadow);box(x-2,y+12,w+3,1,cream);
 box(x+w-8,y-10,4,8,brick);box(x+w-9,y-11,6,2,shadow);
 for(let j=0;j<8;j++){box(x+5-j,y-7+j,w-10+2*j,3,shadow);box(x+5-j,y-7+j,w-12+2*j,2,brick);for(let k=x+6-j;k<x+w-8+j;k+=5)box(k,y-7+j,2,1,'#ef8951')}
 box(x-2,y+2,w+4,2,ink);box(x+7,y-3,6,5,cream);box(x+8,y-2,4,4,shadow);box(x+9,y-2,2,3,sun)
}
for(let x of [28,58,88,450])house(x,125+rand(4),29);
for(let x of [0,12,112,125,336,458,473])shrub(x,146,10);
// Wuhan University memorial arch, with the historic inscription read right to left.
group('',397,146);
const stone=c('fff4d8','ffe1a4'),edge=c('b6bfb7','9d806b'),shade=c('697989','474360'),tile=c('087279','097077');
for(const [x,y,w] of [[-51,-30,22],[-30,-37,60],[29,-30,22]]){
 box(x,y-1,w,17,shade);box(x,y,w,14,stone);
 box(x,y+3,w,2,edge);box(x,y+14,w,1,edge);
}
for(const x of [-50,-29,29,50]){
 const y=Math.abs(x)===50?-39:-46;
 box(x-3,y+1,7,1-y,shade);box(x-2,y,5,-y,edge);
 box(x-2,y+2,3,-y-3,stone);
 for(const j of [1,3,6])box(x-3,y+j,7,1,edge);
 box(x-4,-6,9,7,edge);box(x-3,-7,6,7,stone);
 box(x-5,-2,11,3,shade);box(x-5,-3,10,2,stone);
}
for(const [x,y,w] of [[-54,-29,24],[-32,-36,64],[30,-29,24]]){
 box(x,y+1,w,4,ink);box(x,y,w,3,tile);
 for(let i=0;i<w;i+=3){box(x+i,y-1,2,2,'#4db2a1');box(x+i,y+3,1,1,cream)}
}
out+='<g shape-rendering="geometricPrecision" fill="#20273b">'+inscription.map((d,i)=>'<path transform="translate('+(-25+i*8.55)+' -23) scale(.0076 -.0076)" d="'+d+'"/>').join('')+'</g>';
box(-56,0,112,2,stone);box(-57,2,114,1,shade);end();
const water=c('4ba8bc','203758');
box(0,147,480,83,water);
for(let i=0;i<380;i++){
 let x=rand(480),y=148+rand(82);
 if(i%6===0)group('tw');
 box(x,y,2+rand(19),1+rand(2),Math.abs(x-372)<rand(29)?sun:rand(2)?c('86d7d8','365777'):c('358ba9','1a2b4a'));
 if(i%6===0)end()
}
function boat(x,y){
 group('float',x,y);box(-4,0,46,1,cream);box(0,-4,32,4,ink);box(2,-3,27,2,'#de583a');box(6,-9,19,5,white);box(13,-12,10,3,cream);
 for(let i=7;i<25;i+=4)box(i,-8,3,2,ink);box(16,-15,2,3,ink);box(17,-15,4,2,'#ff6346');end()
}
boat(215,160);boat(365,164);
// Steel trusses, stone piers and a loop of three-car local trains.
const iron=c('294f65','111f36'),steel=c('538093','2a4560'),light=c('afcbd0','59718a');
for(let x=0;x<480;x+=80){
 box(x-8,198,16,33,iron);box(x-6,199,10,31,light);box(x-9,199,18,6,steel);box(x-10,205,20,2,cream);box(x-9,224,18,5,steel);
 for(let j=0;j<4;j++){
 let u=x+j*20;
 for(let k=0;k<20;k++){let y=187+(j%2?19-k:k)*.66;box(u+k,y,2,4,iron);box(u+k,y,1,1,light)}
 box(u,185,2,17,steel)
 }}
box(0,201,480,3,iron);box(0,199,480,2,steel);box(0,184,480,4,iron);box(0,182,480,2,light);
for(let x=0;x<480;x+=8)box(x,182,4,1,cream);
for(let x=16;x<480;x+=80){box(x,158,2,24,iron);box(x-3,157,8,2,iron);box(x-2,159,6,4,cream);box(x-2,163,6,1,iron);box(x,155,2,2,iron)}
group('train');
for(let x of [-475,165,805]){
 for(let j=0;j<3;j++){
 let t=x+j*47;
 box(t,179,48,3,ink);box(t,169,46,11,ink);box(t+1,168,43,10,'#f0553d');box(t+1,169,43,7,cream);box(t+3,166,39,2,iron);
 for(let i=3;i<43;i+=7){box(t+i,170,6,5,iron);box(t+i+1,171,4,3,dark?sun:'#75bccf');box(t+i+1,171,2,1,white)}
 box(t+4,178,35,1,'#ffad50');
 }
 box(x+139,172,3,8,'#e65b36');box(x+141,175,2,2,cream)
}end();
// Orbital imager.
group('orbit',94,33);
box(-19,-1,39,3,ink);
for(let x of [-22,8]){
 box(x,-6,15,13,ink);box(x+1,-5,13,11,'#3072ab');
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){box(x+2+i*4,-4+j*5,3,4,'#183a6d');box(x+2+i*4,-4+j*5,3,1,'#7fe5e1')}
}
box(-7,-8,15,17,ink);box(-5,-6,11,13,sun);box(-4,-5,9,3,cream);box(-4,5,9,7,ink);box(-2,7,5,3,'#48cddd');box(0,-13,1,6,ink);box(-1,-14,3,3,'#ff6543');end();
logo('JAY2002-WHU',42);
for(let x of [115,365])shine(x,55,cream);
const head='<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="690" viewBox="0 0 480 230" role="img" aria-label="Jay2002-whu · Wuhan University and the Yangtze" shape-rendering="crispEdges"><style>';
const css=`
@keyframes passing{0%{transform:translateX(-640px)}100%{transform:translateX(0)}}
@keyframes wind{to{transform:translateX(12px)}}
@keyframes float{to{transform:translateY(-3px)}}
@keyframes orbit{from{transform:rotate(-15deg)}to{transform:translateY(-4px) rotate(-9deg)}}
@keyframes glint{to{opacity:.32}}
.train{animation:passing 19s linear -18s infinite}.drift{animation:wind 9s steps(12) infinite alternate}.tw{animation:glint 2s steps(3) infinite alternate}.orbit{animation:orbit 3s ease-in-out infinite alternate}.float{animation:float 2s steps(3) infinite alternate}
@media(prefers-reduced-motion:reduce){g{animation:none!important}}
`;
// Flatten opaque, static runs into horizontal spans by color. Animated layers stay independent.
out=out.replace(/(?:<path [^>]+>){3,}/g,chunk=>{
 if(chunk.includes('transform='))return chunk;
 const grid=new Map();
 for(const [,col,x,y,w,h] of chunk.matchAll(/fill="(#[a-f0-9]+)" d="M(-?[0-9]+) (-?[0-9]+)h([.0-9]+)v([.0-9]+)/g)){
  for(let j=+y;j<+y+Math.round(h);j++){
   if(!grid.has(j))grid.set(j,new Map());
   for(let i=+x;i<+x+Math.round(w);i++)grid.get(j).set(i,col);
  }
 }
 const buckets={};
 for(const [y,row] of grid){
  const keys=[...row.keys()].sort((a,b)=>a-b);
  for(let i=0;i<keys.length;){
   let x=keys[i],col=row.get(x),w=1;
   while(row.get(x+w)===col)w++;
   (buckets[col]??=[]).push('M'+x+' '+y+'h'+w+'v1h-'+w+'z');
   i+=w;
  }
 }
 const packed=Object.entries(buckets).map(([c,paths])=>'<path fill="'+c+'" d="'+paths.join('')+'"/>').join('');
 return packed.length<chunk.length?packed:chunk;
});
writeFileSync('assets/wuhan-'+(dark?'night':'day')+'.svg',head+css+'</style>'+out+'</svg>');
}
// A separate arcade tile links directly to the game.
let tile='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 51" width="960" height="153" shape-rendering="crispEdges" role="img" aria-label="Play Jelly Island"><style>@keyframes hop{to{transform:translateY(-3px)}}.buddy{animation:hop 1.1s steps(3) infinite alternate}@media(prefers-reduced-motion:reduce){.buddy{animation:none}}</style>';
const r=(x,y,w,h,c)=>tile+='<path fill="#'+c+'" d="M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z"/>';
r(0,3,320,45,'15263c');r(3,0,314,51,'15263c');r(3,4,314,40,'244566');r(4,4,312,1,'70b7bd');r(3,44,314,3,'18334c');
for(let j=0;j<3;j++)for(let i=0;i<3;i++)if(j===2||i>0){
 const x=266+11*i,y=9+11*j;r(x,y,10,10,['ffcb5b','ff8293','52c7b2'][j]);r(x+1,y+1,7,1,'fff5dd')}
tile+='<g class="buddy">';
r(18,16,30,22,'ff7791');r(22,13,22,28,'ff7791');r(22,38,22,3,'da5274');r(22,17,6,3,'fff1d7');r(25,25,3,4,'14253c');r(38,25,3,4,'14253c');r(31,30,5,2,'14253c');r(31,9,4,5,'7cde9f');r(34,8,6,3,'7cde9f');tile+='</g>';
let x=55;
for(const ch of 'JELLY ISLAND'){
 const rows=glyphs[ch].split('/');
 rows.forEach((row,j)=>{for(const m of row.matchAll(/1+/g))r(x+2*m.index,18+j*2,2*m[0].length,2,j<4?'fff2bf':'ffd06d')});x+=2*(rows[0].length+2)
}
for(let j=0;j<7;j++)r(241,18+2*j,3+3*Math.min(j,6-j),2,'79f1c7');
writeFileSync('assets/arcade.svg',tile+'</svg>');
