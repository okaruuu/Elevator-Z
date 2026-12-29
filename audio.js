// All sound is synthesized with WebAudio, so there are no asset files.
(function(){const A=globalThis.EZ.audio={muted:false,boss:false,played:{}};let ctx,out,noiseBuf,step=0,next=0,prev=null;
function start(){
 if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=A.muted?0:.85;out.connect(ctx.destination);
  noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  next=ctx.currentTime;setInterval(music,50);}
 if(ctx.state!=='running'&&!document.hidden)ctx.resume();
}
['pointerdown','pointerup','touchend','click','keydown'].forEach(e=>window.addEventListener(e,start,true));
document.addEventListener('visibilitychange',()=>ctx&&(document.hidden?ctx.suspend():ctx.resume()));
function env(node,t,len,vol){const g=ctx.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);node.connect(g);g.connect(out);node.start(t);node.stop(t+len)}
function tone(f,to,len,vol,type='square',t=ctx.currentTime){const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+len);env(o,t,len,vol)}
function noise(len,vol,freq,t=ctx.currentTime){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter();s.buffer=noiseBuf;f.type='lowpass';f.frequency.value=freq;s.connect(f);const g=ctx.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);f.connect(g);g.connect(out);s.start(t);s.stop(t+len)}
const SFX={
 rifle:()=>{noise(.12,.45,3500);tone(420,70,.12,.25)},laser:()=>{tone(2200,180,.3,.22,'sawtooth');tone(90,45,.3,.3,'sine')},
 lift:()=>{tone(48,62,3.2,.35,'sawtooth');noise(3.2,.25,220);for(let i=0;i<7;i++)noise(.05,.2,900,ctx.currentTime+i*.45)},
 shatter:()=>{noise(.3,.5,7000);[1800,1300,900].forEach((f,i)=>tone(f,f*.6,.1,.15,'square',ctx.currentTime+i*.05))},
 boom:()=>{const t=ctx.currentTime;tone(90,28,1.1,.8,'sine',t);noise(.6,.5,500,t);noise(.05,.5,9000,t);tone(55,52,1.6,.25,'sawtooth',t)},
 ding:()=>{tone(1318,1318,.7,.2,'sine');tone(1046,1046,.9,.16,'sine',ctx.currentTime+.18)},slide:()=>{noise(.8,.4,700);tone(70,52,.8,.2,'triangle')},minigun:()=>noise(.035,.2,2500),launcher:()=>{tone(120,35,.35,.45,'sine');noise(.3,.4,600)},
 heal:()=>[523,784].forEach((f,i)=>tone(f,f,.12,.2,'triangle',ctx.currentTime+i*.09)),maxup:()=>[523,659,784,1046].forEach((f,i)=>tone(f,f,.16,.2,'square',ctx.currentTime+i*.08)),
 empty:()=>tone(140,110,.08,.2),equip:()=>{noise(.06,.3,5000);tone(300,600,.1,.15)},eshot:()=>tone(330,200,.08,.07,'sawtooth'),
 pistol:()=>{tone(620,120,.09,.18);noise(.07,.25,3000)},shotgun:()=>{noise(.25,.7,1500);tone(160,40,.2,.3)},
 smg:()=>{tone(500,180,.05,.12);noise(.04,.18,4000)},revolver:()=>{noise(.2,.5,2500);tone(300,50,.18,.3,'sawtooth')},
 hit:()=>tone(220,110,.05,.12),kill:()=>{noise(.18,.3,900);tone(300,60,.18,.18)},hurt:()=>{tone(200,45,.35,.4,'sawtooth');noise(.15,.3,700)},
 dash:()=>noise(.18,.3,6000),reload:()=>{tone(900,900,.03,.1);tone(1300,1300,.03,.1,'square',ctx.currentTime+.12)},
 coin:()=>{tone(990,990,.05,.12);tone(1480,1480,.1,.12,'square',ctx.currentTime+.05)},
 buy:()=>[520,660,880].forEach((f,i)=>tone(f,f,.09,.15,'square',ctx.currentTime+i*.07)),
 door:()=>{noise(.5,.45,350);tone(90,45,.5,.3)},warn:()=>tone(740,740,.14,.15),
 win:()=>[392,523,659,784].forEach((f,i)=>tone(f,f,.22,.18,'square',ctx.currentTime+i*.13)),
 die:()=>[330,262,196,131].forEach((f,i)=>tone(f,f*.9,.3,.25,'sawtooth',ctx.currentTime+i*.2))};
// Gunshot: sharp crack, noisy body, low thump and a short echo off the walls.
const gun=(body,len,thump,vol)=>{const t=ctx.currentTime;noise(.018,vol,12000,t);noise(len,vol*.9,body,t);tone(thump,35,len*.9,vol*.7,'sine',t);noise(len*1.4,vol*.18,900,t+.09)};
Object.assign(SFX,{pistol:()=>gun(2600,.11,190,.5),smg:()=>gun(3200,.07,160,.32),minigun:()=>gun(2800,.05,130,.26),rifle:()=>gun(3800,.18,150,.6),revolver:()=>gun(2200,.24,120,.7),shotgun:()=>{gun(1600,.3,95,.85);noise(.06,.3,3000,ctx.currentTime+.38)},launcher:()=>{gun(700,.35,80,.7);noise(.3,.2,1800)},
 hit:()=>{noise(.05,.25,1400);tone(140,70,.06,.18,'sine')},kill:()=>{noise(.3,.35,700);tone(110,35,.25,.3,'sine')},coin:()=>{tone(1760,1760,.06,.08,'triangle');tone(2637,2637,.14,.07,'triangle',ctx.currentTime+.05)},dash:()=>{noise(.22,.35,2200);noise(.1,.2,9000)}});
A.play=n=>{A.played[n]=(A.played[n]||0)+1;if(ctx&&ctx.state==='running')SFX[n]()};
// One 16-step loop per floor: tempo, wave, bass roots and melody ratios all change.
const SONGS=[[.21,'triangle',[55,55,65.4,49],[4,0,0,4.76,0,0,6,0]],[.17,'sawtooth',[41,41,49,36.7],[4,0,4,0,5.34,0,4.76,0]],
 [.14,'square',[65.4,77.8,58.3,87.3],[4,6,8,6,4,6,9.5,6]],[.25,'sine',[49,46.2,49,43.6],[6,0,0,5.66,0,0,0,8]],[.28,'sawtooth',[36.7,38.9,36.7,34.6],[8,0,0,0,8.48,0,0,0]]];
function music(){
 if(ctx.state!=='running')return;
 if(next<ctx.currentTime||A.ride)next=ctx.currentTime;
 if(A.ride)return;
 const [slow,wave,roots,mel]=SONGS[(A.level||1)-1],len=A.boss?slow*.6:slow;
 while(next<ctx.currentTime+.2){
  const i=step%16,root=roots[(step/16|0)%4],n=mel[i%8],hot=A.boss;
  if(i===0){tone(root,root,len*16,.09,'sine',next);tone(root*1.5,root*1.5,len*16,.04,'triangle',next)}
  if(i%8===0||i===10||(hot&&i%4===0))tone(110,38,.22,.4,'sine',next);
  if(i%8===4){noise(.14,.22,2400,next);tone(190,120,.08,.12,'triangle',next)}
  if(hot||i%2===0)noise(.02,i%4?.04:.07,9000,next);
  if(i%4===0||i%8===6)tone(root*2,root*2,len*1.8,.13,'triangle',next);
  if(n&&(step/32|0)%2)tone(root*n,root*n,len*2.5,.035,'triangle',next);
  next+=len;step++;
 }
}
A.toggle=()=>{A.muted=!A.muted;if(out)out.gain.value=A.muted?0:.85};
// Sounds come from changes in game state, so the simulation stays silent.
A.watch=(s,p)=>{
 const b=s.boss,n={s,broke:p.broke||0,ammo:p.ammo,shots:p.shots,max:p.maxHp,extra:p.extra,eb:s.bullets.filter(b=>!b.friendly).length,weapon:p.weapon,hp:p.hp,barrier:p.barrier,coins:p.coins,dash:p.dashWait,door:s.door,phase:s.phase,foes:s.enemies.length,
  health:s.enemies.reduce((t,e)=>t+e.hp,b?b.hp:0),warn:!!(b&&b.state==='warn')||s.enemies.some(e=>e.wind>0&&globalThis.EZ.ENEMIES[e.kind].charges)},o=prev;
 prev=n;A.boss=s.phase==='boss';A.level=s.level;if(!o||o.s!==s)return;
 if(n.shots>o.shots){A.play(n.weapon);if(!n.ammo)A.play('empty')}
 else if(n.weapon!==o.weapon)A.play('equip');else if(n.ammo>o.ammo)A.play('reload');
 if(n.max>o.max)A.play('maxup');else if(n.hp>o.hp||n.extra>o.extra)A.play('heal');
 if(n.eb>o.eb)A.play('eshot');
 if(n.foes<o.foes)A.play('kill');else if(n.health<o.health)A.play('hit');
 if(n.broke>o.broke)A.play('shatter');else if(n.hp<o.hp)A.play('hurt');
 if(n.dash>o.dash)A.play('dash');
 if(n.coins>o.coins)A.play('coin');else if(n.coins<o.coins)A.play('buy');
 if(n.door!==o.door)A.play('door');
 if(n.warn&&!o.warn)A.play('warn');
 if(n.phase!==o.phase){if(n.phase==='reward')A.play('win');if(n.phase==='dead')A.play('die')}
};
})();
