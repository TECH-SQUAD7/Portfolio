// Local development server. The hosted preview uses Vercel's /api/verify function.
// No account authentication or actual funds; intentional browser-local sandbox.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),verify=require('./api/verify.js');
const files={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/core.js':'core.js','/sdk.js':'sdk.js','/style.css':'style.css','/favicon.svg':'favicon.svg'};
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
const headers={'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer","Permissions-Policy":"camera=(), microphone=(), geolocation=(), payment=()","X-Robots-Tag":"noindex, nofollow"};
const limits=new Map();
const server=http.createServer(async(req,res)=>{
  for(const [k,v] of Object.entries(headers))res.setHeader(k,v);
  const route=new URL(req.url,'http://localhost').pathname;
  if(route==='/api/verify'){
    const key=req.socket.remoteAddress,now=Date.now();let entry=limits.get(key);
    if(!entry||now-entry.start>60000){entry={start:now,count:0};limits.set(key,entry);}
    if(++entry.count>20){res.writeHead(429,{'Content-Type':'application/json','Retry-After':'60'});return res.end('{"error":"Too many requests."}');}
    if(limits.size>1000)for(const [k,v] of limits)if(now-v.start>60000)limits.delete(k);
    let bytes=0,parts=[];
    try{for await(const chunk of req){bytes+=chunk.length;if(bytes>2048){res.writeHead(413,{'Content-Type':'application/json'});res.end('{"error":"Request too large."}');return;}parts.push(chunk)}
    req.body=Buffer.concat(parts).toString('utf8');res.status=function(c){res.statusCode=c;return res};res.json=function(v){res.setHeader('Content-Type','application/json');res.end(JSON.stringify(v))};return await verify(req,res);
    }catch{if(!res.headersSent)res.writeHead(400,{'Content-Type':'application/json'});return res.end('{"error":"Invalid request."}')}
  }
  if(!['GET','HEAD'].includes(req.method)||!Object.hasOwn(files,route)){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('Not found.')}
  const p=path.join(__dirname,'public',files[route]);res.writeHead(200,{'Content-Type':mime[path.extname(p)],'Cache-Control':route==='/'?'no-store':'public, max-age=60'});return req.method==='HEAD'?res.end():fs.createReadStream(p).pipe(res);
});
server.requestTimeout=15000;server.headersTimeout=10000;server.listen(Number(process.env.PORT||3000),process.env.HOST||'127.0.0.1',()=>console.log('Veora preview ready on port '+server.address().port));
