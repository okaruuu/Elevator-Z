(function(){const EZ=globalThis.EZ,{CW,CH,W,H,GRID}=EZ;
EZ.rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
const D=[[1,0],[-1,0],[0,1],[0,-1]];
function layout(rnd,hasShop){
 const pick=a=>a[rnd()*a.length|0],rooms=[{gx:2,gy:2,depth:0,type:'start'}],links=[];
 const free=r=>D.map(d=>[r.gx+d[0],r.gy+d[1]]).filter(([x,y])=>x>=0&&y>=0&&x<GRID&&y<GRID&&!rooms.some(o=>o.gx===x&&o.gy===y));
 const add=(from,type)=>{const [gx,gy]=pick(free(from)),r={gx,gy,depth:from.depth+1,type};rooms.push(r);links.push([from,r]);return r};
 while(rooms.length<8)add(pick(rooms.filter(r=>free(r).length)),'combat');
 const far=rooms.filter(r=>r.depth>0&&free(r).length).sort((a,b)=>b.depth-a.depth)[0];
 if(!far)return null;
 const boss=add(far,'boss');
 const others=rooms.filter(r=>r.type==='combat').sort(()=>rnd()-.5);
 ['treasure','special','gun'].concat(hasShop?['shop']:[]).forEach((t,i)=>others[i].type=t);
 return{rooms,links,boss};
}
EZ.generate=function(seed,floor=1,allShops=false){
 const rnd=EZ.rng(seed);const hasShop=allShops||rnd()<1/3;let L;do L=layout(rnd,hasShop);while(!L||L.boss.depth<2);
 const tiles=new Uint8Array(W*H),set=(x,y,v)=>tiles[y*W+x]=v;
 const carve=(x,y,w,h,v)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)set(i,j,v)};
 L.rooms.forEach(r=>{r.x=r.gx*CW+2;r.y=r.gy*CH+2;r.w=12;r.h=8;r.cx=r.x+6;r.cy=r.y+4;if(r.type==='start')Object.assign(r,{x:r.cx-3,y:r.cy-3,w:6,h:6});carve(r.x,r.y,r.w,r.h,1)});
 let door=[];
 L.links.forEach(([a,b])=>{
  const horiz=a.gy===b.gy,[p,q]=(horiz?a.gx<b.gx:a.gy<b.gy)?[a,b]:[b,a];
  if(horiz)carve(p.x+p.w,p.cy-1,q.x-p.x-p.w,3,1);else carve(p.cx-1,p.y+p.h,3,q.y-p.y-p.h,1);
  if(b===L.boss)for(let k=-1;k<2;k++){
   const c=horiz?[b===q?b.x-1:b.x+b.w,b.cy+k]:[b.cx+k,b===q?b.y-1:b.y+b.h];
   set(c[0],c[1],2);door.push(c);}
 });
 if(floor===5){
  // The final chamber is a huge hall below the grid, under the deepest room with a clear way down.
  const from=L.rooms.filter(r=>r.depth>0&&!['shop','gun','treasure'].includes(r.type)&&!L.rooms.some(o=>o.gx===r.gx&&o.gy>r.gy)).sort((a,b)=>b.depth-a.depth)[0]||L.rooms.filter(r=>!L.rooms.some(o=>o.gx===r.gx&&o.gy>r.gy)).pop();
  L.boss.type='combat';door.forEach(([x,y])=>set(x,y,1));door=[];
  const b={type:'boss',w:30,h:20,y:63,x:Math.max(1,Math.min(W-31,from.cx-15))};b.cx=b.x+15;b.cy=b.y+10;
  carve(b.x,b.y,b.w,b.h,1);carve(from.cx-1,from.y+from.h,3,b.y-from.y-from.h,1);
  for(let k=-1;k<2;k++){set(from.cx+k,62,2);door.push([from.cx+k,62])}
  L.rooms.push(b);L.boss=b;
 }
 const st=L.rooms[0],b=L.boss;
 for(let k=-1;k<2;k++)[[st.x-1,st.cy+k],[st.x+st.w,st.cy+k],[st.cx+k,st.y-1],[st.cx+k,st.y+st.h]].forEach(([x,y])=>{if(tiles[y*W+x])set(x,y,4)});
 carve(b.x+4,b.y,1,4,3);carve(b.x,b.y+3,4,1,3);carve(b.x+1,b.y+3,2,1,5);
 return{seed,tiles,rooms:L.rooms,boss:L.boss,door,rnd};
};
})();
