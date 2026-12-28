(function(){const EZ=globalThis.EZ,{T,W,H}=EZ,VW=640,VH=360;
const ART={player:['...wwww...','..wwwwww..','..wkkkkw..','..wwwwww..','.gggggggg.','wggwwwwggw','w.gggggg.w','..gggggg..','..kk..kk..','..ww..ww..'],
 crawler:['k........k','.g..gg..g.','..ggggggg.','.ggrggrgg.','gggggggggg','g.gggggg.g','..gkkkkg..','.g.g..g.g.','g..g..g..g'],
 sentry:['...gggg...','..gwwwwg..','.gwkrrkwg.','.gwkrrkwg.','..gwwwwg..','...gggg...','....ww....','..wwwwww..','.kk.kk.kk.'],
 boss:['..w......w..','..ww....ww..','.gggggggggg.','ggwwwwwwwwgg','gwkkkkkkkkwg','gwkrrkkrrkwg','gwkkkkkkkkwg','ggwwwwwwwwgg','.gggkkkkggg.','gg.gggggg.gg','gg.gg..gg.gg','kk.kk..kk.kk'],
 coin:['.www.','wgggw','wgwgw','wgggw','.www.'],heal:['.www.','wwrww','wrrrw','wwrww','.www.'],ammo:['.w.w.','wwwww','ggggg','ggggg','kkkkk'],
 crate:['wwwwwwww','wgkggkgw','wkggggkw','wggkkggw','wggkkggw','wkggggkw','wgkggkgw','wwwwwwww'],
 fountain:['...ww...','..w..w..','...ww...','.gggggg.','gwwwwwwg','.gggggg.','..gggg..','.gggggg.'],shop:['wwwwwwww','w.w..w.w','wwwwwwww','.gkkkkg.','.gkwwkg.','.gkkkkg.','.gggggg.'],
 rusher:['r........r','rr..gg..rr','.rggggggr.','ggwrggrwgg','gggggggggg','.ggkkkkgg.','..g.gg.g..','.gg....gg.'],gun:['........','wwwwwwww','wwwwwwwg','.kww....','.ww.....','.ww.....'],
 bomber:['....r.....','...w......','..gggg....','.gggggg...','ggwggwgg..','ggggggggg.','.ggrrggg..','..gggg....','..k..k....'],
 spitter:['..gggg..','.gwggwg.','gggggggg','gkrrrrkg','gkrrrrkg','.gkkkkg.','..gggg..','.g.gg.g.','g..gg..g'],
 smelter:['...kkkkkk...','..gggggggg..','.gwwggggwwg.','ggwrggggrwgg','gggggggggggg','ggkkkkkkkkgg','ggkrrrrrrkgg','ggkrwrrwrkgg','ggkkkkkkkkgg','.gggggggggg.','..gg....gg..','.kkk....kkk.'],
 keeper:['..kkkk..','.kwwwwk.','.wkwwkw.','.wwwwww.','..wrrw..','.gggggg.','ggwggwgg','g.gggg.g'],
 counter:['wwwwwwwwwwwwwwww','gggggggggggggggg','gkkkkgkkkkgkkkkg','gkrrkgkkkkgkrrkg','gkkkkgkkkkgkkkkg','gggggggggggggggg'],
 turret:['....ww....','....ww....','..gggggg..','.gwwwwwwg.','wwgkrrkgww','.gwwwwwwg.','..gggggg..','.kk....kk.'],
 blinker:['...ww...','..wwww..','.wkwwkw.','.wwrrww.','g.wwww.g','..gwwg..','...gg...','..g..g..'],
 director:['....wwww....','...wwwwww...','...wkrrkw...','...wwwwww...','.gggwkkwggg.','ggggwkkwgggg','gg.gwkkwg.gg','gg.ggkkgg.gg','ww.gggggg.ww','...gg..gg...','...gg..gg...','..kkk..kkk..'],
 hound:['........r.','g.....gggg','gg...ggrgg','.ggggggwww','.gggggggg.','.gg....gg.','.g.g..g.g.'],
 drone:['ww....ww','.wggggw.','..grrg..','..gkkg..','.wggggw.','ww....ww'],
 leech:['..gg..','.gwwg.','grwwrg','.gggg.','g.gg.g'],
 pod:['...gg...','..gwwg..','.gwrrwg.','.grrrrg.','ggrrrrgg','gkgrrgkg','.gggggg.','k.k..k.k'],
 hollow:['..wwww..','.wwwwww.','.wkwwkw.','.wrwwrw.','..wkkw..','...kk...','.r.ww.r.','r..ww..r'],
 operator:['....rrrr....','..wwwwwwww..','.wkkkkkkkkw.','.wkwwrrwwkw.','.wkwrrrrwkw.','.wkwwrrwwkw.','.wkkkkkkkkw.','..wwwwwwww..','r..wkkkkw..r','rr.wkrrkw.rr','.rrwkkkkwrr.','..r.w..w.r..','...ww..ww...'],
 lurker:['r......r','gr....rg','ggg..ggg','.gkggkg.','..gggg..','.gwkkwg.','gg.ww.gg','g......g'],
 brood:['..g......g..','...g....g...','.gggggggggg.','ggrrggggrrgg','grwrggggrwrg','ggrrggggrrgg','gggkkkkkkggg','.gkwkwwkwkg.','g.gggggggg.g','g.grrgggrg.g','..gg.gg.gg..','.g..g..g..g.'],
 bullet:['.w.','www','.w.'],ebullet:['.r.','rwr','.r.']};
const SKINS=['player','hazard','medic','shade'],P=ART.player;
ART.hazard=P.map(r=>r.replace(/w/g,'r'));ART.medic=['...wwww...','..wwrrww..','..wkkkkw..','..wwwwww..','.wwwrrwww.','wwwrrrrwww','w.wwrrww.w','..wwwwww..','..gg..gg..','..kk..kk..'];ART.shade=P.map(r=>r.replace(/[wg]/g,c=>c==='w'?'g':'k').replace('kkkk','rrrr'));
const profile=EZ.profile={name:'Player',skin:'player'};try{Object.assign(profile,JSON.parse(localStorage.getItem('ez')))}catch(e){}
const save=()=>{try{localStorage.setItem('ez',JSON.stringify(profile))}catch(e){}};
const nameBox=()=>document.getElementById('name'),codeBox=()=>document.getElementById('code');
const COL={w:'#e8e8e8',g:'#777777',k:'#222222',r:'#d12b2b'};
class Game extends Phaser.Scene{
 constructor(){super('game')}
 init(d){this.carry=(d&&d.carry)||{};this.level=(d&&d.floor)||1;this.d=d||{}}
 create(){
  for(const k in ART)if(!this.textures.exists(k)){const a=ART[k],t=this.textures.createCanvas(k,a[0].length,a.length),c=t.getContext();
   a.forEach((row,y)=>[...row].forEach((ch,x)=>{if(COL[ch]){c.fillStyle=COL[ch];c.fillRect(x,y,1,1)}}));t.refresh();}
  const N=EZ.net,d=this.d;this.id=N.role?N.id:'p1';this.client=N.role==='client';this.playing=!!d.run;this.inputs={};this.acc=0;this.seen='';this.tags=new Map();
  const ids=d.ids||(N.role==='host'?N.members.map(m=>m.id):['p1']);
  this.s=EZ.create(d.seed||Date.now()%1e9,ids,this.carry,this.level,d.shops);
  const who=N.role?N.members:[{id:'p1',...profile}];who.forEach(m=>{const q=this.s.players[m.id];if(q){q.name=m.name;q.skin=m.skin}});
  if(N.role==='host'&&d.run)N.broadcast({t:'start',seed:this.s.seed,shops:this.s.shops,floor:this.level,ids});
  N.on=(m,from)=>this.net(m,from);this.sprites=new Map();this.overlay=[];this.joy=null;this.aimId=null;this.mouse=false;this.icons=[];this.queued={};this.mode='menu';
  this.drawMap();
  this.fx=this.add.graphics().setDepth(4);
  const me=this.s.players[this.id],eye=this.eye={x:me.x,y:me.y};this.cameras.main.startFollow(eye,true,.15,.15).setBounds(0,0,W*T,H*T).centerOn(me.x,me.y);
  this.buildHud();
  const tiles=v=>{const a=[];this.s.floor.tiles.forEach((t,i)=>{if(t===v)a.push([i%W,i/W|0])});return a};
  const groups=list=>{const out=[];list.forEach(c=>{const d=out.find(d=>d.some(o=>Math.abs(o[0]-c[0])+Math.abs(o[1]-c[1])===1));d?d.push(c):out.push([c])});return out};
  this.slides=[[[this.s.floor.door],()=>this.s.door==='open',()=>this.s.door==='locked'?0x7a1616:0x999999],[groups(tiles(4)),()=>this.s.startOpen,()=>0xbbbbbb],[groups(tiles(5)),()=>this.s.liftOpen,()=>0xbbbbbb]].flatMap(([ds,open,col])=>ds.map(d=>({d,open,col,k:0})));
  nameBox().value=profile.name;nameBox().oninput=e=>{profile.name=e.target.value.slice(0,15)||'Player';save()};nameBox().style.display='none';
  if(this.textures.exists('fog'))this.textures.remove('fog');
  this.fog=this.textures.createCanvas('fog',VW/2,VH/2);this.add.image(0,0,'fog').setOrigin(0).setScale(2).setScrollFactor(0).setDepth(5);
  this.input.mouse.disableContextMenu();
  this.keys=this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,R,E,SPACE,SHIFT',false);
  this.input.addPointer(3);
  this.input.on('pointerdown',p=>this.down(p));
  this.input.on('pointerup',p=>this.up(p));this.input.on('pointerupoutside',p=>this.up(p));
  EZ.audio.ride=false;EZ.audio.ride=false;if(this.playing){this.mode='play';this.cameras.main.fadeIn(400);nameBox().style.display='none';codeBox().style.display='none'}else if(N.role)this.lobby();else this.menu();
 }
 menu(help){
  this.overlay.forEach(o=>o.destroy());this.overlay=[];this.mode='menu';codeBox().style.display='none';nameBox().style.display=help?'none':'block';
  const add=o=>(this.overlay.push(o.setScrollFactor(0).setDepth(20)),o),label=(x,y,t,n,c)=>add(this.text(x,y,t,n,c)).setOrigin(.5);
  const button=(x,y,w,t,fn)=>{add(this.add.rectangle(x,y,w,38,0x1a1a1a).setStrokeStyle(2,0xeeeeee)).setInteractive().on('pointerup',fn);label(x,y,t,15)};
  add(this.add.rectangle(320,180,VW,VH,0x000000));
  label(190,58,'ELEVATOR Z',40);label(190,94,'Five floors up.',12,'#999');
  add(this.add.rectangle(480,200,170,250,0x333333).setStrokeStyle(6,0x777777));[-41,41].forEach(d=>add(this.add.rectangle(480+d,200,78,238,0x555555).setStrokeStyle(2,0x222222)));
  add(this.add.rectangle(480,52,70,26,0x111111).setStrokeStyle(2,0x777777));label(480,52,'▲ 1',16,'#d12b2b');add(this.add.image(480,278,profile.skin).setScale(7));
  if(help){label(190,190,'Left stick: move\nRight stick: aim and fire\nDASH: dodge (cooldown)\nUSE: doors, shop, guns\n\nHeal at full health to fill\nslots for an extra heart.',14);button(190,300,200,'Back',()=>this.menu());return}
  button(190,142,240,'Start run',()=>{this.overlay.forEach(o=>o.destroy());this.overlay=[];this.scene.restart({run:true})});
  button(190,188,240,'How to play',()=>this.menu(true));
  button(190,234,240,EZ.audio.muted?'Sound: off':'Sound: on',()=>{EZ.audio.toggle();this.btn.mute.t.setText(EZ.audio.muted?'OFF':'♪');this.menu()});
  button(480,340,170,'Multiplayer',()=>this.lobby());
  SKINS.forEach((k,i)=>{const x=100+i*60;add(this.add.rectangle(x,296,50,50,0x1a1a1a).setStrokeStyle(3,k===profile.skin?0xd12b2b:0x555555)).setInteractive().on('pointerup',()=>{profile.skin=k;save();this.menu()});add(this.add.image(x,296,k).setScale(4))});
 }
 clearOverlay(){this.overlay.forEach(o=>o.destroy());this.overlay=[]}
 put(o,d=30){this.overlay.push(o.setScrollFactor(0).setDepth(d));return o}
 lobby(){
  const N=EZ.net;this.clearOverlay();this.mode='lobby';nameBox().style.display='none';codeBox().style.display=N.role?'none':'block';
  const label=(x,y,t,n,c)=>this.put(this.text(x,y,t,n,c),21).setOrigin(.5),button=(x,y,t,fn)=>{this.put(this.add.rectangle(x,y,200,38,0x1a1a1a),20).setStrokeStyle(2,0xeeeeee).setInteractive().on('pointerup',fn);label(x,y,t,15)};
  this.put(this.add.rectangle(320,180,640,360,0x000000),19);label(320,30,'MULTIPLAYER',26);label(320,62,N.status||'Create a room, or type a code and join',13,'#d12b2b');
  if(N.role){label(320,92,'ROOM CODE  '+N.code,22);N.members.forEach((m,i)=>label(320,128+i*24,(i+1)+'. '+m.name+(m.id===N.id?' (you)':'')+(m.id==='p1'?' - host':''),15));
   if(N.role==='host')button(210,300,'Start game',()=>{if(N.peer){N.started=true;this.scene.restart({run:true})}});else label(210,300,'Waiting for host',14,'#999');
   button(430,300,'Leave',()=>{N.leave();this.lobby()})}
  else{button(210,130,'Create room',()=>N.create(profile));button(430,130,'Join room',()=>{if(codeBox().value.trim())N.join(codeBox().value,profile)});button(320,320,'Back',()=>this.scene.restart({}))}
 }
 quit(){EZ.net.leave();this.scene.restart({})}
 net(m,from){
  const N=EZ.net,s=this.s;
  if(m.t==='status'){if(this.mode==='lobby')this.lobby()}
  else if(m.t==='lost'){this.playing=false;this.lobby()}
  else if(m.t==='gone'){delete s.players[m.id];delete this.inputs[m.id]}
  else if(N.role==='host'){
   const p=s.players[from];if(!p||!this.playing)return;
   if(m.t==='input'){const i=this.inputs[from]||(this.inputs[from]={}),num=v=>Number.isFinite(v)?Math.max(-7,Math.min(7,v)):0;Object.assign(i,{mx:num(m.mx),my:num(m.my),aim:Number.isFinite(m.aim)?m.aim:null,fire:m.fire===true,use:i.use||m.use===true,dash:i.dash||m.dash===true})}
   else if(m.t==='up')EZ.upgrade(s,from,m.uid);
   else if(m.t==='buy'&&s.stock&&s.stock[m.n]&&p.hp>0){const near=EZ.nearUse(s,p);if(near&&near.type==='counter')EZ.buy(s,from,m.n)}
  }
  else if(m.t==='start')this.scene.restart({run:true,seed:m.seed,shops:m.shops,floor:m.floor,ids:m.ids});
  else if(m.t==='state'&&this.playing&&m.s&&m.s.level===s.level&&m.s.players[this.id])Object.assign(s,m.s);
 }
 // Sounds, shake and screens follow the shared phase, so host, clients and solo behave alike.
 phase(){
  const s=this.s,was=this.seen,f=s.phase,me=s.players[this.id],N=EZ.net;
  EZ.audio.ride=f==='arrive'||f==='climb';
  if(f==='reward'&&me.picked&&this.cards){this.cards.forEach(o=>o.destroy());this.cards=null}
  if(f===was)return;this.seen=f;
  if(f==='arrive'||f==='climb'){EZ.audio.play('lift');this.cameras.main.shake(3000,.004);this.clearOverlay();this.mode='play'}
  if(was==='arrive'){EZ.audio.play('ding');EZ.audio.play('slide')}
  if(f==='reward'){EZ.audio.play('slide');this.clearOverlay();this.mode='play';
   this.cards=me.offers.flatMap((id,i)=>{const u=EZ.UPGRADES[id],x=120+i*200,b=this.put(this.add.rectangle(x,112,190,84,0x111111,.95),34).setStrokeStyle(2,0xd12b2b).setInteractive(),t=this.put(this.text(x,112,u.name+'\n\n'+u.text,12),35).setOrigin(.5).setWordWrapWidth(175);
    b.on('pointerup',()=>this.client?N.send({t:'up',uid:id}):EZ.upgrade(s,this.id,id));return[b,t]})}
  if(f==='dead'||f==='won'){this.mode='end';const again=this.client?[]:[['Play again',()=>this.scene.restart({run:true})]];
   this.screen(f==='dead'?'Party wiped':'You escaped',this.client?'The host can start a new run.':'',again.concat([['Main menu',()=>this.quit()]]))}
 }
 put(o,d){this.overlay.push(o.setScrollFactor(0).setDepth(d));return o}
 clearOverlay(){this.overlay.forEach(o=>o.destroy());this.overlay=[]}
 drawMap(){
  if(this.textures.exists('map'))this.textures.remove('map');
  const t=this.textures.createCanvas('map',W*16,H*16),c=t.getContext(),f=this.s.floor,rnd=EZ.rng(f.seed+1);
  const get=(x,y)=>x<0||y<0||x>=W||y>=H?0:f.tiles[y*W+x],q=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  q('#000',0,0,W*16,H*16);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const X=x*16,Y=y*16;
   if(this.level===5){
    if(get(x,y)){q((x+y)%2?'#0c0808':'#140b0b',X,Y,16,16);if(rnd()<.05){q('#8c0f0f',X+2,Y+5,11,6);q('#d12b2b',X+5,Y+3,5,10)}else if(rnd()<.05){q('#d12b2b',X+1,Y+8,14,1);q('#d12b2b',X+8,Y+8,1,7)}else if(rnd()<.015){q('#eee',X+4,Y+4,7,6);q('#000',X+5,Y+6,2,2);q('#000',X+8,Y+6,2,2)}}
    else if([-1,0,1].some(a=>[-1,0,1].some(b=>get(x+a,y+b)))){q('#d9d4d4',X,Y,16,16);q('#000',X,Y+14,16,2);q('#000',X+7,Y,1,16);if(rnd()<.4){const n=3+rnd()*11|0;q('#b01414',X+3,Y,3,n);q('#d12b2b',X+10,Y,2,n/2)}}
    continue}
   if(this.level===4){
    if(get(x,y)){q('#191416',X,Y,16,16);if(rnd()<.35){q('#2c2226',X+2,Y+3,8,6);q('#2c2226',X+4,Y+2,4,8)}if(rnd()<.04){q('#7a1616',X+5,Y+5,6,5);q('#d12b2b',X+7,Y+6,2,2)}else if(rnd()<.08)q('#6b6064',X+9,Y+11,3,2)}
    else if([-1,0,1].some(a=>[-1,0,1].some(b=>get(x+a,y+b)))){q('#2e2428',X,Y,16,16);q('#5c4b52',X+1,Y+2,9,7);q('#5c4b52',X+8,Y+8,7,7);q('#85727a',X+3,Y+3,4,2);if(rnd()<.2){q('#a11f1f',X,Y+10,9,1);q('#a11f1f',X+8,Y+5,1,6)}}
    continue}
   if(this.level===3){
    if(get(x,y)){q((x+y)%2?'#3b4044':'#444a4f',X,Y,16,16);q('#2a2e31',X,Y,16,1);q('#2a2e31',X,Y,1,16);if(rnd()<.06)q('#8c9296',X+3,Y+8,9,1)}
    else if([-1,0,1].some(a=>[-1,0,1].some(b=>get(x+a,y+b)))){q('#aeb4b8',X,Y,16,16);q('#e8e8e8',X,Y,16,2);q('#6d7377',X,Y+13,16,3);q('#6d7377',X+7,Y,1,13);if(rnd()<.14){q('#222',X+3,Y+4,10,7);q(rnd()<.3?'#d12b2b':'#eee',X+5,Y+6,6,2)}}
    continue}
   if(this.level===2){
    if(get(x,y)){q('#161211',X,Y,16,16);for(let n=1;n<16;n+=4)q('#342b29',X,Y+n,16,2);if(rnd()<.05){q('#7a1616',X,Y+7,16,3);q('#d12b2b',X+4,Y+8,7,1)}}
    else if([-1,0,1].some(a=>[-1,0,1].some(b=>get(x+a,y+b)))){q('#4a3f3c',X,Y,16,16);for(let n=0;n<16;n+=5){q('#1d1716',X,Y+n,16,1);q('#1d1716',X+(n%2?4:11),Y+n,1,5)}q('#8d807c',X,Y,16,1);if(rnd()<.12){q('#999',X+2,Y+2,2,2);q('#999',X+12,Y+2,2,2)}}
    continue}
   if(get(x,y)){q((x+y)%2?'#262626':'#2a2a2a',X,Y,16,16);q('#1c1c1c',X,Y,16,1);q('#1c1c1c',X,Y,1,16);
    if(rnd()<.08){q('#141414',X+3,Y+5,7,1);q('#141414',X+9,Y+6,1,5)}
    else if(rnd()<.03){q('#555',X+4,Y+6,5,3);q('#999',X+11,Y+10,2,2)}
    continue}
   if(![-1,0,1].some(a=>[-1,0,1].some(b=>get(x+a,y+b))))continue;
   q('#555',X,Y,16,16);q('#777',X,Y,16,2);q('#333',X,Y+12,16,4);
   const k=rnd();
   if(k<.15){q('#999',X,Y+5,16,3);q('#222',X+6,Y+4,3,5)}
   else if(k<.22){q('#1a1a1a',X+3,Y+3,10,8);q('#aaa',X+5,Y+5,2,2);q('#888',X+9,Y+5,2,4)}
   else if(k<.26){q('#d12b2b',X+6,Y+3,4,4);q('rgba(209,43,43,.2)',X+3,Y,10,16)}
   else if(k<.34){q('#ccc',X+4,Y+9,8,2)}
  }
  const car=(r,w,h)=>{for(let j=r.y;j<r.y+h;j++)for(let i=r.x;i<r.x+w;i++){q('#5d6266',i*16,j*16,16,16);q('#8d9396',i*16,j*16,16,1);q('#33373a',i*16+7,j*16,1,16)}};
  car(f.rooms[0],6,6);car(f.boss,4,3);
  f.tiles.forEach((v,i)=>{if(v!==3)return;const X=i%W*16,Y=(i/W|0)*16;q('#c9cccf',X,Y,16,16);q('#444',X+2,Y+2,12,12);q('#d12b2b',X+6,Y+6,4,4)});
  t.refresh();this.add.image(0,0,'map').setOrigin(0).setScale(2);
 }
 text(x,y,str,size=14,color='#eee'){return this.add.text(x,y,str,{fontFamily:'Courier New,monospace',fontSize:size+'px',fontStyle:'bold',color,align:'center',stroke:'#000',strokeThickness:3}).setScrollFactor(0).setDepth(11)}
 buildHud(){
  this.hud=this.add.graphics().setScrollFactor(0).setDepth(10);
  this.info=this.text(10,26,'').setAlign('left');this.msg=this.text(VW/2,66,'').setOrigin(.5);
  const btn=(x,y,r,label)=>({x,y,r,c:this.add.circle(x,y,r,0x000000,.45).setStrokeStyle(2,0xdddddd).setScrollFactor(0).setDepth(10),t:this.text(x,y,label,r>30?15:11).setOrigin(.5)});
  this.btn={dash:btn(456,314,30,'DASH'),use:btn(560,176,30,'USE'),full:btn(320,22,16,'[ ]'),mute:btn(362,22,16,EZ.audio.muted?'OFF':'♪')};
  const ring=x=>this.add.circle(x,276,52,0x000000,.35).setStrokeStyle(2,0xaaaaaa).setScrollFactor(0).setDepth(10),nub=x=>this.add.circle(x,276,22,0xcccccc,.6).setScrollFactor(0).setDepth(11);
  ring(90);ring(552);this.knob=nub(90);this.aimKnob=nub(552).setFillStyle(0xd12b2b,.8);
  this.s.players[this.id].taken.forEach((id,n)=>{const x=622-(n%8)*24,y=16+(n/8|0)*24;this.add.rectangle(x,y,21,21,0x000000,.8).setStrokeStyle(2,0xd12b2b).setScrollFactor(0).setDepth(10);this.text(x,y,EZ.UPGRADES[id].icon,11).setOrigin(.5)});
 }
 screen(title,sub,choices){
  const add=o=>(this.overlay.push(o.setScrollFactor(0).setDepth(20)),o);
  add(this.add.rectangle(320,180,VW,VH,0x000000,.85));
  add(this.text(320,70,title,34)).setOrigin(.5);add(this.text(320,128,sub,14,'#bbb')).setOrigin(.5);
  choices.forEach(([label,fn],i)=>{
   const x=320+(i-(choices.length-1)/2)*200;
   const b=add(this.add.rectangle(x,230,180,90,0x222222).setStrokeStyle(2,0xeeeeee)).setInteractive();
   add(this.text(x,230,label,14)).setOrigin(.5).setWordWrapWidth(170);
   b.on('pointerup',()=>{this.overlay.forEach(o=>o.destroy());this.overlay=[];fn()});
  });
 }
 shop(note='What are you buying?'){
  this.overlay.forEach(o=>o.destroy());this.overlay=[];this.mode='shop';this.joy=this.aimId=null;
  const s=this.s,p=s.players[this.id],add=o=>(this.overlay.push(o.setScrollFactor(0).setDepth(20)),o);
  add(this.add.rectangle(320,180,600,330,0x0a0a0a,.97).setStrokeStyle(3,0xeeeeee));
  add(this.add.image(500,150,'keeper').setScale(11));add(this.add.image(500,214,'counter').setScale(10));
  add(this.text(230,40,'SHOP    Coins '+p.coins,20)).setOrigin(.5);add(this.text(500,270,note,13)).setOrigin(.5).setWordWrapWidth(180);
  const button=(y,label,color,fn)=>{add(this.add.rectangle(230,y,330,52,color).setStrokeStyle(2,0xeeeeee)).setInteractive().on('pointerup',fn);add(this.text(230,y,label,14)).setOrigin(.5)};
  s.stock.forEach((it,n)=>button(92+n*62,it.sold?it.name+'  (sold)':it.name+'  '+EZ.price(it,p),it.sold?0x111111:0x2a2a2a,()=>{if(this.client){EZ.net.send({t:'buy',n});this.time.delayedCall(300,()=>this.mode==='shop'&&this.shop('Sent to host.'));return}const ok=EZ.buy(s,this.id,n);this.shop(ok?'Thank you.':it.sold?'Sold out.':'Not enough coins.')}));
  button(300,'Leave',0x551515,()=>{this.overlay.forEach(o=>o.destroy());this.overlay=[];this.mode='play'});
 }
 down(p){
  const hit=b=>Math.hypot(p.x-b.x,p.y-b.y)<b.r+6;
  if(hit(this.btn.mute)){EZ.audio.toggle();this.btn.mute.t.setText(EZ.audio.muted?'OFF':'♪');return}
  if(hit(this.btn.full)){this.scale.isFullscreen?this.scale.stopFullscreen():this.scale.startFullscreen();return}
  if(this.mode!=='play')return;
  if(!p.wasTouch){if(p.rightButtonDown())this.queued.dash=true;else{this.aimId=p.id;this.mouse=true}return}
  if(EZ.nearUse(this.s,this.s.players[this.id])&&hit(this.btn.use))this.queued.use=true;
  else if(hit(this.btn.dash))this.queued.dash=true;
  else if(p.y>150){if(p.x<VW/2)this.joy=p.id;else{this.aimId=p.id;this.mouse=false}}
 }
 up(p){if(p.id===this.joy)this.joy=null;if(p.id===this.aimId)this.aimId=null}
 readInput(){
  const k=this.keys,J=Phaser.Input.Keyboard.JustDown,i={
   mx:(k.D.isDown||k.RIGHT.isDown)-(k.A.isDown||k.LEFT.isDown),my:(k.S.isDown||k.DOWN.isDown)-(k.W.isDown||k.UP.isDown),
   use:J(k.E)||this.queued.use,dash:J(k.SPACE)||J(k.SHIFT)||this.queued.dash};
  const ptr=id=>this.input.manager.pointers.find(p=>p.id===id);
  const stick=(id,cx,knob)=>{const p=ptr(id);let x=(p.x-cx)/40,y=(p.y-276)/40;const m=Math.max(1,Math.hypot(x,y));x/=m;y/=m;knob.setPosition(cx+x*40,276+y*40);return[x,y]};
  this.knob.setPosition(90,276);this.aimKnob.setPosition(552,276);
  if(this.joy!==null)[i.mx,i.my]=stick(this.joy,90,this.knob);
  if(this.aimId!==null){
   if(this.mouse){const p=ptr(this.aimId),me=this.s.players[this.id],c=this.cameras.main;i.aim=Math.atan2(p.y+c.scrollY-me.y,p.x+c.scrollX-me.x);i.fire=true}
   else{const [x,y]=stick(this.aimId,552,this.aimKnob);if(Math.hypot(x,y)>.3){i.aim=Math.atan2(y,x);i.fire=true}}
  }
  this.queued={};return i;
 }
 // Field of vision: a long cone where you aim, a short circle around you, both stopped by walls.
 drawFog(){
  const s=this.s,p=s.players[this.id],cam=this.cameras.main,c=this.fog.getContext(),ox=(p.x-cam.scrollX)/2,oy=(p.y-cam.scrollY)/2;
  c.globalCompositeOperation='source-over';c.clearRect(0,0,VW/2,VH/2);c.fillStyle='rgba(0,0,0,.96)';c.fillRect(0,0,VW/2,VH/2);
  if(s.level===5&&s.phase!=='explore'&&!(s.boss&&s.boss.dark>0)){c.clearRect(0,0,VW/2,VH/2);this.fog.refresh();return}
  c.globalCompositeOperation='destination-out';
  const far=360*p.vision,grad=c.createRadialGradient(ox,oy,0,ox,oy,far/2);grad.addColorStop(0,'#000');grad.addColorStop(.75,'rgba(0,0,0,.9)');grad.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=grad;
  c.beginPath();
  for(let n=0;n<=180;n++){
   const a=n/180*Math.PI*2,off=Math.abs(Math.atan2(Math.sin(a-p.aim),Math.cos(a-p.aim))),max=off<1.05*p.cone?far:125*p.vision;
   let d=0;while(d<max&&!EZ.solid(s,p.x+Math.cos(a)*d,p.y+Math.sin(a)*d))d+=6;
   d=Math.min(max,d+14);c.lineTo(ox+Math.cos(a)*d/2,oy+Math.sin(a)*d/2);
  }
  c.fill();this.fog.refresh();
 }
 // Controller: sticks and triggers in play, d-pad + A for any button on screen.
 pad(){
  const g=[...((globalThis.navigator&&navigator.getGamepads&&navigator.getGamepads())||[])].find(g=>g&&g.connected);
  if(!this.ring||!this.ring.scene)this.ring=this.add.graphics().setScrollFactor(0).setDepth(50);this.ring.clear();if(!g)return null;
  const on=n=>!!(g.buttons[n]&&g.buttons[n].pressed),ax=n=>Math.abs(g.axes[n]||0)>.25?g.axes[n]:0,was=this.prev||{};
  const now={a:on(0),b:on(1),x:on(2),dash:on(4)||on(6),back:on(12)||on(14),fwd:on(13)||on(15)};
  const list=this.overlay.filter(o=>o.active&&o.input);
  if(this.mode!=='play'){now.back=now.back||ax(1)<-.5||ax(0)<-.5;now.fwd=now.fwd||ax(1)>.5||ax(0)>.5}
  const hit=k=>now[k]&&!was[k];this.prev=now;
  const inp={mx:ax(0)||on(15)-on(14),my:ax(1)||on(13)-on(12),dash:hit('dash'),use:hit('x')};
  if(ax(2)||ax(3)){inp.aim=Math.atan2(ax(3),ax(2));inp.fire=true}
  if(on(5)||on(7))inp.fire=true;
  if(list.length){
   if(this.mode==='play'){inp.mx=ax(0);inp.my=ax(1)}
   if(this.list0!==list[0]){this.list0=list[0];this.sel=0}
   this.sel=(this.sel+(hit('fwd')?1:0)-(hit('back')?1:0)+list.length)%list.length;
   const o=list[this.sel];this.ring.lineStyle(4,0xffd400).strokeRect(o.x-o.width/2-4,o.y-o.height/2-4,o.width+8,o.height+8);
   if(this.mode==='shop'&&hit('b'))list[list.length-1].emit('pointerup');else if(hit('a'))o.emit('pointerup');
  }else if(hit('a'))inp.use=true;
  return inp;
 }
 update(_,ms){
  const s=this.s,N=EZ.net,portrait=window.innerHeight>window.innerWidth,dt=Math.min(ms/1000,.04);
  const pad=this.pad();
  if(!this.playing)return this.render();
  let inp={};
  if(this.mode==='play'&&!portrait){inp=this.readInput();if(pad){inp.mx=inp.mx||pad.mx;inp.my=inp.my||pad.my;inp.dash=inp.dash||pad.dash;inp.use=inp.use||pad.use;if(pad.fire){inp.fire=true;if(pad.aim!=null)inp.aim=pad.aim}}const near=EZ.nearUse(s,s.players[this.id]);if(inp.use&&near&&near.type==='counter'){inp.use=false;this.shop()}}
  this.acc+=ms;
  if(this.client){this.useQ=this.useQ||inp.use;this.dashQ=this.dashQ||inp.dash;if(this.acc>33){this.acc=0;N.send({t:'input',...inp,use:!!this.useQ,dash:!!this.dashQ});this.useQ=this.dashQ=false}}
  else{
   if(N.role||(this.mode!=='shop'&&!portrait)){this.inputs[this.id]=inp;EZ.step(s,this.inputs,dt);Object.values(this.inputs).forEach(i=>i.use=i.dash=false)}
   if(N.role&&this.acc>66){this.acc=0;N.broadcast({t:'state',s:JSON.parse(JSON.stringify(s,(k,v)=>k==='floor'?undefined:k==='friendly'?!!v:v))})}
   if(s.phase==='next'){this.playing=false;return this.scene.restart({run:true,carry:s.players,floor:s.level+1})}
  }
  this.phase();
  EZ.audio.watch(s,s.players[this.id]);
  this.render();
 }
 render(){
  const s=this.s,p=s.players[this.id],seen=new Set();
  const draw=(e,key,scale)=>{let o=this.sprites.get(e.id);if(!o){o=this.add.image(e.x,e.y,key).setScale(scale).setDepth(2);this.sprites.set(e.id,o)}const k=this.client&&Math.hypot(e.x-o.x,e.y-o.y)<90?.35:1;o.setPosition(o.x+(e.x-o.x)*k,o.y+(e.y-o.y)*k);seen.add(e.id);return o};
  const flash=(o,on)=>on?o.setTint(0xff4444):o.clearTint();
  Object.values(s.players).forEach(q=>draw(q,q.skin||'player',2.6).setAngle(q.hp>0?0:90).setFlipX(Math.cos(q.aim)<0).setVisible(q.hurt<=0||Math.floor(q.hurt*14)%2===0).setAlpha(q.dash>0?.5:1));
  s.enemies.forEach(e=>flash(draw(e,e.kind,2.6),e.hurt>0||e.wind>0).setAlpha(EZ.ENEMIES[e.kind].hide&&!e.aggro?.18:1));
  if(s.boss)flash(draw(s.boss,['boss','smelter','director','brood','operator'][s.level-1],4.5),s.boss.hurt>0);
  s.items.forEach(i=>draw(i,i.type,['crate','counter','keeper','gun'].includes(i.type)?3.5:2.5).setDepth(1.5));
  s.bullets.forEach(b=>draw(b,b.friendly?'bullet':'ebullet',3+b.size/2));
  Object.values(s.players).forEach(q=>{let t=this.tags.get(q.id);if(!t){t=this.add.text(0,0,q.name||'',{fontFamily:'Courier New,monospace',fontSize:'11px',fontStyle:'bold',color:'#fff',stroke:'#000',strokeThickness:3}).setOrigin(.5,1).setDepth(6);this.tags.set(q.id,t)}const o=this.sprites.get(q.id);t.setPosition(o.x,o.y-16)});
  this.tags.forEach((t,id)=>t.setVisible(!!s.players[id]));
  const me=this.sprites.get(this.id);this.eye.x=me.x;this.eye.y=me.y;
  this.drawFog();
  this.sprites.forEach((o,id)=>{if(!seen.has(id)){o.destroy();this.sprites.delete(id)}});
  const g=this.fx.clear();
  g.lineStyle(3,0xeeeeee).lineBetween(p.x,p.y,p.x+Math.cos(p.aim)*18,p.y+Math.sin(p.aim)*18);
  s.enemies.forEach(e=>{if(e.wind>0){g.lineStyle(2,0xd12b2b).strokeCircle(e.x,e.y,20);if(EZ.ENEMIES[e.kind].charges)g.lineBetween(e.x,e.y,e.x+Math.cos(e.a)*200,e.y+Math.sin(e.a)*200)}});
  s.ice.forEach(c=>g.fillStyle(0xdfe8ee,.28).fillEllipse(c.x,c.y,80,60));
  s.acid.forEach(c=>g.fillStyle(0xd12b2b,.55).fillCircle(c.x,c.y,16));
  s.vents.forEach(v=>{const t=(s.time+v.off)%3;g.fillStyle(t>2.4?0xd12b2b:0x000000,.9).fillCircle(v.x,v.y,t>2.4?20:11).lineStyle(2,t>1.6?0xd12b2b:0x777777).strokeCircle(v.x,v.y,t>1.6?20:12)});
  (s.marks||[]).forEach(m=>g.fillStyle(0xd12b2b,.35).fillRect(m.x-30,m.y-30,60,60).lineStyle(2,0xffffff).strokeRect(m.x-30,m.y-30,60,60));
  if(s.echo&&s.boss)g.fillStyle(0xd12b2b,.7).fillCircle(s.echo.x,s.echo.y,13).lineStyle(2,0xffffff).strokeCircle(s.echo.x,s.echo.y,16);
  this.slides.forEach(o=>{
   o.k=Math.max(0,Math.min(1,o.k+(o.open()?1:-1)*this.game.loop.delta/700));
   const x=Math.min(...o.d.map(c=>c[0]))*T,y=Math.min(...o.d.map(c=>c[1]))*T,flat=o.d.every(c=>c[1]===o.d[0][1]),len=o.d.length*T,half=len/2*(1-o.k*.92);
   [0,len-half].forEach(at=>{const r=flat?[x+at,y+4,half,T-8]:[x+4,y+at,T-8,half];g.fillStyle(o.col()).fillRect(...r).lineStyle(2,0x222222).strokeRect(...r)});
  });
  for(let n=0;n<p.barrier;n++)g.lineStyle(2,0xffffff,.8).strokeCircle(p.x,p.y,17+n*4);
  Object.values(s.players).forEach(q=>{if(q.hp<=0){g.lineStyle(3,0xd12b2b).strokeCircle(q.x,q.y,22);g.fillStyle(0xffffff).fillRect(q.x-20,q.y+20,40*q.revive_t/3,5)}});
  s.zaps.forEach(z=>{if(z.beam){g.lineStyle(10,0xd12b2b,.6).lineBetween(z.x,z.y,z.x2,z.y2).lineStyle(3,0xff3030).lineBetween(z.x,z.y,z.x2,z.y2);return}g.lineStyle(2,0xffffff);z.r?g.strokeCircle(z.x,z.y,z.r):g.lineBetween(z.x,z.y,z.x2,z.y2)});
  const b=s.boss;
  if(b&&b.state==='warn'){
   g.lineStyle(3,0xd12b2b);
   if(b.attack!=='fan'&&b.attack!=='charge')g.strokeCircle(b.x,b.y,48);
   else (b.attack==='fan'?[-.36,0,.36]:[0]).forEach(a=>g.lineBetween(b.x,b.y,b.x+Math.cos(b.angle+a)*200,b.y+Math.sin(b.angle+a)*200));
  }
  const h=this.hud.clear();
  for(let n=0;n<p.maxHp;n++)h.fillStyle(n<p.hp?0xd12b2b:0x333333).fillRect(10+n*20,10,16,16).lineStyle(2,0xeeeeee).strokeRect(10+n*20,10,16,16);
  if(b)h.fillStyle(0x000000,.7).fillRect(168,44,304,14).fillStyle(0xd12b2b).fillRect(170,46,300*Math.max(0,b.hp/b.maxHp),10);
  this.info.setText(`FLOOR ${s.level}\n${p.weapon.toUpperCase()} ${p.reloading>0?'reloading':p.ammo+'/'+EZ.mag(p)}\n\nCOINS ${p.coins}${p.barrier?'\nSHIELD x'+p.barrier:''}`).setY(32);
  for(let n=0;n<3;n++){const x=18+p.maxHp*20+n*11;h.fillStyle(n<p.extra?0xd12b2b:0x000000).fillRect(x,13,8,10).lineStyle(1,0xaaaaaa).strokeRect(x,13,8,10)}
  const max=EZ.mag(p),sw=Math.min(8,150/max);
  for(let n=0;n<max;n++)h.fillStyle(n<p.ammo?0xeeeeee:0x333333).fillRect(10+n*sw,70,Math.max(1,sw-2),9);
  this.btn.dash.t.setText(p.dashWait>0?p.dashWait.toFixed(1):'DASH');
  const t=EZ.nearUse(s,p);
  this.btn.use.c.setVisible(!!t);this.btn.use.t.setVisible(!!t);
  this.msg.setText(t?(t.type==='door'?'Boss door':t.type==='gun'?'Swap to '+t.gun:'Shop counter')+': press USE':s.wait||(p.hp<=0?'DOWNED: wait for a teammate':s.msgT>0?s.msg:''));
 }
}
EZ.game=new Phaser.Game({type:Phaser.AUTO,backgroundColor:'#000000',pixelArt:true,
 scale:{parent:'game',mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:VW,height:VH,fullscreenTarget:'wrap'},scene:Game});
})();
