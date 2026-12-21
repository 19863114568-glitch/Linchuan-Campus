const fs=require('node:fs'),path=require('node:path'),z=require('node:zlib'),crypto=require('node:crypto'),esbuild=require('esbuild')
const {encodeGLB}=require('./pack-model.cjs')
const dir='../build/outdoor/',read=p=>fs.readFileSync(p,'utf8')
const pack=p=>z.gzipSync(fs.readFileSync(dir+p),{level:7}).toString('base64')
const pages=process.argv.includes('--pages')
const output=pages?'../docs/index.html':dir+'漫游临川一中.html'
function getPackedModel(){
 for(const glbPath of [dir+'Linchuan_outdoor.glb','../../build/outdoor/Linchuan_outdoor.glb']){
  if(fs.existsSync(glbPath)){
   const lcp=encodeGLB(fs.readFileSync(glbPath))
   return z.gzipSync(lcp,{level:9})
  }
 }
 const cached='../docs/campus.bin'
 if(fs.existsSync(cached)){
  const existing=fs.readFileSync(cached)
  const raw=z.gunzipSync(existing)
  const magic=raw.readUInt32LE(0)
  if(magic===0x3350434c)return existing
  if(magic===0x46546c67)return z.gzipSync(encodeGLB(raw),{level:9})
  throw new Error('Unknown campus.bin format')
 }
 throw new Error('Missing Linchuan_outdoor.glb and docs/campus.bin')
}
const packedModel=getPackedModel()
let preload='',model,modelBytes=0
if(pages){
 fs.mkdirSync('../docs',{recursive:true})
 fs.writeFileSync('../docs/campus.bin',packedModel)
 const ver=crypto.createHash('sha256').update(packedModel).digest('hex').slice(0,8)
 modelBytes=packedModel.length
 const url=`./campus.bin?v=${ver}`
 preload=`<link rel="preload" href="${url}" as="fetch" crossorigin>\n<script>window.__campusReq=fetch('${url}')</script>`
 model=`(window.__campusReq||fetch('${url}'))`
}else{
 fs.mkdirSync(path.dirname(output),{recursive:true})
 model="'"+packedModel.toString('base64')+"'"
}
const config=pages?'const campusApi='+JSON.stringify(require('./public-api.json'))+';':''
const app=esbuild.buildSync({entryPoints:['main.js'],bundle:true,minify:true,write:false,target:'es2022'}).outputFiles[0].text
fs.writeFileSync(output,read('page.html').replace('<!--HEAD_PRELOAD-->',()=>preload).replace(/(boy|girl|baby)\.webp/g,file=>'data:image/webp;base64,'+fs.readFileSync(file).toString('base64')).replace('/*CSS*/',()=>read('style.css')).replace('/*APP*/',()=>`${config}const plan=${read(dir+'plan.json')},dataGLB=${model},modelBytes=${modelBytes},mask='${pack('walk.bin')}';\n${app.replaceAll('</script','<\\/script')}`).replace('LICENSE_HERE',()=>read('node_modules/three/LICENSE')))
console.log(`Built ${output} (${(fs.statSync(output).size/1024).toFixed(1)} KB), model=${(packedModel.length/1048576).toFixed(2)} MB`)

