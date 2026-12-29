// Star network: clients talk only to the host. No game rules here.
(function(){const N=globalThis.EZ.net={role:null,id:'p1',members:[],conns:{},status:'',on:()=>{},started:false};
const say=m=>{N.status=m;N.on({t:'status'})};
const send=(c,m)=>{if(c&&c.open)c.send(JSON.stringify(m))},parse=d=>{try{const m=JSON.parse(d);return m&&typeof m.t==='string'?m:null}catch(e){return null}};
const clean=(m,id)=>({id,name:String(m.name||'Player').slice(0,15),skin:['player','hazard','medic','shade'].includes(m.skin)?m.skin:'player'});
N.broadcast=m=>Object.values(N.conns).forEach(c=>send(c,m));
N.send=m=>send(N.host,m);
const roster=N.roster=()=>{N.broadcast({t:'roster',members:N.members,diff:N.diff});N.on({t:'status'})};
N.leave=msg=>{const p=N.peer;Object.assign(N,{peer:null,role:null,id:'p1',members:[],conns:{},host:null,started:false});clearInterval(N.timer);if(p)p.destroy();say(msg||'')};
function drop(id){const c=N.conns[id];if(!c)return;delete N.conns[id];N.members=N.members.filter(m=>m.id!==id);c.close();roster();N.on({t:'gone',id})}
// One WebSocket to our own server, which relays to the rest of the room.
function open(onMsg,onUp,lostMsg){N.leave();if(!/^http/.test(location.protocol)){say('Multiplayer needs the online link');return}say('Connecting');
 let w;try{w=new WebSocket(location.origin.replace(/^http/,'ws')+'/ws')}catch(e){say('Connection failed');return}
 const p=N.peer={destroy:()=>w.close()};let up=false;
 w.onopen=()=>{up=true;onUp(w)};w.onmessage=e=>{const m=parse(e.data);if(m&&N.peer===p)onMsg(m,w)};
 w.onclose=()=>{if(N.peer===p){N.leave(up?lostMsg:'Connection failed: server not reachable');N.on({t:'lost'})}};return p}
N.create=profile=>{let n=1;const links={};
 const p=open((m,w)=>{
  if(m.t==='_room'){N.code=m.code;say('Connected');return}
  if(m.t==='_close'){const l=links[m.cid];if(l&&l.id)drop(l.id);delete links[m.cid];return}
  if(m.t!=='_msg')return;const x=parse(m.m);if(!x)return;
  const l=links[m.cid]||(links[m.cid]={c:{open:true,send:d=>w.readyState===1&&w.send(JSON.stringify({t:'_to',cid:m.cid,m:d})),close:()=>w.readyState===1&&w.send(JSON.stringify({t:'_kick',cid:m.cid}))}}),c=l.c;
  if(!l.id){if(x.t!=='hello')return;if(N.started||N.members.length>=5){send(c,{t:'no',why:N.started?'Run already started':'Room full'});setTimeout(c.close,500);return}
   l.id='p'+(++n);N.conns[l.id]=c;c.seen=Date.now();N.members.push(clean(x,l.id));send(c,{t:'you',id:l.id});roster();return}
  c.seen=Date.now();if(['input','buy','up'].includes(x.t))N.on(x,l.id);
 },w=>w.send(JSON.stringify({t:'create'})),'Connection lost');
 if(!p)return;N.role='host';N.diff=profile.diff||'hard';N.code='.....';N.members=[clean(profile,'p1')];
 N.timer=setInterval(()=>{N.broadcast({t:'ping'});Object.entries(N.conns).forEach(([id,c])=>{if(Date.now()-c.seen>9000)drop(id)})},2000);
};
N.join=(code,profile)=>{let seen=Date.now(),ws;const lost=why=>{N.leave(why);N.on({t:'lost'})};
 const p=open((m,w)=>{seen=Date.now();
  if(m.t==='_joined')send(N.host,{t:'hello',...profile});else if(m.t==='no')lost(m.why);else if(m.t==='you'){N.id=m.id;say('Connected')}else if(m.t==='roster'){N.members=m.members;N.diff=m.diff;N.on({t:'status'})}else N.on(m)},
  w=>{ws=w;N.host={open:true,send:d=>w.readyState===1&&w.send(d)};w.send(JSON.stringify({t:'join',code:N.code}))},'Host disconnected');
 if(!p)return;N.role='client';N.code=code.trim().toUpperCase();
 N.timer=setInterval(()=>{if(ws)send(N.host,{t:'ping'});if(Date.now()-seen>(N.id==='p1'?30000:9000))lost(N.id==='p1'?'Connection failed: no answer from host':'Host disconnected')},2000);
};
})();
