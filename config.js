(function(){const EZ=globalThis.EZ={};
EZ.T=32;EZ.CW=16;EZ.CH=12;EZ.GRID=5;EZ.W=80;EZ.H=86;
EZ.WEAPONS={pistol:{dmg:12,rate:.3,reload:1.1,mag:12,range:300,speed:460,pellets:1,spread:.03},
 shotgun:{dmg:9,rate:.75,reload:1.5,mag:3,range:190,speed:420,pellets:6,spread:.55},
 smg:{dmg:7,rate:.1,reload:1.4,mag:24,range:260,speed:500,pellets:1,spread:.18},
 revolver:{dmg:32,rate:.55,reload:1.7,mag:6,range:380,speed:620,pellets:1,spread:0},
 rifle:{dmg:22,rate:.4,mag:10,range:420,speed:700,pellets:1,spread:0,pierce:1},
 laser:{dmg:45,rate:.7,mag:18,range:520,speed:900,pellets:1,spread:0,beam:1,cost:4},
 minigun:{dmg:5,rate:.06,mag:50,range:230,speed:480,pellets:1,spread:.32},
 launcher:{dmg:35,rate:.9,mag:4,range:320,speed:300,pellets:1,spread:0,explode:60}};
EZ.ENEMIES={crawler:{hp:30,speed:125,r:11,reach:28,windup:.3,cool:.8,coin:4},
 sentry:{hp:45,speed:75,r:12,reach:240,windup:.45,cool:1.2,coin:6,shoots:true},
 rusher:{hp:36,speed:70,r:12,reach:200,windup:.55,cool:1.3,coin:7,charges:430},
 bomber:{hp:28,speed:140,r:11,reach:45,windup:.6,cool:1,coin:6,boom:70},
 spitter:{hp:60,speed:60,r:12,reach:260,windup:.6,cool:1.6,coin:8,shoots:true,spread:3},
 turret:{hp:70,speed:0,r:12,reach:300,windup:.55,cool:1.5,coin:9,shoots:true,spread:5},
 blinker:{hp:45,speed:80,r:11,reach:30,windup:.45,cool:1.6,coin:9,blink:true},
 hound:{hp:32,speed:115,r:10,reach:150,windup:.35,cool:.9,coin:8,charges:350},
 drone:{hp:40,speed:105,r:10,reach:220,windup:.35,cool:1,coin:9,shoots:true,strafe:true},
 leech:{hp:16,speed:170,r:8,reach:22,windup:.22,cool:.7,coin:3},
 pod:{hp:90,speed:0,r:13,reach:0,windup:1,cool:3.5,coin:12,spawns:'leech'},
 hollow:{hp:55,speed:150,r:11,reach:170,windup:.3,cool:1,coin:12,charges:500,hide:130},
 bat:{hp:18,speed:150,r:9,reach:110,windup:.25,cool:.9,coin:4,charges:330,strafe:true},
 lurker:{hp:65,speed:60,r:12,reach:160,windup:.4,cool:1.1,coin:11,charges:460,hide:105}};
EZ.DIFF={easy:{hp:5,price:.7,coin:1.5},medium:{hp:4,price:.85,coin:1.25},hard:{hp:3,price:1,coin:1}};EZ.diff='hard';
EZ.FINAL=5;EZ.COIN_SCALE=[1,1.5,2,2.5,3];EZ.BUILT=5;
EZ.SHOP=`Sushi: +1 health|115|eat+1
Ramen: +2 health|190|eat+2
Heart jar: +1 max heart|220|maxHp+1 eat+1
+4 ammo slots|50|slots+4
+8 ammo slots|90|slots+8
Riot shield|60|barrier+1\nLucky charm (saves your life once)|140|revive+1
Mystery gun|90|gun
Gun oil: faster reload|70|reload*.75
Running shoes: speed|80|speed*1.15
Lamp battery: vision|60|vision*1.2
Energy drink: dash|85|dashCd*.75
Sharpener: +20% damage|110|dmg*1.2
Trigger spring: fire rate|100|rate*.85`.split('\n').map(l=>{const [name,cost,mods]=l.split('|');return{name,cost:+cost,mods}});
// Player stats that upgrades change.
EZ.BASE={dmg:1,rate:1,reload:1,mag:1,bspd:1,range:1,spread:0,multi:0,pierce:0,bounce:0,crit:0,critMul:2,explode:0,chain:0,homing:0,knock:0,size:0,back:0,
 speed:165,dashCd:3,dashTime:.16,dashDmg:0,dashReload:0,maxHp:3,heal:0,inv:1,shield:0,revive:0,vamp:0,magnet:0,coinMul:1,discount:1,refills0:0,slots:0,extra:0,vision:1,cone:1,shops:0};
// icon|name|text|changes
EZ.UPGRADES=`TB|Twin barrels (rare)|Fire 3 ways, a bit slower|multi+2 rate*1.15
RS|Ricochet storm (rare)|Shots bounce and pierce|bounce+2 pierce+1
LR|Living rounds (rare)|Shots seek and explode|homing+1 explode+40
HR|Hollow rounds|+35% damage|dmg*1.35
HS|Heavy slugs|+70% damage, slower fire|dmg*1.7 rate*1.3
HT|Hair trigger|Fire 25% faster|rate*.75
OC|Overclock|Much faster, less accurate|rate*.65 spread+.12
QH|Quick hands|Fire 15% faster|rate*.85
EM|Extended mag|+50% ammo slots|mag*1.5
DM|Drum mag|Double slots, slightly slower fire|mag*2 rate*1.15
HP|Hot powder|Faster bullets|bspd*1.4
LB|Long barrel|+40% range|range*1.4
SS|Split shot|+1 projectile, -20% damage|multi+1 dmg*.8
DT|Drill tips|Bullets pierce 1 enemy|pierce+1
RR|Rubber rounds|Bullets bounce twice|bounce+2
LE|Lucky eye|+20% critical chance|crit+.2
EX|Execute|Criticals hit for triple|critMul+1 crit+.05
BM|Blast rounds|Bullets explode|explode+45
CL|Chain lightning|Hits arc to a second enemy|chain+1
SK|Seeker chip|Bullets curve to enemies|homing+4
KR|Kick rounds|Hits push enemies back|knock+12
BB|Big bore|Bigger bullets|size+4
TG|Tail gun|Also shoot backwards|back+1
SB|Servo boots|+15% move speed|speed*1.15
CD|Coolant dash|Dash cooldown -35%|dashCd*.65
LD|Long dash|Dash goes further|dashTime*1.6
RP|Ram plate|Dash hurts enemies|dashDmg+40
DL|Slipstream|Dash cooldown -20%, faster|dashCd*.8 speed*1.1
SH|Spare heart|+1 max heart|maxHp+1 heal+1
HV|Heavy vest|+2 hearts, move slower|maxHp+2 heal+2 speed*.9
GS|Ghost skin|Longer invincibility|inv+.6
BR|Barrier|Block 1 hit each ride|shield+1
SW|Second wind|Survive death once|revive+1
LC|Leech|Every 15 kills heal 1|vamp+1
CM|Coin magnet|Pull in coins|magnet+90
GT|Golden tooth|+40% coins|coinMul*1.4
MC|Member card|Shop prices -25%|discount*.75
AB|Ammo belt|+4 ammo slots|slots+4
SC|Scope|+20% range, +15% damage|range*1.2 dmg*1.15
SV|Deep pockets|+8 ammo slots|slots+8
LA|Lamp|See further|vision*1.3
WL|Wide lens|Wider field of vision|cone*1.5
FL|Fast reload|Reload 40% faster|reload*.6
AP|Apple|Gain 4 health|eat+4
FR|Franchise|A shop on every floor|shops+1
QS|Quick step|Dash cooldown -25%|dashCd*.75
BD|Blink drive|Dash cooldown -50%, shorter dash|dashCd*.5 dashTime*.8
SL|Searchlight|See much further|vision*1.3 cone*1.15`.split('\n').map((l,i)=>{const [icon,name,text,mods]=l.split('|');return{id:i,icon,name,text,mods}});
})();
