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
const legs=[['...dd..dd...','...dd..dd...','..kkk..kkk..'],['..dd....dd..','.dd......dd.','.kk.....kkk.'],['....dddd....','....dddd....','...kkkkk....']];
const BODY={player:['....kkkk....','...kddddk...','..kddddddk..','..kdwkkwdk..','..kdwwwwdk..','...rrrrrr...','..ggrrgggg..','.wggwggwggw.','.w.gggggg.w.','...kkrrkk...','...gggggg...'],
 hazard:['....rrrr....','...rrrrrr...','..rrkkkkrr..','..rkwwkkkr..','..rkkkkkkr..','...rrrrrr...','..krrkkrrk..','.rrrrkkrrrr.','.k.rrrrrr.k.','...kwkkwk...','...rrrrrr...'],
 medic:['....wwww....','...wwrrww...','..wrrrrrrw..','..wwwrrwww..','..kwkwwkwk..','...wwwwww...','..lwwrrwwl..','.wwwrrrrwww.','.w.wwrrww.w.','...lwwwwl...','...wwwwww...'],
 shade:['.....kk.....','...kkkkkk...','..kkddddkk..','..kddddddk..','..kdrddrdk..','..kkddddkk..','.kkkkkkkkkk.','.kdkkrrkkdk.','.k.kkkkkk.k.','...kdkkdk...','..kkk..kkk..']};
for(const k in BODY){legs.forEach((l,i)=>ART[k+'_'+i]=BODY[k].concat(l));ART[k]=ART[k+'_0']}
Object.assign(ART,{
 g_pistol:['.wwwwww.','.ggggggg','.kk.....','.kk.....'],g_shotgun:['..........ww','dddwwwwwwwww','dddkgggggg..','dd..........'],
 g_smg:['.wwwwwww..','ggggggggww','..kk.dd...','..kk.dd...'],g_revolver:['...wwwwwww','.wwwgg....','.ddwgg....','dd........'],
 g_rifle:['....kkk......','dddwwwwwwwwww','ddddggkgg....','dd...kk......'],g_laser:['..rrrr.....','wwwwwwwwwrr','kkwrrrrwwrr','kk..kk.....'],
 g_minigun:['...wwwwwwwww','gggggkkkkkkk','gggggwwwwwww','kkgggkkkkkkk','kk.wwwwwwwww'],g_launcher:['..gggggggggr','ddgkkkkkkkgr','ddggggggggrr','...kk..kk...'],
 b_pistol:['.ww.','wwww','.ww.'],b_shotgun:['wr','rw'],b_smg:['gwwww'],b_revolver:['..www.','ggwwww','..www.'],b_rifle:['rrgggwwww'],
 b_minigun:['rwww'],b_launcher:['r..ggg..','rrwgggwr','r..ggg..'],
 puff0:['..ww..','.wwww.','wwwwww','.wwww.','..ww..'],puff1:['..ww.ww.','.wwwwwww','wwlwwlww','.wwwwwww','..ww.ww.'],puff2:['.l...ll.','ll..l...','...ww..l','l.......','..l..ll.'],
 keeper:['...kkkkkk...','..kkkkkkkk..','.kkwwwwwwkk.','..wkwwwwkw..','..wwwwwwww..','..wrrrrrrw..','...wwrrww...','.ddrddddrdd.','dddrddddrddd','ww.rddddr.ww','...rrrrrr...'],
 keeper2:['...kkkkkk...','..kkkkkkkk..','.kkwwwwwwkk.','..wwwwwwww..','..wkkwwkkw..','..wrrrrrrw.w','...wwrrww..d','.ddrddddrddd','dddrddddrdd.','ww.rddddr...','...rrrrrr...']});
const half=r=>r+[...r].reverse().join('');
const SPR={bat:['...... k....r k.k..k kkkkkk kkkkrk kk.kkk k...kw .....k','...... .....r ...k.k ..kkkk kkkkrk kkkkkk kk.kkw k....k'],
 crawler:['k..... .k..kk ..kggg .kggrg kkgggg ..ggww k.kggg .k.k.. k..k..','..k... .k..k. k..k..'],
 sentry:['...kkk ..kggg .kgwww .kwkrr .kgwww ..kggg .k.kww k..k.. k.kk..','.k.kww .k.k.. .kk...'],
 rusher:['r..... rr...k .rrkgg .kgggg kggrrg kggggg .kgkww ..gg.. .kk...','..gg.. ..kk..'],
 bomber:['.....r ....w. ...kkk ..kggg .kgwkg kggggg kgrrrr .kgggg ..k.k.','..kggg .k..k.'],
 spitter:['...kkk ..kggg .kwwgg kgwkgg kgggkk kgkrrr .kkrww ..kggg .kk.kk','.kgggg kk..k.'],
 hound:['k..... kk..kk .kgggg .kgrgg ..gggg ..kwww .kgggg .k..k. k...k.','..k.k. ..k.k.'],
 drone:['ww.... .wk... ..kkgg ..kgrr ..kgrr ..kkgg .wk..k ww....','.ww..k ......'],
 leech:['...... ....gg ...gww ..ggwk ..gggg ...grr ..g.gg .g..g.','g...g. ..g...'],
 pod:['....kk ...kgg ..kgrr .kgrrr .kgrrw kggrrr kkgggg k.kkkk','..kgrw .kgrww kgrrrr kkgggg k.kkkk'],
 turret:['.....w .....w ...kkk ..kggg wwgkrr ..kggg ...kkk ..kk.k .kk..k','...kkk .kk..k kk...k'],
 blinker:['....kk ...kww ..kwkw ..kwww g..krr .g.kgg ...kgg ..k..g','.g.krr g..kgg ...kgg .k...g'],
 hollow:['...www ..wwww .wwkkw .wkrkw .wwwww ..wkkk ...wkr ..k..k .k..k.','...k.k ..k.k.'],
 lurker:['r..... kr..kk .kkkgg ..kgrg ..kggg k.kgww kkkkgg k..kk. ...k..','k..kk. ..k...'],
 boss:['..w... ..ww.. ...kgg .kgwww kgwkkk kgwkrr kgwkkk kgwwww .kgggk kk.kgg kk.kk. kkk...','kk.kk. .kkk..'],
 smelter:['...kkk ..kggg .kgwwg kgwrgg kggggg kgkkkk kgkrrr kgkrwr kgkkkk .kgggg ..kk.. .kkk..','..kk.. ..kkk.'],
 director:['....ww ...www ...wkr ...wwk .kggwk kgggkw kg.gkk kg.kgg ww.kgg ...kk. ...kk. ..kkk.','...kk. ..kk.. .kkk..'],
 brood:['..g... ...g.. .kgggg kggrrg kgrwrg kggrrg kgggkk .kgkwk g.gggg g.grrg ..gg.g .g..g.','..g..g g...g.'],
 operator:['....rr ..wwww .wkkkk .wkwwr .wkwrr .wkwwr .wkkkk ..wwww r..wkk rr.wkr .rrwkk ..r.w. ...ww.','r.rwkk r...w. ..ww..']};
for(const k in SPR){const [a,b]=SPR[k].map(v=>v.split(' ')),two=a.slice(0,-b.length).concat(b);ART[k]=a.map(half);ART[k+'_1']=two.map(half)}
const ICON={heart:'.rr. rwrr rrrr .rrr ..rr ...r',food:'.... .www wrrr wwww kkkk .kkk',bowl:'..w. .w.. rrrr wwww .www ..ww',dmg:'...w ..ww ..wg .rww ..rk ...k',rate:'..ww .ww. wwww ..ww .ww. ww..',
 reload:'.www w... w..r w.rr w... .www',ammo:'.r.r .w.w .w.w .g.g gggg kkkk',speed:'..ww ..ww ..wr .www wwww gggg',dash:'.... lw.. .lww lwww .lww lw..',eye:'.... .www wkkr wkkk .www ....',
 shield:'wwww wrrw wrrr .wrr ..wr ...w',charm:'.rr. rrrr .rrr rr.r rr.r ...k',gun:'.... wwww gggg .kk. .k.. ....',coin:'.www wgg. wg.g wg.g wgg. .www',star:'...w ..ww wwwr .wrr .ww. ww..',boom:'r..r .rwr .wwr rwww .r.r r..r'};
for(const k in ICON)ART['i_'+k]=ICON[k].split(' ').map(half);
Object.assign(ART,Object.fromEntries(Object.entries({c_dash:'.... w.w. .w.w ..w. .w.w w.w.',c_use:'..ww ..ww wwww wwww .www ..ww',c_revive:'.ww. wwww wwrr wrrr .wrr ..ww',c_aim:'...w .www .w.. ww.w .w.. .www'}).map(([k,v])=>[k,v.split(' ').map(half)])));
const icon=(mods,name='')=>'i_'+(/Ramen/.test(name)?'bowl':/Sushi/.test(name)?'food':[['maxHp|heal|eat|vamp','heart'],['revive','charm'],['barrier|shield|inv','shield'],['gun','gun'],['explode|chain','boom'],['reload','reload'],['mag|slots|refill|extra','ammo'],['dmg|crit','dmg'],['rate|multi|back','rate'],['dash','dash'],['speed','speed'],['vision|cone|range','eye'],['coin|discount|magnet|shops','coin']].find(([re])=>new RegExp('^('+re+')').test(mods))?.[1]||'star');
Object.assign(ART,{chest0:['..............','..............','.kkkkkkkkkkkk.','kwwwwwwwwwwwwk','kggggggggggggk','kkkkkkrrkkkkkk','kggggkrrkggggk','kggggggggggggk','kkkkkkkkkkkkkk'],
 chest1:['..............','.kkkkkkkkkkkk.','kwwwwwwwwwwwwk','kwwwwwwwwwwwwk','kkkkkkrrkkkkkk','kggggkrrkggggk','kggggggggggggk','kkkkkkkkkkkkkk','..............'],
 chest2:['kwwwwwwwwwwwwk','kggggggggggggk','kkkkkkkkkkkkkk','.wwwwwwwwwwww.','kkwwwwwwwwwwkk','kggggkrrkggggk','kggggkkkkggggk','kggggggggggggk','kkkkkkkkkkkkkk'],
 shield:['.wwwwww.','wwrrrrww','wrrwwrrw','.wrrrrw.','..wrrw..','...ww...']});
ART.arm=['.ww.','wwww','.ww.','.dd.','.dd.','.rd.','.dd.','.dd.'];
const LINES={hi:['Going up? Buy something first.','Fresh stock. Mostly.','You look like you need a shield.','No refunds past this floor.'],buy:['Good choice.','Try not to die with it.','Pleasure doing business.'],poor:['Come back richer.','I don\'t do tabs.','Kill a few more, then we talk.'],sold:['That one is gone.','Sold. Should have been quicker.']},say=k=>LINES[k][Math.random()*LINES[k].length|0];
const COL={d:'#4a4a4a',l:'#b4b4b4',w:'#e8e8e8',g:'#777777',k:'#222222',r:'#d12b2b'};
class Game extends Phaser.Scene{
 constructor(){super('game')}
 init(d){this.carry=(d&&d.carry)||{};this.level=(d&&d.floor)||1;this.d=d||{}}
 create(){
  for(const k in ART)if(!this.textures.exists(k)){const a=ART[k],t=this.textures.createCanvas(k,a[0].length,a.length),c=t.getContext();
   a.forEach((row,y)=>[...row].forEach((ch,x)=>{if(COL[ch]){c.fillStyle=COL[ch];c.fillRect(x,y,1,1)}}));t.refresh();}
  const N=EZ.net,d=this.d;this.id=N.role?N.id:'p1';this.client=N.role==='client';this.playing=!!d.run;this.inputs={};this.acc=0;this.seen='';this.tags=new Map();
  const ids=d.ids||(N.role==='host'?N.members.map(m=>m.id):['p1']);
  EZ.diff=EZ.DIFF[d.diff]?d.diff:EZ.DIFF[profile.diff]?profile.diff:'hard';
  this.s=EZ.create(d.seed||Date.now()%1e9,ids,this.carry,this.level,d.shops);
  const who=N.role?N.members:[{id:'p1',...profile}];who.forEach(m=>{const q=this.s.players[m.id];if(q){q.name=m.name;q.skin=m.skin}});
  if(N.role==='host'&&d.run)N.broadcast({t:'start',diff:EZ.diff,seed:this.s.seed,shops:this.s.shops,floor:this.level,ids});
  N.on=(m,from)=>this.net(m,from);this.sprites=new Map();this.visited=new Set();this.freeze=0;this.dropIn=false;this.puffs=[];this.guns=new Map();this.walk=new Map();this.keeperImg=null;this.overlay=[];this.joy=null;this.aimId=null;this.mouse=false;this.icons=[];this.queued={};this.mode='menu';
  this.drawMap();
  this.fx=this.add.graphics().setDepth(4);
  const me=this.s.players[this.id],eye=this.eye={x:me.x,y:me.y};this.cameras.main.startFollow(eye,true,.15,.15).setBounds(0,0,W*T,H*T).centerOn(me.x,me.y);
  this.buildHud();this.map2=this.add.graphics().setScrollFactor(0).setDepth(10);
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
  this.clearOverlay();this.mode='menu';codeBox().style.display='none';nameBox().style.display=help?'none':'block';
  const add=o=>this.put(o,20),label=(x,y,s,n,c)=>add(this.text(x,y,s,n,c)).setOrigin(.5);
  const button=(x,y,w,h,s,fn,fill=0x17171c,edge=0x777777)=>{add(this.add.rectangle(x+3,y+4,w,h,0x000000));add(this.add.rectangle(x,y,w,h,fill).setStrokeStyle(2,edge)).setInteractive().on('pointerup',fn);label(x,y,s,h>36?17:13)};
  add(this.add.rectangle(320,180,VW,VH,0x08080b));
  for(let y=0;y<VH;y+=30)add(this.add.rectangle(320,y,VW,1,0x1c1c22));
  add(this.add.rectangle(485,190,196,276,0x2a2a30).setStrokeStyle(5,0x8a8a92));add(this.add.rectangle(485,195,160,246,0x3b1111));
  add(this.add.image(485,262,profile.skin).setScale(7));
  [-1,1].forEach(d=>{const door=add(this.add.rectangle(485+d*40,195,80,246,0x6b6b73).setStrokeStyle(2,0x222228));this.tweens.add({targets:door,x:485+d*104,scaleX:.3,duration:1400,hold:1800,repeatDelay:900,yoyo:true,repeat:-1,ease:'Sine.easeInOut'})});
  add(this.add.rectangle(485,34,90,28,0x000000).setStrokeStyle(2,0x8a8a92));label(485,34,'▲ 05',17,'#d12b2b');
  label(200,48,'ELEVATOR Z',46);add(this.add.rectangle(200,78,260,4,0xd12b2b));
  let best={};try{best=JSON.parse(localStorage.getItem('ezbest'))||{}}catch(e){}
  label(200,95,best.floor?`BEST: floor ${best.floor} · ${best.kills} kills`:'Five floors up.',12,'#999');
  if(help){label(200,195,'Left thumb: move\nRight thumb: hold to auto-aim,\ndrag to aim yourself\nDash button: dodge\nHand button: doors, shop, guns\nHeart button: revive a teammate',13);button(200,300,200,38,'Back',()=>this.menu());return}
  button(200,132,250,44,'▶  PLAY',()=>{this.clearOverlay();this.scene.restart({run:true})},0x8f1d1d,0xffffff);
  button(200,181,250,40,'MULTIPLAYER',()=>this.lobby());
  button(136,224,122,30,'How to play',()=>this.menu(true));
  button(264,224,122,30,EZ.audio.muted?'Sound: off':'Sound: on',()=>{EZ.audio.toggle();this.btn.mute.t.setText(EZ.audio.muted?'OFF':'♪');this.menu()});
  this.modes(200,262,profile.diff||'hard',k=>{profile.diff=k;save();this.menu()},add);
  SKINS.forEach((k,i)=>{const x=116+i*56;add(this.add.rectangle(x,308,48,48,0x17171c).setStrokeStyle(3,k===profile.skin?0xd12b2b:0x555555)).setInteractive().on('pointerup',()=>{profile.skin=k;save();this.menu()});add(this.add.image(x,308,k).setScale(3))});
 }
 modes(x,y,cur,pick,add){['easy','medium','hard'].forEach((k,i)=>{const bx=x+(i-1)*86,r=add(this.add.rectangle(bx,y,80,28,k===cur?0x8f1d1d:0x17171c).setStrokeStyle(2,k===cur?0xffffff:0x555555));if(pick)r.setInteractive().on('pointerup',()=>pick(k));add(this.text(bx,y,k.toUpperCase(),12)).setOrigin(.5)})}
 clearOverlay(){this.overlay.forEach(o=>o.destroy());this.overlay=[]}
 put(o,d=30){this.overlay.push(o.setScrollFactor(0).setDepth(d));return o}
 lobby(){
  const N=EZ.net;this.clearOverlay();this.mode='lobby';nameBox().style.display=N.role?'none':'block';nameBox().value=profile.name;codeBox().style.display=N.role?'none':'block';
  const label=(x,y,t,n,c)=>this.put(this.text(x,y,t,n,c),21).setOrigin(.5),button=(x,y,t,fn)=>{this.put(this.add.rectangle(x,y,200,38,0x1a1a1a),20).setStrokeStyle(2,0xeeeeee).setInteractive().on('pointerup',fn);label(x,y,t,15)};
  this.put(this.add.rectangle(320,180,640,360,0x000000),19);label(320,30,'MULTIPLAYER',26);label(320,N.role?14:74,N.role?'YOU: '+profile.name:'YOUR NAME',N.role?14:11,'#fff');label(320,N.role?62:56,N.status||'Create a room, or type a code and join',13,'#d12b2b');
  const mode=N.role==='client'?N.diff:profile.diff||'hard';this.modes(320,N.role?258:250,mode,N.role==='client'?null:k=>{profile.diff=k;save();if(N.role){N.diff=k;N.roster()}this.lobby()},o=>this.put(o,21));
  if(N.role){label(320,92,'ROOM CODE  '+N.code,22);N.members.forEach((m,i)=>label(320,120+i*24,(i+1)+'. '+m.name+(m.id===N.id?' (you)':'')+(m.id==='p1'?' - host':''),15));
   if(N.role==='host')button(210,300,'Start game',()=>{if(N.peer){N.started=true;this.scene.restart({run:true})}});else label(210,300,'Waiting for host',14,'#999');
   button(430,300,'Leave',()=>{N.leave();this.lobby()})}
  else{button(210,150,'Create room',()=>N.create(profile));button(430,150,'Join room',()=>{if(codeBox().value.trim())N.join(codeBox().value,profile)});button(320,320,'Back',()=>this.scene.restart({}))}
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
  else if(m.t==='start')this.scene.restart({run:true,diff:m.diff,seed:m.seed,shops:m.shops,floor:m.floor,ids:m.ids});
  else if(m.t==='state'&&this.playing&&m.s&&m.s.level===s.level&&m.s.players[this.id])Object.assign(s,m.s);
 }
 // Sounds, shake and screens follow the shared phase, so host, clients and solo behave alike.
 phase(){
  const s=this.s,was=this.seen,f=s.phase,me=s.players[this.id],N=EZ.net;
  EZ.audio.ride=f==='arrive'||f==='climb';
  if(f==='reward'&&me.picked&&this.cards){this.cards.forEach(o=>o.destroy());this.cards=null}
  if(f===was)return;this.seen=f;if(f==='boss')this.time.delayedCall(20,()=>this.bossIntro());
  if(f==='arrive'||f==='climb'){EZ.audio.play('lift');this.cameras.main.shake(3000,.004);this.clearOverlay();this.mode='play'}
  if(was==='arrive'){EZ.audio.play('ding');EZ.audio.play('slide')}
  if(f==='reward'){EZ.audio.play('slide');this.clearOverlay();this.mode='play';
   this.cards=me.offers.flatMap((id,i)=>{const u=EZ.UPGRADES[id],x=120+i*200,b=this.put(this.add.rectangle(x,112,190,84,0x111111,.95),34).setStrokeStyle(2,0xd12b2b).setInteractive(),t=this.put(this.text(x,112,u.name+'\n'+u.text,12),35).setOrigin(.5).setWordWrapWidth(175);
    b.on('pointerup',()=>this.client?N.send({t:'up',uid:id}):EZ.upgrade(s,this.id,id));t.setY(130);return[b,t,this.put(this.add.image(x,88,icon(String(u.mods),u.name)).setScale(3),36)]})}
  if(f==='dead'||f==='won'){this.mode='end';const again=this.client?[]:[['Play again',()=>this.scene.restart({run:true})]];
   const kills=me.runKills||0,sec=Math.round(me.runTime||0),time=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');let best={};try{best=JSON.parse(localStorage.getItem('ezbest'))||{}}catch(e){}
   best.floor=Math.max(best.floor||0,s.level);best.kills=Math.max(best.kills||0,kills);if(f==='won')best.time=Math.min(best.time||1e9,sec);try{localStorage.setItem('ezbest',JSON.stringify(best))}catch(e){}
   this.screen(f==='dead'?(N.role?'Party wiped':'You died'):'You escaped',`Floor ${s.level} · ${kills} kills · ${time}\nBest: floor ${best.floor} · ${best.kills} kills`+(this.client?'\nThe host can start a new run.':''),again.concat([['Main menu',()=>this.quit()]]))}
 }
 put(o,d){this.overlay.push(o.setScrollFactor(0).setDepth(d));return o}
 clearOverlay(){this.overlay.forEach(o=>o.destroy());this.overlay=[]}
 drawMap(){
  if(this.textures.exists('map'))this.textures.remove('map');
  const t=this.textures.createCanvas('map',W*16,H*16),c=t.getContext(),f=this.s.floor,rnd=EZ.rng(f.seed+1);
  const get=(x,y)=>x<0||y<0||x>=W||y>=H?0:f.tiles[y*W+x],q=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  q('#000',0,0,W*16,H*16);
  // 2.5D tiles: walls above floor show a tall front face, other walls show their top.
  // Per floor: slab, slab light, slab seam, face, face dark, face light, wall top, top edge
  const [fa,fb,seam,face,dark,lite,top,edge]=[['#2b2d31','#323439','#1a1b1e','#666a72','#3c3f45','#8b9099','#1d1f23','#a9aeb8'],
   ['#2a221f','#322926','#171210','#6b544b','#3f302a','#8f7468','#1f1715','#a88a7c'],['#3a4247','#434c52','#252b2f','#8a959c','#555f66','#c3cdd3','#2a3035','#dce6ec'],
   ['#231a1f','#2b2026','#140e11','#5e4450','#382830','#86647a','#1c1318','#a5809a'],['#160b0c','#1f0f10','#080303','#cfc8c8','#8a1717','#f4eeee','#220809','#e23030']][this.level-1];
  const open=(x,y)=>{const v=get(x,y);return v&&v!==3},L=this.level;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const X=x*16,Y=y*16,n=rnd();
   if(get(x,y)){
    q((x+y)%2?fa:fb,X,Y,16,16);q(seam,X,Y+15,16,1);q(seam,X+15,Y,1,16);q('rgba(255,255,255,.07)',X,Y,15,1);q('rgba(255,255,255,.05)',X,Y,1,15);
    for(let k=0;k<4;k++)q(k%2?seam:'rgba(255,255,255,.08)',X+1+(rnd()*13|0),Y+1+(rnd()*13|0),2,1);
    if(n<.06){q(seam,X+3,Y+4,5,1);q(seam,X+7,Y+5,1,4);q(seam,X+8,Y+9,4,1)}
    else if(n<.085){if(L===1){q('#111',X+2,Y+3,12,10);for(let k=4;k<12;k+=3)q('#565a61',X+3,Y+k,10,1)}else if(L===2){q('#6e1c1c',X+4,Y+5,8,6);q('#a52a2a',X+6,Y+4,4,8)}else if(L===3){q('#d12b2b',X+2,Y+7,12,2);q('#fff',X+6,Y+7,3,2)}else if(L===4){q('#4a3440',X+3,Y+4,9,8);q('#c9b6c0',X+6,Y+6,3,3)}else{q('#eee',X+4,Y+3,8,7);q('#000',X+5,Y+5,2,3);q('#000',X+9,Y+5,2,3);q('#eee',X+6,Y+10,4,2)}}
    else if(n<.11&&L===5){q('#8a1010',X+2,Y+5,11,6);q('#c21c1c',X+5,Y+3,5,11)}
    if(!open(x,y-1)){q('rgba(0,0,0,.55)',X,Y,16,4);q('rgba(0,0,0,.3)',X,Y+4,16,4)}
    if(!open(x-1,y))q('rgba(0,0,0,.35)',X,Y,4,16);
    continue}
   if(open(x,y+1)){
    q(face,X,Y,16,16);q(edge,X,Y,16,3);q(lite,X,Y+3,16,1);q(dark,X,Y+13,16,3);q('#000',X,Y+15,16,1);
    if(L===2||L===4){q(dark,X,Y+8,16,1);q(dark,X+(x%2?4:11),Y+4,1,4);q(dark,X+(x%2?11:4),Y+9,1,4)}else{q(dark,X,Y+4,1,9);q(lite,X+1,Y+4,1,9);q(dark,X+3,Y+5,1,1);q(dark,X+12,Y+5,1,1)}
    if(n<.14){if(L===1){q('#111',X+4,Y+6,9,5);q('#d12b2b',X+5,Y+7,2,2);q('#ddd',X+9,Y+7,3,1)}else if(L===3){q('#111',X+3,Y+5,10,7);q(n<.07?'#d12b2b':'#fff',X+5,Y+7,6,3)}else if(L===5){const h=4+rnd()*9|0;q('#a80f0f',X+3,Y+3,3,h);q('#d12b2b',X+10,Y+3,2,h/2)}else if(L===4){q('#c9b6c0',X+6,Y+5,4,6);q('#2a1a22',X+7,Y+7,2,2)}else{q('#8a2020',X+2,Y+6,12,2);q('#b98d7c',X+7,Y+3,2,10)}}
    continue}
   if(![-1,0,1].some(a=>[-1,0,1].some(b=>open(x+a,y+b))))continue;
   q(top,X,Y,16,16);q('rgba(255,255,255,.06)',X+1,Y+1,14,6);
   if(open(x,y-1)){q(edge,X,Y,16,3);q('#000',X,Y,16,1)}
   if(open(x-1,y))q(edge,X,Y,3,16);
   if(open(x+1,y))q(edge,X+13,Y,3,16);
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
  this.add.rectangle(4,4,156,92,0x000000,.55).setOrigin(0).setStrokeStyle(2,0x555555).setScrollFactor(0).setDepth(9);this.comboText=this.text(VW/2,92,'',18,'#ff4444').setOrigin(.5);
  this.btn={rev:btn(482,184,32,''),dash:btn(432,308,36,''),use:btn(560,184,32,''),full:btn(320,22,16,'[ ]'),mute:btn(362,22,16,EZ.audio.muted?'OFF':'♪')};
  for(const [k,key] of [['dash','c_dash'],['use','c_use'],['rev','c_revive']]){const b=this.btn[k];b.i=this.add.image(b.x,b.y,key).setScale(5).setScrollFactor(0).setDepth(11)}
  const ring=x=>this.add.circle(x,276,52,0x000000,.35).setStrokeStyle(2,0xaaaaaa).setScrollFactor(0).setDepth(10),nub=x=>this.add.circle(x,276,22,0xcccccc,.6).setScrollFactor(0).setDepth(11);
  this.c1={x:90,y:276};this.c2={x:552,y:276};this.r1=ring(90);this.r2=ring(552);this.knob=nub(90);this.aimKnob=nub(552).setFillStyle(0xd12b2b,.8);this.add.image(552,276,'c_aim').setScale(4).setScrollFactor(0).setDepth(12).setName('aim');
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
 bossIntro(){
  const s=this.s,name=['THE WARDEN','THE SMELTER','THE DIRECTOR','THE BROOD MOTHER','THE OPERATOR'][s.level-1],fix=(o,d)=>o.setScrollFactor(0).setDepth(d),all=[];
  [-1,1].forEach(d=>{const bar=fix(this.add.rectangle(320,180+d*220,660,80,0x000000),40);all.push(bar);this.tweens.add({targets:bar,y:180+d*145,duration:250})});
  const band=fix(this.add.rectangle(320,180,660,76,0x8f1d1d,.85),41).setScale(1,0),title=fix(this.text(320,172,name,40),42).setOrigin(.5).setScale(4).setAlpha(0),sub=fix(this.text(320,205,'FLOOR '+s.level+' BOSS',13),42).setOrigin(.5).setAlpha(0);all.push(band,title,sub);
  this.tweens.add({targets:band,scaleY:1,delay:250,duration:150});this.tweens.add({targets:title,scale:1,alpha:1,delay:350,duration:260,ease:'Cubic.easeIn'});this.tweens.add({targets:sub,alpha:1,delay:700,duration:200});
  EZ.audio.play('door');this.time.delayedCall(610,()=>{EZ.audio.play('boom');this.cameras.main.shake(420,.018)});
  this.time.delayedCall(1800,()=>all.forEach(o=>o.destroy()));if(!EZ.net.role)this.freeze=1.8;
 }
 minimap(){
  const s=this.s,m=this.map2,K=.9,X=556,Y=36,all=Object.values(s.players),inside=(p,r)=>p.x>r.x*T&&p.x<(r.x+r.w)*T&&p.y>r.y*T&&p.y<(r.y+r.h)*T;
  m.clear().fillStyle(0x000000,.55).fillRect(X-3,Y-3,W*K+6,H*K+6).lineStyle(1,0x666666).strokeRect(X-3,Y-3,W*K+6,H*K+6);
  s.floor.rooms.forEach((r,n)=>{const here=all.some(p=>inside(p,r));if(here)this.visited.add(n);if(!this.visited.has(n))return;
   m.fillStyle(r.type==='boss'?0x8f1d1d:here?0xcccccc:0x666666).fillRect(X+r.x*K,Y+r.y*K,r.w*K,r.h*K);if(['shop','gun','treasure'].includes(r.type))m.fillStyle(r.type==='shop'?0xffffff:r.type==='gun'?0xd12b2b:0x222222).fillRect(X+r.cx*K-2,Y+r.cy*K-2,4,4)});
  all.forEach(p=>m.fillStyle(p.id===this.id?0xff3030:0xffffff).fillCircle(X+p.x/T*K,Y+p.y/T*K,p.id===this.id?2.6:2));
 }
 shopIntro(){
  this.clearOverlay();this.mode='shopintro';this.joy=this.aimId=null;const id=this.intro=(this.intro||0)+1,add=(o,d)=>this.put(o,d),move=(o,cfg)=>this.tweens.add({targets:o,...cfg});
  add(this.add.rectangle(320,180,640,360,0x1a0c0c),20);for(let k=0;k<9;k++)add(this.add.rectangle(40+k*70,180,26,360,0x2a1010),20);
  const keeper=add(this.add.image(320,200,'keeper').setScale(1),21),arm=add(this.add.image(382,205,'arm').setOrigin(.5,1).setScale(9).setAlpha(0),22),line=add(this.text(320,318,say('hi'),17),23).setOrigin(.5).setAlpha(0);
  add(this.add.rectangle(320,326,640,70,0x000000,.7),21);
  [-1,1].forEach(d=>{const half=add(this.add.rectangle(320+d*160,180,322,360,0x55565e).setStrokeStyle(4,0x17171c),30),trim=add(this.add.rectangle(320+d*8,180,12,360,0xd12b2b),31),sign=add(this.text(320+d*66,150,d<0?'SH':'OP',54),32).setOrigin(.5);
   move([half,trim,sign],{x:'+='+d*340,delay:450,duration:750,ease:'Cubic.easeInOut'})});
  EZ.audio.play('door');this.time.delayedCall(450,()=>EZ.audio.play('slide'));this.cameras.main.shake(250,.006);
  move(keeper,{scale:13,delay:600,duration:550,ease:'Back.easeOut'});
  move(arm,{alpha:1,delay:1100,duration:80});move(arm,{angle:{from:5,to:55},delay:1150,duration:170,yoyo:true,repeat:3});move(line,{alpha:1,delay:1150,duration:200});
  this.time.delayedCall(2500,()=>move([arm,line],{alpha:0,duration:150}));
  this.time.delayedCall(2550,()=>move(keeper,{x:500,y:148,scale:9,duration:400,ease:'Bounce.easeOut'}));
  this.time.delayedCall(2980,()=>{if(this.mode==='shopintro'&&this.intro===id){this.dropIn=true;this.shop(line.text)}});
 }
 shop(note=say('hi')){
  this.overlay.forEach(o=>o.destroy());this.overlay=[];this.mode='shop';this.joy=this.aimId=null;
  const s=this.s,p=s.players[this.id],add=o=>(this.overlay.push(o.setScrollFactor(0).setDepth(20)),o);
  add(this.add.rectangle(320,180,600,330,0x0a0a0a,.97).setStrokeStyle(3,0xeeeeee));
  this.keeperImg=this.add.image(500,148,'keeper').setScale(9);add(this.keeperImg);add(this.add.image(500,214,'counter').setScale(10));
  add(this.text(230,40,'SHOP    Coins '+p.coins,20)).setOrigin(.5);add(this.text(500,270,note,13)).setOrigin(.5).setWordWrapWidth(180);
  const button=(y,label,color,fn)=>{add(this.add.rectangle(230,y,330,52,color).setStrokeStyle(2,0xeeeeee)).setInteractive().on('pointerup',fn);add(this.text(230,y,label,14)).setOrigin(.5)};
  s.stock.forEach((it,n)=>this.time.delayedCall(0,()=>this.mode==='shop'&&this.put(this.add.image(46,92+n*62,icon(it.mods,it.name)).setScale(3.5),40)));
  s.stock.forEach((it,n)=>button(92+n*62,it.sold?it.name+'  (sold)':it.name+'  '+EZ.price(it,p),it.sold?0x111111:0x2a2a2a,()=>{if(this.client){EZ.net.send({t:'buy',n});this.time.delayedCall(300,()=>this.mode==='shop'&&this.shop('Sent to host.'));return}const ok=EZ.buy(s,this.id,n);this.shop(say(ok?'buy':it.sold?'sold':'poor'))}));
  if(this.dropIn){this.dropIn=false;this.time.delayedCall(20,()=>this.mode==='shop'&&this.overlay.forEach(o=>{const y=o.y;o.y=y-360;this.tweens.add({targets:o,y,duration:420,ease:'Back.easeOut'})}))}
  button(300,'Leave',0x551515,()=>{this.overlay.forEach(o=>o.destroy());this.overlay=[];this.mode='play'});
 }
 down(p){
  const hit=b=>Math.hypot(p.x-b.x,p.y-b.y)<b.r+6;
  if(hit(this.btn.mute)){EZ.audio.toggle();this.btn.mute.t.setText(EZ.audio.muted?'OFF':'♪');return}
  if(hit(this.btn.full)){this.scale.isFullscreen?this.scale.stopFullscreen():this.scale.startFullscreen();return}
  if(this.mode!=='play')return;
  if(!p.wasTouch){if(p.rightButtonDown())this.queued.dash=true;else{this.aimId=p.id;this.mouse=true}return}
  if(EZ.nearUse(this.s,this.s.players[this.id])&&hit(this.btn.use))this.queued.use=true;
  else if(this.btn.rev.c.visible&&hit(this.btn.rev))this.queued.use=true;
  else if(hit(this.btn.dash))this.queued.dash=true;
  else if(p.y>150){const c={x:Math.max(60,Math.min(VW-60,p.x)),y:Math.max(200,Math.min(304,p.y))};if(p.x<VW/2){this.joy=p.id;this.c1=c}else{this.aimId=p.id;this.mouse=false;this.c2=c}}
 }
 up(p){if(p.id===this.joy)this.joy=null;if(p.id===this.aimId)this.aimId=null}
 readInput(){
  const k=this.keys,J=Phaser.Input.Keyboard.JustDown,i={
   mx:(k.D.isDown||k.RIGHT.isDown)-(k.A.isDown||k.LEFT.isDown),my:(k.S.isDown||k.DOWN.isDown)-(k.W.isDown||k.UP.isDown),
   use:J(k.E)||this.queued.use,dash:J(k.SPACE)||J(k.SHIFT)||this.queued.dash};
  const ptr=id=>this.input.manager.pointers.find(p=>p.id===id);
  const stick=(id,c,knob)=>{const p=ptr(id);let x=(p.x-c.x)/40,y=(p.y-c.y)/40;const m=Math.max(1,Math.hypot(x,y));x/=m;y/=m;knob.setPosition(c.x+x*40,c.y+y*40);return[x,y]};
  if(this.joy===null)this.c1={x:90,y:276};if(this.aimId===null)this.c2={x:552,y:276};
  for(const [r,k,c] of [[this.r1,this.knob,this.c1],[this.r2,this.aimKnob,this.c2]]){r.setPosition(c.x,c.y);k.setPosition(c.x,c.y)}
  if(this.joy!==null)[i.mx,i.my]=stick(this.joy,this.c1,this.knob);
  if(this.aimId!==null){
   if(this.mouse){const p=ptr(this.aimId),me=this.s.players[this.id],c=this.cameras.main;i.aim=Math.atan2(p.y+c.scrollY-me.y,p.x+c.scrollX-me.x);i.fire=true}
   else{const [x,y]=stick(this.aimId,this.c2,this.aimKnob);if(Math.hypot(x,y)>.3){i.aim=Math.atan2(y,x);i.fire=true}
    else{const me=this.s.players[this.id],d=e=>Math.hypot(e.x-me.x,e.y-me.y),e=this.s.enemies.concat(this.s.boss||[]).filter(e=>d(e)<260).sort((a,b)=>d(a)-d(b))[0];if(e){i.aim=Math.atan2(e.y-me.y,e.x-me.x);i.fire=true}}}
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
  let g=null;try{g=[...(navigator.getGamepads?navigator.getGamepads():[])].find(q=>q&&q.connected)}catch(e){} // blocked in some embedded pages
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
 place(el,x,y,w,h){
  const cv=this.game.canvas;if(!cv||el.style.display==='none')return;const r=cv.getBoundingClientRect(),k=r.width/640;
  Object.assign(el.style,{left:r.left+(x-w/2)*k+'px',top:r.top+(y-h/2)*k+'px',width:w*k+'px',height:h*k+'px',fontSize:h*.55*k+'px',bottom:'auto',transform:'none',padding:'0',boxSizing:'border-box'});
 }
 update(_,ms){
  if(this.mode==='lobby'){this.place(nameBox(),320,100,200,30);this.place(codeBox(),320,200,130,34)}else if(this.mode==='menu')this.place(nameBox(),485,345,170,24);
  const s=this.s,N=EZ.net,portrait=window.innerHeight>window.innerWidth,dt=Math.min(ms/1000,.04);
  const pad=this.pad();
  if(!this.playing)return this.render();
  let inp={};
  if(this.mode==='play'&&!portrait){inp=this.readInput();if(pad){inp.mx=inp.mx||pad.mx;inp.my=inp.my||pad.my;inp.dash=inp.dash||pad.dash;inp.use=inp.use||pad.use;if(pad.fire){inp.fire=true;if(pad.aim!=null)inp.aim=pad.aim}}const near=EZ.nearUse(s,s.players[this.id]);if(inp.use&&near&&near.type==='counter'){inp.use=false;this.shopIntro()}}
  this.acc+=ms;
  if(this.client){this.useQ=this.useQ||inp.use;this.dashQ=this.dashQ||inp.dash;if(this.acc>33){this.acc=0;N.send({t:'input',...inp,use:!!this.useQ,dash:!!this.dashQ});this.useQ=this.dashQ=false}}
  else{
   if(this.freeze>0&&!N.role)this.freeze-=dt;else if(N.role||(!this.mode.startsWith('shop')&&!portrait)){this.inputs[this.id]=inp;EZ.step(s,this.inputs,dt);Object.values(this.inputs).forEach(i=>i.use=i.dash=false)}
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
  Object.values(s.players).forEach(q=>draw(q,q.skin||'player',2.3).setAngle(q.hp>0?0:90).setFlipX(Math.cos(q.aim)<0).setVisible(q.hurt<=0||Math.floor(q.hurt*14)%2===0).setAlpha(q.dash>0?.5:1));
  const tick=this.time.now||0,frame=(k,i)=>ART[k+'_1']&&Math.floor(tick/(k==='bat'?90:200)+i)%2?k+'_1':k;
  const gone=this.foes||new Map();this.foes=new Map(s.enemies.map(e=>[e.id,{x:e.x,y:e.y}]));
  gone.forEach((q,id)=>{if(this.foes.has(id))return;EZ.audio.play('kill');this.cameras.main.shake(90,.006);if(!EZ.net.role)this.freeze=.05;for(let k=0;k<7;k++)this.puffs.push({born:tick,vx:Math.cos(k*.9)*26,vy:Math.sin(k*.9)*26,img:this.add.image(q.x,q.y,'puff0').setScale(5).setDepth(3)})});
  s.enemies.forEach(e=>{const o=draw(e,e.kind,2.6).setTexture(frame(e.kind,e.id)),d=EZ.ENEMIES[e.kind];if(e.kind==='bat')o.y+=Math.sin(tick/90+e.id)*4;
   if(d.charges&&e.wind>0){o.x+=Math.sin(tick/18)*2.5;o.setScale(3.1,2.1)}else if(e.go>0){o.setScale(3.2,2.3);if(tick>(o.next||0)){o.next=tick+40;this.puffs.push({born:tick,img:this.add.image(o.x,o.y+6,'puff0').setScale(4).setDepth(1.8)});this.puffs.push({born:tick+120,img:this.add.image(o.x,o.y,o.texture.key).setScale(2.6).setDepth(1.7),ghost:true})}}else o.setScale(2.6)});
  s.enemies.forEach(e=>flash(this.sprites.get(e.id),e.hurt>0||e.wind>0).setAlpha(EZ.ENEMIES[e.kind].hide&&!e.aggro?.18:1));
  if(s.boss){const k=['boss','smelter','director','brood','operator'][s.level-1],fast=s.boss.state==='charge';flash(draw(s.boss,k,4.5).setTexture(frame(k,0)).setScale(4.5*(fast?1.15:1),4.5+Math.sin(tick/220)*.18),s.boss.hurt>0);
   if(fast&&tick>(this.bossPuff||0)){this.bossPuff=tick+50;this.puffs.push({born:tick,img:this.add.image(s.boss.x,s.boss.y+18,'puff0').setScale(8).setDepth(1.8)})}}
  const now=this.time.now||0,alt=now%2400>2000?'keeper2':'keeper';if(this.keeperImg&&this.keeperImg.active)this.keeperImg.setTexture(alt).setY(148+Math.sin(now/300)*3);
  s.items.forEach(i=>{const o=draw(i,i.type==='gun'?'g_'+i.gun:i.type,['crate','counter','gun'].includes(i.type)?3.5:i.type==='keeper'?3:2.5).setDepth(1.5);
   if(i.type==='chest')o.setTexture('chest'+(!i.open?0:i.open<.45?1:2)).setScale(2.6*(i.open>0&&i.open<.45?1+Math.sin(now/25)*.08:1)).setAlpha(Math.min(1,(2.2-(i.open||0))*3));
   if(i.type==='gun'){const c=Math.cos(now/260+i.id);o.setScale(3*Math.max(.15,Math.abs(c)),3).setFlipX(c<0)}
   if(i.type==='keeper')o.setTexture(alt).setScale(3,3+Math.sin(now/300)*.12);
   if(i.type==='coin')o.setScale(2.5*Math.max(.25,Math.abs(Math.cos(now/120+i.id))),i.wait>0?3.2:2.5)});
  s.bullets.forEach(b=>{if(!b.friendly)return draw(b,'ebullet',3+b.size/2);const k=b.w&&this.textures.exists('b_'+b.w)?'b_'+b.w:'bullet';draw(b,k,2.4+b.size/3).setRotation(Math.atan2(b.vy,b.vx))});
  // walking frames, held guns and dash smoke
  Object.values(s.players).forEach(q=>{const o=this.sprites.get(q.id),w=this.walk.get(q.id)||{x:q.x,y:q.y,t:0,puff:0};this.walk.set(q.id,w);
   if(Math.hypot(q.x-w.x,q.y-w.y)>.3)w.t=now+130;w.x=q.x;w.y=q.y;
   o.setTexture((q.skin||'player')+'_'+(q.hp>0&&w.t>now?1+(Math.floor(now/110)%2):0));
   let gun=this.guns.get(q.id);if(!gun){gun=this.add.image(0,0,'g_pistol').setOrigin(.2,.5).setScale(2).setDepth(2.5);this.guns.set(q.id,gun)}
   const W2=EZ.WEAPONS[q.weapon],back=q.cool>W2.rate*(q.rate||1)-.07?4:0,dx=Math.cos(q.aim),dy=Math.sin(q.aim);
   gun.setTexture('g_'+q.weapon).setPosition(o.x+dx*(8-back),o.y+4+dy*(8-back)).setRotation(q.aim).setFlipY(dx<0).setVisible(q.hp>0);
   if(q.dash>0&&now>w.puff){w.puff=now+45;this.puffs.push({born:now,img:this.add.image(o.x,o.y+8,'puff0').setScale(4).setDepth(1.8)})}});
  this.guns.forEach((gun,id)=>{if(!s.players[id]){gun.destroy();this.guns.delete(id)}});
  this.puffs=this.puffs.filter(f=>{const age=Math.max(0,(now-f.born)/360);if(age>=1){f.img.destroy();return false}if(f.ghost)f.img.setAlpha(.45*(1-age));else{f.img.setTexture('puff'+Math.floor(age*3)).setAlpha(1-age*.6).setScale(4+age*2);if(f.vx){f.img.x+=f.vx*.03;f.img.y+=f.vy*.03}}return true});
  Object.values(s.players).forEach(q=>{let t=this.tags.get(q.id);if(!t){t=this.add.text(0,0,q.name||'',{fontFamily:'Courier New,monospace',fontSize:'11px',fontStyle:'bold',color:'#fff',stroke:'#000',strokeThickness:3}).setOrigin(.5,1).setDepth(6);this.tags.set(q.id,t)}const o=this.sprites.get(q.id);t.setPosition(o.x,o.y-16)});
  this.tags.forEach((t,id)=>t.setVisible(!!s.players[id]));
  const me=this.sprites.get(this.id);this.eye.x=me.x;this.eye.y=me.y;
  this.drawFog();this.minimap();
  this.sprites.forEach((o,id)=>{if(!seen.has(id)){o.destroy();this.sprites.delete(id)}});
  const g=this.fx.clear();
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
  s.items.forEach(i=>{if(i.type!=='chest'||!(i.open>.3&&i.open<1.8))return;const a=Math.min(1,(1.8-i.open)*1.5);
   for(let k=-3;k<=3;k++){const t=-1.571+k*.33+Math.sin(s.time*3+k)*.05;g.fillStyle(0xffffff,.22*a).fillTriangle(i.x,i.y,i.x+Math.cos(t-.09)*70,i.y+Math.sin(t-.09)*70,i.x+Math.cos(t+.09)*70,i.y+Math.sin(t+.09)*70)}g.fillStyle(0xffffff,.7*a).fillCircle(i.x,i.y-4,9)});
  s.enemies.forEach(e=>{if(e.wind>0&&EZ.ENEMIES[e.kind].charges)g.lineStyle(3,0xd12b2b,.6).lineBetween(e.x,e.y,e.x+Math.cos(e.a)*90,e.y+Math.sin(e.a)*90)});
  const me2=s.players[this.id];if(me2.shots>(this.shots??me2.shots)&&['shotgun','launcher','laser','revolver'].includes(me2.weapon))this.cameras.main.shake(100,me2.weapon==='laser'?.008:.005);this.shots=me2.shots;
  this.comboText.setText(s.combo>1?'COMBO x'+s.combo:'').setScale(1+Math.max(0,s.comboT-2.8)*2);
  Object.values(s.players).forEach(q=>{
   if(q.charge>0){let d=0;const dx=Math.cos(q.aim),dy=Math.sin(q.aim);while(d<520&&!EZ.solid(s,q.x+dx*d,q.y+dy*d))d+=6;g.lineStyle(2,0xffffff,Math.min(1,q.charge/.45)).lineBetween(q.x,q.y,q.x+dx*d,q.y+dy*d)}
   if(q.id!==this.id)for(let k=0;k<q.maxHp;k++)g.fillStyle(k<q.hp?0xd12b2b:0x333333).fillRect(q.x-q.maxHp*4+k*8,q.y-34,6,5)});
  const down=me2.hp>0&&Object.values(s.players).some(q=>q.hp<=0&&Math.hypot(q.x-me2.x,q.y-me2.y)<55),R=this.btn.rev;R.c.setVisible(down);R.i.setVisible(down);R.t.setVisible(down);this.btn.use.i.setVisible(this.btn.use.c.visible);
  s.zaps.forEach(z=>{if(z.beam){g.lineStyle(10,0xd12b2b,.6).lineBetween(z.x,z.y,z.x2,z.y2).lineStyle(3,0xff3030).lineBetween(z.x,z.y,z.x2,z.y2).lineStyle(1,0xffffff).lineBetween(z.x,z.y,z.x2,z.y2).fillStyle(0xffffff).fillCircle(z.x2,z.y2,5);return}g.lineStyle(2,0xffffff);z.r?g.strokeCircle(z.x,z.y,z.r):g.lineBetween(z.x,z.y,z.x2,z.y2)});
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
