// Serve only the packaged campus and its shared guestbook. Node 22.13+.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const {DatabaseSync}=require('node:sqlite')
const db=new DatabaseSync(process.env.BOARD_DB||path.join(__dirname,'alumni.sqlite'))
db.exec('CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, entry TEXT NOT NULL)')
const read=db.prepare('SELECT entry FROM messages ORDER BY id DESC LIMIT 21 OFFSET ?')
const write=db.prepare('INSERT INTO messages(entry) VALUES (?)')
http.createServer(async(req,res)=>{
 const reply=(status,data)=>{
  res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'})
  res.end(JSON.stringify(data))
 }
 try{
  const url=new URL(req.url,'http://localhost')
  if(url.pathname==='/'&&req.method==='GET'){
   res.setHeader('Content-Type','text/html; charset=utf-8')
   fs.createReadStream(path.join(__dirname,'../build/outdoor/漫游临川一中.html')).on('error',()=>reply(500,null)).pipe(res)
   return
  }
  if(url.pathname!=='/api/messages')return reply(404,null)
  if(req.method==='GET'){
   const n=Number(url.searchParams.get('offset'))
   if(!Number.isSafeInteger(n)||n<0)return reply(400,null)
   return reply(200,read.all(n).map(row=>JSON.parse(row.entry)))
  }
  if(req.method!=='POST')return reply(405,null)
  if(req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')return reply(403,null)
  const chunks=[]
  let size=0
  for await(const chunk of req){
   size+=chunk.length
   if(size>8192)return reply(413,null)
   chunks.push(chunk)
  }
  const body=JSON.parse(Buffer.concat(chunks).toString())
  if(!Number.isInteger(body?.year)||body.year<10||body.year>27)return reply(400,null)
  const entry={year:body.year,date:new Date().toLocaleDateString('zh-CN',{timeZone:'Asia/Shanghai'})}
  for(const key of ['group','teacher','author','message']){
   if(key==='author'&&body.author===undefined)continue
   const value=body[key]
   if(typeof value!=='string'||!value.trim()||value.length>(key==='message'?500:24))return reply(400,null)
   entry[key]=value.trim()
  }
  write.run(JSON.stringify(entry))
  reply(201,entry)
 }catch(e){reply(e instanceof SyntaxError?400:500,null)}
}).listen(Number(process.env.PORT||8787),process.env.HOST||'127.0.0.1')
