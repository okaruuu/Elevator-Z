// Authoritative simulation. No Phaser here, so a multiplayer host can run it.
(function(){const EZ=globalThis.EZ,{T,W}=EZ;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
EZ.mag=p=>{const n=EZ.WEAPONS[p.weapon].mag;return Math.round(n*p.mag+p.slots*n/12)};
// Healing past full fills 3 overflow slots; a full set becomes +1 max heart.
EZ.gain=(p,n)=>{while(n-->0){if(p.hp<p.maxHp)p.hp++;else if(++p.extra>=3){p.extra=0;p.maxHp++;p.hp++}}};
EZ.apply=(p,mods)=>mods.split(' ').forEach(m=>{const [,k,op,v]=m.match(/(\w+)([*+])(.+)/);if(k==='eat')EZ.gain(p,+v);else if(op==='*')p[k]*=+v;else p[k]+=+v});
EZ.buy=(s,id,n)=>{
 const p=s.players[id],it=s.stock[n],c=EZ.price(it,p);if(it.sold||p.coins<c)return false;
 p.coins-=c;it.sold=true;
 if(it.mods==='gun'){p.weapon=it.gun;p.ammo=EZ.mag(p);p.reloading=0}else{EZ.apply(p,it.mods);if(it.mods.startsWith('slots')){p.ammo=EZ.mag(p);p.reloading=0}}
 return true;
};
EZ.create=function(seed,ids=['p1'],carry={},floor=1,shops=Object.values(carry).some(p=>p.shops)){
 const f=EZ.generate(seed,floor,shops),rnd=f.rnd;
 const s={floor:f,level:floor,n:0,players:{},enemies:[],bullets:[],items:[],zaps:[],vents:[],ice:[],acid:[],time:0,boss:null,door:'closed',phase:'arrive',seed,shops,t:3.3,wait:'',msg:'Find the boss chamber',msgT:4};
 const at=(r,dx,dy)=>({x:(r.cx+dx)*T,y:(r.cy+dy)*T}),item=(type,p,x)=>s.items.push({id:++s.n,type,...p,...x});
 ids.forEach((id,i)=>{
  const p=s.players[id]=carry[id]||{id,...EZ.BASE,hp:EZ.DIFF[EZ.diff].hp,maxHp:EZ.DIFF[EZ.diff].hp,weapon:'pistol',coins:0,shots:0,taken:[],kills:0};
  Object.assign(p,at(f.rooms[0],(i%3-1)*1.1,(i/3|0)*1.1),{down:0,revive_t:0,offers:[],picked:false,hp:Math.max(1,p.hp),r:10,ammo:EZ.mag(p),cool:0,reloading:0,hurt:0,dash:0,dashWait:0,charge:0,aim:0,barrier:Math.max(p.shield,p.barrier||0)});
 });
 f.rooms.forEach(r=>{
  if(['combat','treasure','special'].includes(r.type)){
   const n=r.type==='combat'?4+(rnd()*2|0):3;
   for(let i=0;i<n;i++){const pool=[['crawler','crawler','sentry','rusher'],['bomber','spitter','hound'],['blinker','turret','drone'],['leech','leech','pod','lurker'],['hollow','hollow','blinker','spitter','lurker']][floor-1],k=r.type==='special'?['rusher','hound','blinker','lurker','hollow'][floor-1]:pool[rnd()*pool.length|0],d=EZ.ENEMIES[k];
    s.enemies.push({id:++s.n,kind:k,...at(r,rnd()*8-4,rnd()*4-2),r:d.r,hp:d.hp*(1+(floor-1)*.3),aggro:false,wind:0,cool:1,hurt:0,go:0,a:0});}
  }
  if(floor===2&&(r.type==='combat'||r.type==='special'))[[-4,1],[0,-2],[3,2]].forEach(([x,y])=>s.vents.push({...at(r,x,y),off:rnd()*3}));
  if(floor===3&&(r.type==='combat'||r.type==='special'))[[-3,1],[2,-1]].forEach(([x,y])=>s.ice.push(at(r,x,y)));
  s.enemies.forEach((e,i)=>{if(i%5===2&&e.kind!=='bat'){const d=EZ.ENEMIES.bat;Object.assign(e,{kind:'bat',r:d.r,hp:d.hp*(1+(floor-1)*.3)})}});
  if(r.type==='treasure'||r.type==='special')[-3,3].forEach(d=>item('chest',at(r,d,-2)));
  if(r.type==='shop'){item('keeper',at(r,0,-2.4));item('counter',at(r,0,-1));s.stock=EZ.SHOP.map(it=>[rnd(),it]).sort((a,b)=>a[0]-b[0]).filter(([,it])=>it.name!=='Riot shield').slice(0,2).concat([[0,EZ.SHOP.find(it=>it.name==='Riot shield')]]).map(([,it])=>{const gun=['shotgun','smg','revolver','rifle','laser','minigun','launcher'][rnd()*7|0];return{...it,gun,name:it.mods==='gun'?'Gun: '+gun:it.name}});}
  if(r.type==='gun')['shotgun','smg','revolver','rifle','laser','minigun','launcher'].sort(()=>rnd()-.5).slice(0,3).forEach((g,i)=>item('gun',at(r,(i-1)*3,0),{gun:g}));
 });
 return s;
};
EZ.solid=(s,x,y)=>{const v=s.floor.tiles[(y/T|0)*W+(x/T|0)];return !v||v===3||(v===2&&s.door!=='open')||(v===4&&!s.startOpen)||(v===5&&!s.liftOpen)};
const blocked=(s,x,y,r)=>[[-r,-r],[r,-r],[-r,r],[r,r]].some(([a,b])=>EZ.solid(s,x+a,y+b));
function move(s,e,dx,dy){if(!blocked(s,e.x+dx,e.y,e.r))e.x+=dx;if(!blocked(s,e.x,e.y+dy,e.r))e.y+=dy;}
EZ.sight=(s,a,b)=>{const n=Math.ceil(dist(a,b)/8);for(let i=1;i<n;i++)if(EZ.solid(s,a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return true};
const say=(s,m)=>{s.msg=m;s.msgT=2.5};
function hurt(p){
 if(p.hurt>0||p.dash>0||p.hp<=0)return;p.hurt=p.inv;
 if(p.barrier>0){p.barrier--;p.broke=(p.broke||0)+1;return}
 if(--p.hp<=0&&p.revive>0){p.revive--;p.broke=(p.broke||0)+1;p.hp=1}
}
const enemyShot=(s,o,a,v)=>s.bullets.push({id:++s.n,x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:3,size:0});
function beam(s,p,w){
 const dx=Math.cos(p.aim),dy=Math.sin(p.aim),max=w.range*p.range;let d=0;while(d<max&&!EZ.solid(s,p.x+dx*d,p.y+dy*d))d+=4;
 s.enemies.concat(s.boss||[]).forEach(e=>{const t=(e.x-p.x)*dx+(e.y-p.y)*dy;if(t>0&&t<d+e.r&&Math.abs((e.x-p.x)*dy-(e.y-p.y)*dx)<e.r+4+p.size)strike(s,{friendly:p,dmg:w.dmg*p.dmg,vx:dx,vy:dy,boom:p.explode,hit:[]},e)});
 s.zaps.push({beam:1,x:p.x,y:p.y,x2:p.x+dx*d,y2:p.y+dy*d,t:.18});
}
function fire(s,p,w){
 if(w.beam)return beam(s,p,w);
 const n=w.pellets+p.multi,sp=w.spread+p.spread+(p.multi?.12*p.multi:0),v=w.speed*p.bspd;
 const angles=[...Array(n)].map((_,i)=>p.aim+(n>1?(i/(n-1)-.5)*sp:(s.floor.rnd()-.5)*sp));
 if(p.back)angles.push(p.aim+Math.PI);
 angles.forEach(a=>s.bullets.push({id:++s.n,x:p.x,y:p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,friendly:p,w:p.weapon,life:w.range*p.range/v,dmg:w.dmg*p.dmg,pierce:p.pierce+(w.pierce||0),boom:p.explode+(w.explode||0),bounce:p.bounce,size:p.size,hit:[]}));
}
EZ.nearUse=(s,p)=>{
 if(s.door==='closed'&&s.floor.door.some(([x,y])=>Math.hypot((x+.5)*T-p.x,(y+.5)*T-p.y)<56))return{type:'door'};
 return s.items.find(i=>(i.type==='counter'||i.type==='gun')&&dist(i,p)<(i.type==='gun'?34:52));
};
EZ.price=(i,p)=>Math.round(i.cost*p.discount*EZ.DIFF[EZ.diff].price);
function use(s,p){
 const t=EZ.nearUse(s,p);if(!t)return;
 if(t.type==='door'){s.door='open';return say(s,'Chamber open')}
 if(t.type==='gun'){const old=p.weapon;p.weapon=t.gun;t.gun=old;p.ammo=EZ.mag(p);p.reloading=0;return say(s,'Equipped '+p.weapon)}
}
function reward(s,v){const all=Object.values(s.players),k=EZ.COIN_SCALE[Math.min(5,all.length)-1];all.forEach(p=>p.coins+=Math.round(v*k*p.coinMul*EZ.DIFF[EZ.diff].coin))}
function playerStep(s,p,i,dt){
 p.hurt-=dt;p.cool-=dt;p.dash-=dt;p.dashWait-=dt;if(p.hp<=0)return;
 const w=EZ.WEAPONS[p.weapon],m=Math.max(1,Math.hypot(i.mx||0,i.my||0)),mx=(i.mx||0)/m,my=(i.my||0)/m;
 if(i.aim!=null)p.aim=i.aim;else if(mx||my)p.aim=Math.atan2(my,mx);
 if(i.dash&&p.dashWait<=0){p.dash=p.dashTime;p.dashWait=p.dashCd;p.da=mx||my?Math.atan2(my,mx):p.aim}
 if(p.dash>0){for(let k=0;k<3;k++)move(s,p,Math.cos(p.da)*200*dt,Math.sin(p.da)*200*dt);if(p.dashDmg)s.enemies.concat(s.boss||[]).forEach(e=>{if(dist(e,p)<e.r+14){e.hp-=p.dashDmg*dt*8}})}
 else{const v=p.speed*(s.ice.some(c=>dist(c,p)<40)?.5:1);move(s,p,mx*v*dt,my*v*dt)}
 if(p.kx||p.ky){move(s,p,p.kx*dt,p.ky*dt);const f=Math.exp(-14*dt);p.kx*=f;p.ky*=f}
 if(p.reloading>0){p.reloading-=dt;if(p.reloading<=0)p.ammo=EZ.mag(p)}
 else if((p.charge>0||(i.fire&&p.cool<=0))&&!(w.beam&&(p.charge=(p.charge||0)+dt)<.45)){p.charge=0;p.ammo=Math.max(0,p.ammo-(w.cost||1));p.shots++;p.cool=w.rate*p.rate;fire(s,p,w);const kick={pistol:8,shotgun:20,smg:4,revolver:12,rifle:10,laser:34,minigun:4,launcher:28}[p.weapon]||8;p.kx=(p.kx||0)-Math.cos(p.aim)*kick*14;p.ky=(p.ky||0)-Math.sin(p.aim)*kick*14;if(p.ammo<=0)p.reloading=p.reload}
 if(i.use){const d=Object.values(s.players).find(q=>q.hp<=0&&dist(p,q)<55);if(d){d.hp=Math.ceil(d.maxHp/2);d.hurt=2;d.revive_t=0;say(s,'Revived!')}else use(s,p)}
 s.items=s.items.filter(it=>{
  if(it.wait>0)return true;
  const d=dist(it,p);
  if(it.type==='coin'&&d<p.magnet){const a=ang(it,p);it.x+=Math.cos(a)*260*dt;it.y+=Math.sin(a)*260*dt}
  if(d>22)return true;
  if(it.type==='coin')reward(s,it.value);
  else if(it.type==='chest'){if(!it.open)it.open=.01;return true}
  else if(it.type==='heal'){if(p.hp>=p.maxHp)return true;p.hp++}
  else if(it.type==='shield')p.barrier++;
  else return true;
  return false;
 });
}
function enemyStep(s,e,ps,dt){
 const d=EZ.ENEMIES[e.kind];e.hurt-=dt;e.cool-=dt;
 const p=ps.reduce((a,b)=>dist(e,b)<dist(e,a)?b:a),r=dist(e,p),see=r<340&&EZ.sight(s,e,p);
 if(see&&r<(d.hide||280))e.aggro=true;if(!e.aggro)return;
 if(d.spawns){if(e.cool<=0){e.cool=d.cool;summon(s,d.spawns,e.x,e.y+4)}return}
 if(d.strafe&&see&&r<200&&e.wind<=0){const a=ang(e,p)+(e.id%2?1.571:-1.571);move(s,e,Math.cos(a)*d.speed*dt,Math.sin(a)*d.speed*dt)}
 if(e.go>0){e.go-=dt;move(s,e,Math.cos(e.a)*d.charges*dt,Math.sin(e.a)*d.charges*dt);if(r<e.r+p.r)hurt(p);return}
 if(e.wind>0){e.wind-=dt;if(e.wind<=0){e.cool=d.cool;if(d.boom){s.zaps.push({x:e.x,y:e.y,r:d.boom,t:.2});if(r<d.boom)hurt(p);e.hp=0}else if(d.charges)e.go=.5;else if(d.shoots)for(let k=0;k<(d.spread||1);k++)enemyShot(s,e,ang(e,p)+(k-((d.spread||1)-1)/2)*.28,235);else if(r<d.reach+10)hurt(p)}}
 else if(d.blink&&see&&e.cool<=0){const t=Math.random()*6.283,x=p.x+Math.cos(t)*44,y=p.y+Math.sin(t)*44;if(!blocked(s,x,y,e.r)){s.zaps.push({x:e.x,y:e.y,r:18,t:.15});e.x=x;e.y=y;e.wind=d.windup}}
 else if(r<d.reach&&see&&e.cool<=0){e.wind=d.windup;e.a=ang(e,p)}
 else if(r>(d.shoots?150:22)){const a=ang(e,p);move(s,e,Math.cos(a)*d.speed*dt,Math.sin(a)*d.speed*dt)}
}
function bossStep(s,b,ps,dt){
 b.hurt-=dt;b.t-=dt;const rage=b.hp<b.maxHp/2,p=ps.reduce((a,c)=>dist(b,c)<dist(b,a)?c:a);
 if(dist(b,p)<b.r+p.r)hurt(p);
 if(b.state==='charge')move(s,b,Math.cos(b.angle)*420*dt,Math.sin(b.angle)*420*dt);
 else if(b.state==='idle'){const a=ang(b,p);move(s,b,Math.cos(a)*65*dt,Math.sin(a)*65*dt)}
 if(b.t>0)return;
 if(b.state==='idle'){b.attack=['ring','fan','charge'][b.turn++%3];b.state='warn';b.t=rage?.45:.7;b.angle=ang(b,p)}
 else if(b.state==='warn'&&b.attack==='charge'){b.state='charge';b.t=.6}
 else{if(b.state==='warn'){const ring=b.attack==='ring',n=ring?(rage?24:16):(rage?9:7);
   for(let i=0;i<n;i++)enemyShot(s,b,ring?i*6.283/n:b.angle+(i-(n-1)/2)*.17,ring?165:260)}
  b.state='idle';b.t=rage?.5:.9}
}
function strike(s,b,e){
 const p=b.friendly,crit=s.floor.rnd()<p.crit,d=b.dmg*(crit?p.critMul:1),others=s.enemies.concat(s.boss||[]).filter(o=>o!==e);
 e.hp-=d;e.hurt=.1;e.aggro=true;b.hit.push(e.id);
 if(p.knock&&e!==s.boss)move(s,e,b.vx/Math.hypot(b.vx,b.vy)*p.knock,b.vy/Math.hypot(b.vx,b.vy)*p.knock);
 if(b.boom){s.zaps.push({x:e.x,y:e.y,r:b.boom,t:.12});others.forEach(o=>{if(dist(o,e)<b.boom)o.hp-=d*.5})}
 if(p.chain){const o=others.filter(o=>dist(o,e)<120).sort((a,c)=>dist(a,e)-dist(c,e))[0];if(o){o.hp-=d*.5;s.zaps.push({x:e.x,y:e.y,x2:o.x,y2:o.y,t:.12})}}
}
function bulletStep(s,b,ps,dt){
 b.life-=dt;if(b.life<=0)return false;
 const foes=b.friendly?s.enemies.concat(s.boss||[]):null;
 if(b.friendly&&b.friendly.homing){const t=foes.find(e=>dist(b,e)<110&&!b.hit.includes(e.id));if(t){const v=Math.hypot(b.vx,b.vy),c=Math.atan2(b.vy,b.vx),d=ang(b,t)-c,a=c+Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,b.friendly.homing*dt*2);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v}}
 const ox=b.x,oy=b.y;b.x+=b.vx*dt;b.y+=b.vy*dt;
 if(EZ.solid(s,b.x,b.y)){if(!(b.bounce>0))return false;b.bounce--;if(EZ.solid(s,b.x,oy))b.vx*=-1;else b.vy*=-1;b.x=ox;b.y=oy}
 if(!b.friendly){const p=ps.find(p=>dist(b,p)<p.r+3&&p.dash<=0);if(p)hurt(p);return !p}
 const e=foes.find(e=>e.hp>0&&!b.hit.includes(e.id)&&dist(b,e)<e.r+4+b.size);
 if(!e)return true;strike(s,b,e);return b.pierce-->0;
}
// Floor 2 boss: spiral spray, double ring slam, and summoned bombers.
function smelterStep(s,b,ps,dt){
 b.hurt-=dt;b.t-=dt;const rage=b.hp<b.maxHp/2,p=ps.reduce((a,c)=>dist(b,c)<dist(b,a)?c:a);
 if(dist(b,p)<b.r+p.r)hurt(p);
 if(b.state==='idle'){const a=ang(b,p);move(s,b,Math.cos(a)*50*dt,Math.sin(a)*50*dt)}
 if(b.state==='spiral'){b.gap-=dt;if(b.gap<=0){b.gap=rage?.07:.1;b.angle+=.33;[0,Math.PI].concat(rage?[Math.PI/2]:[]).forEach(o=>enemyShot(s,b,b.angle+o,175))}}
 if(b.t>0)return;
 if(b.state==='idle'){b.attack=['spiral','slam','summon'][b.turn++%3];b.state='warn';b.t=rage?.5:.8}
 else if(b.state==='warn'&&b.attack==='spiral'){b.state='spiral';b.t=2;b.gap=0}
 else{if(b.state==='warn'&&b.attack==='slam')for(let i=0;i<40;i++)enemyShot(s,b,i*6.283/20+(i>19?.157:0),i>19?130:200);
  if(b.state==='warn'&&b.attack==='summon'&&s.enemies.length<3)[-60,60].forEach(dx=>{if(!EZ.solid(s,b.x+dx,b.y))s.enemies.push({id:++s.n,kind:'bomber',x:b.x+dx,y:b.y,r:11,hp:28,aggro:true,wind:0,cool:.5,hurt:0,go:0,a:0})});
  b.state='idle';b.t=rage?.6:1}
}
// Floor 3 boss: teleports, then fires a spinning cross, an aimed burst or a ring.
function directorStep(s,b,ps,dt){
 b.hurt-=dt;b.t-=dt;const rage=b.hp<b.maxHp/2,p=ps.reduce((a,c)=>dist(b,c)<dist(b,a)?c:a),r=s.floor.boss;
 if(dist(b,p)<b.r+p.r)hurt(p);
 if(b.state==='cross'||b.state==='burst'){b.gap-=dt;if(b.gap<=0){
   if(b.state==='cross'){b.gap=.13;b.angle+=rage?.14:.09;for(let i=0;i<4;i++)enemyShot(s,b,b.angle+i*1.571,190)}
   else{b.gap=rage?.11:.16;enemyShot(s,b,ang(b,p),330)}}}
 if(b.t>0)return;
 if(b.state==='idle'){
  for(let i=0;i<20;i++){const x=(r.x+1+s.floor.rnd()*(r.w-2))*T,y=(r.y+1+s.floor.rnd()*(r.h-2))*T;if(Math.hypot(x-p.x,y-p.y)>120){s.zaps.push({x:b.x,y:b.y,r:40,t:.2});b.x=x;b.y=y;break}}
  b.attack=['cross','burst','ring'][b.turn++%3];b.state='warn';b.t=rage?.45:.75;b.angle=ang(b,p)+.78}
 else if(b.state==='warn'&&b.attack!=='ring'){b.state=b.attack;b.t=b.attack==='cross'?1.8:1;b.gap=0}
 else{if(b.state==='warn')for(let i=0;i<22;i++)enemyShot(s,b,i*6.283/22,180);b.state='idle';b.t=rage?.5:.9}
}
function summon(s,kind,x,y){
 if(s.enemies.filter(e=>e.kind===kind).length>=6||EZ.solid(s,x,y))return;
 const d=EZ.ENEMIES[kind];s.enemies.push({id:++s.n,kind,x,y,r:d.r,hp:d.hp,aggro:true,wind:0,cool:.8,hurt:0,go:0,a:0});
}
// Floor 4 boss: acid spray, a charge that leaves pools, and hatching leeches.
function broodStep(s,b,ps,dt){
 b.hurt-=dt;b.t-=dt;const rage=b.hp<b.maxHp/2,p=ps.reduce((a,c)=>dist(b,c)<dist(b,a)?c:a);
 if(dist(b,p)<b.r+p.r)hurt(p);
 if(b.state==='idle'){const a=ang(b,p);move(s,b,Math.cos(a)*55*dt,Math.sin(a)*55*dt)}
 if(b.state==='charge'){move(s,b,Math.cos(b.angle)*400*dt,Math.sin(b.angle)*400*dt);b.gap-=dt;if(b.gap<=0){b.gap=.08;s.acid.push({x:b.x,y:b.y,t:rage?5:3.5})}}
 if(b.state==='spray'){b.gap-=dt;if(b.gap<=0){b.gap=.3;const a=ang(b,p);for(let i=-3;i<=3;i++)enemyShot(s,b,a+i*.2+(s.floor.rnd()-.5)*.12,150+s.floor.rnd()*90)}}
 if(b.t>0)return;
 if(b.state==='idle'){b.attack=['spray','charge','brood'][b.turn++%3];b.state='warn';b.t=rage?.45:.75;b.angle=ang(b,p)}
 else if(b.state==='warn'&&b.attack!=='brood'){b.state=b.attack;b.t=b.attack==='charge'?.65:1;b.gap=0}
 else{if(b.state==='warn')[-40,0,40].forEach(dx=>summon(s,'leech',b.x+dx,b.y+30));b.state='idle';b.t=rage?.6:1.1}
}
// Final boss: shuts "elevator doors" of bullets on you, drops marked floor tiles, kills the lights,
// and below half health sends an echo that walks your own path two seconds late.
function operatorStep(s,b,ps,dt){
 b.hurt-=dt;b.t-=dt;b.dark=(b.dark||0)-dt;const rage=b.hp<b.maxHp/2,p=ps[b.turn%ps.length],r=s.floor.boss,L=(r.x+.5)*T,R=(r.x+r.w-.5)*T,top=r.y*T;
 if(dist(b,p)<b.r+p.r)hurt(p);
 if(b.state==='idle'){const a=ang(b,p);move(s,b,Math.cos(a)*45*dt,Math.sin(a)*45*dt)}
 if(rage){(s.trail=s.trail||[]).push({x:p.x,y:p.y,at:s.time});while(s.trail[0].at<s.time-2)s.echo=s.trail.shift();if(s.echo&&dist(s.echo,p)<16)hurt(p)}
 s.marks=(s.marks||[]).filter(m=>{if((m.t-=dt)>0)return true;s.zaps.push({x:m.x,y:m.y,r:42,t:.25});if(dist(m,p)<42)hurt(p);return false});
 if(b.t>0)return;
 if(b.state==='idle'){b.attack=['doors','floors','dark'][b.turn++%3];b.state='warn';b.t=rage?.6:.9;return}
 if(b.attack==='doors'){const gap=top+90+s.floor.rnd()*(r.h*T-180);for(let y=top+16;y<top+r.h*T;y+=26)if(Math.abs(y-gap)>60)[[L,1],[R,-1]].forEach(([x,d])=>s.bullets.push({id:++s.n,x,y,vx:d*190,vy:0,life:(R-L)/380,size:1}))}
 else if(b.attack==='floors'){for(let i=0;i<(rage?22:14);i++)s.marks.push({x:i?L+s.floor.rnd()*(R-L):p.x,y:i?top+20+s.floor.rnd()*(r.h*T-40):p.y,t:1+i*.05})}
 else{b.dark=2.2;s.zaps.push({x:b.x,y:b.y,r:60,t:.3});b.x=Math.max(L+40,Math.min(R-40,p.x+(p.x<r.cx*T?190:-190)));b.y=top+r.h*T/2;for(let i=0;i<(rage?28:18);i++)enemyShot(s,b,i*6.283/(rage?28:18),120)}
 b.state='idle';b.t=rage?1.4:1.9;
}
EZ.step=function(s,inputs,dt){
 if(['dead','won','next'].includes(s.phase))return;
 s.msgT-=dt;s.time+=dt;s.zaps=s.zaps.filter(z=>(z.t-=dt)>0);
 const all=Object.values(s.players),walk=()=>all.forEach(p=>{const i=inputs[p.id]||{};playerStep(s,p,{mx:i.mx,my:i.my},dt)});
 // In the elevator you can walk around while it moves.
 if(s.phase==='arrive'){walk();if((s.t-=dt)<=0){s.phase='explore';s.startOpen=true}return}
 if(s.phase==='reward'){walk();if(all.every(p=>p.picked)){s.phase='climb';s.t=3.2}return}
 if(s.phase==='climb'){walk();if((s.t-=dt)<=0)s.phase=s.level<EZ.BUILT?'next':'won';return}
 s.items.slice().forEach(h=>{if(!h.open)return;h.open+=dt;if(h.open<.8||h.done)return;h.done=true;say(s,'Chest opened');
  const drop=(type,a,x)=>s.items.push({id:++s.n,type,x:h.x,y:h.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,wait:.6,...x});
  for(let k=0;k<5;k++)drop('coin',k*1.256,{value:2});
  const n=s.floor.rnd();if(n<.4)drop('heal',1.57);else if(n<.7)drop('shield',1.57);else drop('gun',1.57,{gun:['shotgun','smg','revolver','rifle','laser','minigun','launcher'][s.floor.rnd()*7|0]})});
 s.items=s.items.filter(h=>!(h.open>2.2));
 s.items.forEach(c=>{if(c.wait>0){c.wait-=dt;move(s,{...c,r:4,get x(){return c.x},set x(v){c.x=v},get y(){return c.y},set y(v){c.y=v}},c.vx*dt,c.vy*dt);const f=Math.exp(-6*dt);c.vx*=f;c.vy*=f}});
 const life=()=>all.reduce((a,p)=>a+p.hp+p.barrier,0),before=life();s.comboT=(s.comboT||0)-dt;if(s.comboT<=0)s.combo=0;all.forEach(p=>p.runTime=(p.runTime||0)+dt);s.life=before;
 all.forEach(p=>playerStep(s,p,inputs[p.id]||{},dt));
 if(s.lastLife!=null&&life()<s.lastLife)s.combo=s.comboT=0;s.lastLife=life();
 const ps=all.filter(p=>p.hp>0);if(!ps.length){s.phase='dead';return}
 // Revive: a standing teammate stays close for 3 seconds.
 all.forEach(p=>{if(p.hp>0)return;p.revive_t=ps.some(q=>dist(p,q)<34)?p.revive_t+dt:0;if(p.revive_t>=3){p.hp=Math.ceil(p.maxHp/2);p.revive_t=0;p.hurt=2}});
 const br=s.floor.boss,inside=p=>p.x>br.x*T+12&&p.x<(br.x+br.w)*T-12&&p.y>br.y*T+12&&p.y<(br.y+br.h)*T-12;
 if(s.phase==='open'&&ps.every(p=>p.x<(br.x+4)*T-8&&p.y<(br.y+3)*T-12)){
  s.phase='reward';s.liftOpen=false;all.forEach(p=>{if(p.hp<=0){p.hp=1;p.x=ps[0].x;p.y=ps[0].y}
   p.picked=s.level>=EZ.BUILT;p.offers=p.picked?[]:EZ.UPGRADES.filter(u=>!p.taken.includes(u.id)).map(u=>[s.floor.rnd(),u.id]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(a=>a[1])});return}
 const n=s.phase==='explore'?ps.filter(inside).length:0;s.wait=n&&n<ps.length?`WAITING FOR PLAYERS: ${n}/${ps.length}`:'';
 if(n&&n===ps.length){
  const first=ps[0];s.phase='boss';s.door='locked';say(s,['THE WARDEN','THE SMELTER','THE DIRECTOR','THE BROOD MOTHER','THE OPERATOR'][s.level-1]);all.forEach(p=>{if(!inside(p)){p.x=first.x;p.y=first.y}});
  let x=br.cx*T,y=br.cy*T;if(Math.hypot(x-first.x,y-first.y)<130)x+=first.x<x?140:-140;
  const hp=Math.round([600,850,1050,1200,1800][s.level-1]);
  s.boss={id:++s.n,x,y,r:24,hp,maxHp:hp,state:'idle',t:2.4,turn:0,hurt:0,angle:0};
 }
 s.enemies.forEach(e=>enemyStep(s,e,ps,dt));
 if(s.boss)[bossStep,smelterStep,directorStep,broodStep,operatorStep][s.level-1](s,s.boss,ps,dt);
 s.acid=s.acid.filter(c=>(c.t-=dt)>0);s.acid.forEach(c=>ps.forEach(p=>{if(dist(c,p)<16)hurt(p)}));
 s.vents.forEach(v=>{if((s.time+v.off)%3>2.4)ps.forEach(p=>{if(dist(v,p)<20)hurt(p)})});
 s.bullets=s.bullets.filter(b=>bulletStep(s,b,ps,dt));
 s.enemies=s.enemies.filter(e=>{
  if(e.hp>0)return true;
  s.combo=s.comboT>0?(s.combo||0)+1:1;s.comboT=3;all.forEach(p=>p.runKills=(p.runKills||0)+1);
  const total=Math.round(EZ.ENEMIES[e.kind].coin*(1+Math.min(s.combo-1,10)*.1)),turn=s.floor.rnd()*6.283;
  for(let k=0;k<3;k++){const a=turn+k*2.094;s.items.push({id:++s.n,type:'coin',x:e.x,y:e.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,wait:.45,value:Math.floor(total/3)+(k<total%3?1:0)})}
  all.forEach(p=>{if(p.vamp&&++p.kills%15===0)EZ.gain(p,p.vamp)});
  return false;
 });
 if(s.boss&&s.boss.hp<=0){
  s.boss=null;s.bullets=[];s.acid=[];s.marks=[];s.echo=null;s.door='open';s.phase='open';s.liftOpen=true;reward(s,40);all.forEach(p=>{if(p.hp<=0)p.hp=1});say(s,'The elevator is here');
 }
};
EZ.upgrade=(s,id,uid)=>{
 const p=s.players[id];if(s.phase!=='reward'||!p||p.picked||!p.offers.includes(uid))return;
 EZ.apply(p,EZ.UPGRADES[uid].mods);
 p.hp=Math.min(p.maxHp,p.hp+p.heal);p.heal=0;p.taken.push(uid);p.picked=true;
};
})();
