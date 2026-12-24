// Original pixel scenes for the profile. No raster assets, scripts or web fonts in the SVGs.
import {writeFileSync} from 'node:fs';
let data='',seed=27;
const random=n=>Math.floor(((seed=seed*16807%2147483647)/2147483647)*n);
const ink='172941',blue='375373',teal='218d90',mint='71d9c3',gold='ffbe58',cream='fff0c8',white='fffcef',red='e35b42',wood='8a4539',pink='fd9991';
const rect=(x,y,w,h,c)=>{if(w>0&&h>0)data+='<path fill="#'+c+'" d="M'+Math.round(x)+' '+Math.round(y)+'h'+w+'v'+h+'h-'+w+'z"/>'};
const poly=(p,c)=>data+='<path fill="#'+c+'" d="M'+p+'z"/>';
function label(x,y,size,str,c=ink,align='middle'){data+='<text shape-rendering="geometricPrecision" x="'+x+'" y="'+y+'" font-family="monospace" font-weight="bold" text-anchor="'+align+'" font-size="'+size+'" fill="#'+c+'">'+str+'</text>'}
const open=(x=0,y=0,cl='')=>data+='<g transform="translate('+x+' '+y+')"><g class="'+cl+'">';
const close=()=>data+='</g></g>';
function save(name,w,h,desc){
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w*3+'" height="'+h*3+'" viewBox="0 0 '+w+' '+h+'" shape-rendering="crispEdges" role="img" aria-label="'+desc+'"><style>'+
'@keyframes bob{to{transform:translateY(-3px)}}@keyframes glint{to{opacity:.24}}@keyframes wind{to{transform:translateX(10px)}}@keyframes scan{to{transform:translateY(37px)}}.float{animation:bob 2s steps(3) infinite alternate}.glow{animation:glint 1.9s steps(4) infinite alternate}.drift{animation:wind 7s steps(10) infinite alternate}.scan{animation:scan 3s steps(37) infinite alternate}@media(prefers-reduced-motion:reduce){g{animation:none!important}}</style>'+data+'</svg>';
writeFileSync('assets/'+name+'.svg',svg);data='';
}
function sun(x,y,r,c){for(let i=-r;i<=r;i++){let a=Math.round(Math.sqrt(r*r-i*i));rect(x-a,y+i,2*a+1,1,c)}}
function cloud(x,y,c){open(x,y,'drift');rect(0,0,36,2,c);rect(5,-2,23,2,c);rect(11,-4,12,2,c);close()}
function hill(w,y,c,phase){let p='0 '+(y+14);for(let x=0;x<=w;x+=2){let a=Math.round(5*Math.sin(x/15+phase)+3*Math.sin(x/6)+random(2));p+='H'+x+'V'+(y+a)}poly(p+'V'+(y+14),c)}
function pine(x,y,h,c){rect(x-1,y-h,2,h,c);for(let k=1;k<=4;k++){let t=y-h+k*3;rect(x-k,t,2*k+1,3,c);if(k>1)rect(x-k-1,t+2,k*2+3,2,c)}}
function waves(w,y,h,c,d){for(let j=0;j<2;j++){open(0,0,j?'glow':'');for(let i=0;i<w/4;i++)rect(random(w),y+random(h),2+random(10),1,random(3)?c:d);close()}}
function satellite(x,y){
 open(x,y,'float');rect(-24,-1,48,3,ink);
 for(let a of [-25,9]){rect(a,-7,17,15,ink);for(let i=0;i<3;i++)for(let j=0;j<2;j++){rect(a+2+i*5,-5+j*6,4,5,'4379bc');rect(a+2+i*5,-5+j*6,4,1,'9be8fd')}}
 rect(-8,-9,17,18,ink);rect(-6,-7,13,13,gold);rect(-6,-7,12,3,cream);rect(-4,4,9,8,ink);rect(-2,8,5,3,mint);rect(0,-14,1,5,ink);rect(-1,-15,3,3,red);close()
}
function block(x,y,w,h,col,face,side){
 open(x,y);poly('0 0l'+w+' '+w/2+'v'+h+'l-'+w+' -'+w/2,face);poly(w+' '+w/2+'l'+w+' -'+w/2+'v'+h+'l-'+w+' '+w/2,side);
 poly('0 0l'+w+' -'+w/2+' '+w+' '+w/2+' -'+w+' '+w/2,col);
 if(h>=10)for(let i=2;i<w-1;i+=4)for(let j=2;j<h-2;j+=5){
 rect(i,j+Math.floor(i/2),2,3,blue);rect(2*w-i-2,j+Math.floor(i/2),2,3,ink)}
 close()
}
function cityscape(){
 block(21,71,54,5,'8bcbbb',teal,blue);
 poly('39 62l6 -3 66 33 -6 3',cream);poly('47 84l54 -27 6 3 -54 27',cream);
 for(let [x,y,w,h] of [[62,41,12,19],[85,53,10,14],[43,63,12,9],[65,49,16,30],[95,71,8,8],[61,81,10,8]]){
 block(x,y,w,h,white,'ecb678','aa6960');block(x-1,y-1,w+1,3,'fb8a54',red,wood)}
 for(let [x,y] of [[36,72],[54,85],[100,85],[90,90],[110,67]]){rect(x,y-5,2,7,wood);sun(x,y-7,4,teal);rect(x-2,y-9,3,3,mint)}
}
for(let k=0;k<3;k++){
 const bg=['9edcec','1d3455','e1f1e8'][k];rect(0,0,150,106,bg);
 if(k===0){
 cloud(2,29,white);cloud(107,19,cream);sun(120,30,10,cream);
 hill(150,61,'6da9ba',2);rect(0,65,150,41,'6cc2d1');waves(150,66,40,'96d8de','c1ece1');
 open(20,27);data+='<g transform="scale(.71)">';cityscape();data+='</g>';close();
 open(0,0,'glow');for(let i=0;i<15;i++){rect(72-i*2,32+3*i,2,2,white);rect(76+i*2,32+3*i,2,2,white)}close();satellite(74,19);
 }else if(k===1){
 for(let j=0;j<8;j++){rect(0,12*j,150,1,'253f62');rect(j*20,0,1,106,'253f62')}
 cityscape();
 for(let j=0;j<2;j++){open(0,0,j?'glow':'float');for(let i=0;i<93;i++){
 const x=random(142),y=random(77);if(x<44||x>103||y<21)rect(x,y,1+random(3),1+random(2),[mint,gold,pink,white][random(4)])}close()}
 open(0,0,'scan');rect(28,28,94,1,mint);rect(27,27,3,3,white);rect(120,27,3,3,white);close()
 }else{
 for(let j=0;j<12;j++){rect(j*14,0,1,106,'cde3dc');rect(0,j*14,150,1,'cde3dc')}
 cityscape();rect(124,24,2,51,blue);
 for(let i=0;i<11;i++)rect(124,24+5*i,i%2?5:9,1,blue);
 for(let x=21;x<124;x+=5)rect(x,24,3,1,red);
 open(0,0,'glow');rect(73,12,2,24,red);rect(62,23,24,2,red);rect(72,22,4,4,ink);close();
 for(let [x,y,d] of [[11,9,1],[138,9,-1]]){rect(x,y,2,9,teal);rect(x+(d<0?-7:0),y,9,2,teal)}
 }
 save(['orbit','splats','height'][k],150,106,['Satellite imaging','Gaussian reconstruction','Surface height evaluation'][k])
}
// East Lake in the evening.
function lake(w){
 const palette=['7b89b7','a9a3c2','e8b0ab','ffbe95','ffda9d','ffe6b0'];
 palette.forEach((c,j)=>rect(0,j*9,w,10,c));
 sun(w/2,36,16,cream);sun(w/2,36,12,white);
 for(let i=0;i<w/50;i++)cloud(random(w)-15,7+random(32),random(2)?cream:'f4c2bd');
 hill(w,45,'a08093',2);hill(w,51,'605779',1);
 rect(0,56,w,48,'ad7c91');rect(0,56,w,9,'ed9d8b');
 waves(w,56,43,'e7a18a','775e83');
 open(0,0,'glow');for(let j=0;j<26;j++){let l=2+random(40);rect(w/2-l/2+random(10),56+random(34),l,1,cream)}close();
 for(let i=0;i<Math.floor(w/8);i++){
 let x=random(Math.floor(w*.31));if(i%2)x=w-x;
 pine(x,60+random(6),18+random(12),i%3?ink:blue)}
 for(let i=0;i<4;i++){let x=w/2+31+i*9,y=19+random(9);rect(x,y,2,1,ink);rect(x+2,y+1,2,1,ink);rect(x+4,y,2,1,ink)}
}
lake(480);
for(let x of [34,58,393,421]){rect(x,49,23,17,wood);for(let j=0;j<5;j++)rect(x+3-j,44+j,17+2*j,2,red);rect(x-2,50,27,2,ink);for(let i=0;i<3;i++)rect(x+3+6*i,54,4,6,gold)}
for(let x of [9,20,83,105,378,454,471])pine(x,79,24+random(14),ink);
open(180,66,'float');rect(0,0,26,3,ink);rect(3,3,20,1,wood);rect(9,-5,11,5,cream);rect(13,-13,1,9,ink);rect(14,-13,6,3,red);close();
rect(0,93,480,11,ink);rect(0,91,480,2,wood);
for(let x=0;x<480;x+=24)rect(x,91,1,6,ink);
for(let x of [122,358]){rect(x,64,2,29,ink);rect(x-3,58,8,9,ink);rect(x-2,59,6,6,gold);rect(x,56,2,2,ink)}
rect(134,77,212,14,ink);label(240,87,8,'FROM PIXELS TO THE REAL WORLD',cream);
save('east-lake',480,104,'East Lake at sunset · From pixels to the real world');
// The lab window and evening desk.
rect(0,0,320,135,'713a37');
for(let i=0;i<18;i++)rect(i*19,0,17,135,'9e5140');
rect(8,4,204,104,ink);
open(13,8);lake(194);close();
for(let x of [10,71,143,207]){rect(x,5,5,98,wood);rect(x,6,1,97,gold)}
rect(10,37,200,4,wood);rect(10,38,200,1,gold);
for(let y=0;y<100;y+=31){
 rect(220,y,93,30,'482e39');
 for(let x=224;x<309;x+=6){let h=11+random(16);rect(x,y+28-h,5,h,[red,gold,blue,mint,cream,'af6c51'][random(6)]);rect(x,y+31-h,5,1,wood)}
 rect(216,y+28,101,3,'d38757');rect(218,y+31,98,3,'562e35')
}
rect(0,98,320,37,'cb7448');rect(0,99,320,3,'ffbd68');
for(let i=0;i<70;i++)rect(random(320),104+random(31),random(24),1,random(2)?'a45841':'e39159');
rect(130,105,43,5,ink);rect(145,92,12,16,blue);rect(93,42,117,58,ink);rect(97,46,109,49,'28405c');
open(104,32);data+='<g transform="scale(.6)">';cityscape();data+='</g>';close();
for(let i=0;i<6;i++){rect(182,55+i*4,8+random(13),1,i%2?mint:cream)}
open(0,0,'glow');rect(182,80,17,2,gold);close();
rect(221,65,32,44,ink);rect(225,68,24,38,blue);
for(let y of [78,96]){sun(237,y,8,ink);sun(237,y,6,teal);sun(237,y,4,ink);rect(236,y,3,2,mint)}
rect(110,114,80,11,ink);for(let j=0;j<3;j++)for(let i=0;i<15;i++)rect(113+5*i,115+3*j,4,2,j===2?mint:cream);
rect(42,110,33,3,wood);rect(48,106,29,4,cream);rect(43,101,34,5,teal);
rect(55,79,3,22,ink);rect(35,76,24,4,ink);rect(35,77,3,25,ink);rect(27,100,19,4,ink);
for(let j=0;j<6;j++)rect(51-j,72+2*j,13+2*j,2,gold);rect(48,84,20,2,cream);
rect(268,104,24,9,cream);rect(272,105,17,6,wood);rect(263,99,18,17,white);rect(264,99,16,3,wood);
open(0,0,'float');rect(269,90,2,6,cream);rect(271,86,2,4,cream);rect(276,88,2,7,cream);close();
rect(7,93,14,13,red);for(let i=0;i<9;i++)rect(5+random(17),81+random(9),4,8,random(2)?mint:teal);
save('studio',320,135,'An imagined research desk by East Lake');
export function skyline(year,counts,langs){
 seed=21;
 const total=counts.reduce((n,v)=>n+v,0),peak=Math.max(...counts);
 rect(0,0,480,165,'acd9e6');rect(0,30,480,42,'c6e5ea');rect(0,72,480,49,'ffe3b2');
 sun(380,51,14,cream);for(let x of [4,92,215,316,410])cloud(x,32+random(22),white);
 hill(480,77,'93b8cb',0);hill(480,86,'6d95a8',3);
 for(let x=0;x<480;x+=6){let h=5+random(18);rect(x,106-h,6,h,'51778b')}
 rect(0,106,480,20,'469aa7');waves(480,106,20,'70bdc5','ace7dc');
 rect(0,126,480,39,ink);
 label(11,14,8,'WUHAN   /   '+year,ink,'start');label(469,14,8,total+' PUBLIC COMMITS',ink,'end');
 counts.forEach((n,i)=>{
  let x=20+40*i,h=8+Math.round(62*n/(peak||1)),y=106-h;
  let color=({HTML:'de6949',JavaScript:'e9aa47',Python:'4595b1','C++':'876aa6'})[langs[i]]||'38998e';
  rect(x-16,104,32,4,ink);
  if(n){
   rect(x-12,y,24,h,ink);rect(x-10,y+2,15,h-3,color);rect(x+6,y+2,4,h-3,blue);
   rect(x-8,y-3,15,4,ink);rect(x-7,y-2,13,2,color);
   for(let j=0;j<h-6;j+=6)for(let k=-8;k<=1;k+=4)rect(x+k,y+4+j,2,3,random(4)?cream:blue);
   if(n===peak){rect(x-1,y-10,2,8,ink);rect(x,y-10,7,4,red);open(0,0,'glow');rect(x,y-11,2,2,white);close()}
   for(let j=0;j<4;j++)rect(x-8+random(5),110+3*j,14-random(6),1,color)
  }else{
    const roof=[red,teal,blue,wood][i%4];
    if(i%3===1){pine(x-8,105,19,teal);pine(x+6,105,24,ink);pine(x,105,16,blue)}
    else{rect(x-9,98,18,6,cream);for(let j=0;j<4;j++)rect(x-7-j,95+j,14+2*j,1,roof);
    rect(x-6,101,4,3,teal);rect(x+2,101,4,3,blue);pine(x+12,105,14+i%6,ink)}
  }
  label(x,140,8,'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')[i],mint);
  label(x,155,9,''+n,n&&n===peak?gold:white)
 });
 save('commits',480,165,year+' monthly public commits: '+counts.join(', '));
}
// Four pixel-art tool panels.
for(let j=0;j<4;j++){
 const x=j%2*242,y=Math.floor(j/2)*55;
 open(x,y);
 rect(0,0,238,51,'f9f3df');rect(0,49,238,2,'d9ccac');
 rect(0,0,238,2,[teal,red,blue,'bf883f'][j]);rect(0,0,3,6,ink);
 label(39,18,8,['LANGUAGES','3D VISION','GEOSPATIAL','SYSTEMS'][j],blue,'start');
 label(39,35,9,['Python   C++   JavaScript','PyTorch   CUDA   3DGS','GDAL   ArcGIS   RPC','Linux   Git   Actions'][j],ink,'start');
 label(229,14,6,'0'+(j+1),wood,'end');
 if(j===0){rect(7,15,25,17,ink);rect(9,17,21,13,blue);rect(16,32,7,3,ink);rect(12,35,15,2,ink);
 for(let k=0;k<5;k++)rect(11+2*Math.min(k,4-k),20+2*k,3,2,mint);
 open(0,0,'glow');rect(20,27,6,1,gold);close()}
 if(j===1){open(0,0,'float');block(8,22,11,11,gold,red,wood);close()}
 if(j===2){for(let k=2;k>=0;k--){open(0,4*k);poly('6 21l13 -7 13 7 -13 7',[teal,blue,ink][k]);close()}rect(18,11,2,11,white);sun(19,13,4,red);rect(18,12,3,3,cream)}
 if(j===3){rect(12,14,3,22,ink);rect(13,24,12,2,ink);rect(24,17,2,8,ink);
 for(let [x,y] of [[13,14],[13,35],[25,17]]){sun(x,y,4,ink);sun(x,y,2,red)}}
 close()
}
save('tools',480,106,'Python, C++, JavaScript · PyTorch, CUDA, 3DGS · GDAL, ArcGIS, RPC · Linux, Git, Actions');
// The arcade shelf.
rect(0,0,200,96,'92dae5');sun(156,24,15,cream);cloud(5,25,white);cloud(146,34,white);
hill(200,54,'63bfa9',2);hill(200,64,'478f83',4);rect(0,70,200,27,'bddd8c');
for(let x of [24,171]){
 open(x,52,'float');rect(-13,0,26,23,ink);rect(-16,4,32,16,ink);
 const fill=x===24?pink:gold;rect(-14,4,28,14,fill);rect(-12,2,24,19,fill);
 rect(-8,10,3,3,ink);rect(5,10,3,3,ink);rect(-2,14,4,1,ink);rect(-10,4,6,2,white);rect(-1,-4,3,6,teal);rect(1,-5,5,3,teal);close()
}
rect(57,6,86,84,ink);rect(59,8,82,79,cream);rect(62,10,76,76,blue);
const grid=['1200035','1000235','0000020','0000000','4000000','4410033','5520033'];
grid.forEach((row,i)=>[...row].forEach((k,j)=>{
 const x=63+j*11,y=11+i*11;
 if(!i&&!Number(k))open(0,0,'glow');
 const color=[i?ink:mint,pink,mint,gold,'a098ef','78c7fc'][k];
 rect(x,y,9,9,color);if(k!=='0'||i===0)rect(x+1,y+1,4,1,white);
 if(!i&&!Number(k))close()
}));
save('game',200,96,'Jelly Island · clear the top row');
