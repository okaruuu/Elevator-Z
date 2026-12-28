// Serves the game and relays messages between a room's host and its players. No game rules here.
const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer,WebSocket}=require('ws');
const rooms=new Map(),send=(w,m)=>w.readyState===WebSocket.OPEN&&w.send(typeof m==='string'?m:JSON.stringify(m));
const server=http.createServer((q,r)=>{
 const u=q.url.split('?')[0],f=u==='/'?'index.html':u.slice(1);
 if(f!=='index.html'&&!/^src\/(config|floor|sim|audio|net|game)\.js$|^src\/style\.css$/.test(f)){r.writeHead(404);return r.end('Not found')}
 fs.readFile(path.join(__dirname,f.replace('src/','')),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':{'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css'}[path.extname(f)],'Cache-Control':'no-cache'});r.end(d)});
});
new WebSocketServer({server,path:'/ws',maxPayload:262144}).on('connection',w=>{
 let room=null,cid=0;w.on('error',()=>{});
 w.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch(e){return}if(!m||typeof m.t!=='string')return;
  if(!room){
   if(m.t==='create'){let code;do code=[...Array(5)].map(()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random()*31|0]).join('');while(rooms.has(code));
    room={code,host:w,peers:new Map(),n:0};rooms.set(code,room);send(w,{t:'_room',code})}
   else if(m.t==='join'){const r=rooms.get(String(m.code));if(!r||r.peers.size>=8){send(w,{t:'no',why:r?'Room full':'No room with that code'});return w.close()}
    room=r;cid=++r.n;r.peers.set(cid,w);send(w,{t:'_joined'})}
   return}
  if(w!==room.host)return send(room.host,{t:'_msg',cid,m:String(raw)});
  const c=room.peers.get(m.cid);if(!c)return;
  if(m.t==='_to')send(c,String(m.m));else if(m.t==='_kick')c.close();
 });
 w.on('close',()=>{if(!room)return;
  if(w===room.host){rooms.delete(room.code);room.peers.forEach(c=>c.close())}
  else{room.peers.delete(cid);send(room.host,{t:'_close',cid})}});
});
server.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('Elevator Z is running'));
