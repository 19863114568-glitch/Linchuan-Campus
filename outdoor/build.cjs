const fs=require('node:fs'),z=require('node:zlib'),esbuild=require('esbuild')
const dir='../build/outdoor/',read=p=>fs.readFileSync(p,'utf8')
const pack=p=>z.gzipSync(fs.readFileSync(dir+p),{level:7}).toString('base64')
const pages=process.argv.includes('--pages')
const output=pages?'../docs/index.html':dir+'漫游临川一中.html'
if(pages){
 fs.mkdirSync('../docs',{recursive:true})
 if(fs.existsSync(dir+'Linchuan_outdoor.glb'))fs.writeFileSync('../docs/campus.bin',z.gzipSync(fs.readFileSync(dir+'Linchuan_outdoor.glb'),{level:7}))
 fs.accessSync('../docs/campus.bin')
}
const model=pages?"fetch('./campus.bin')":"'"+pack('Linchuan_outdoor.glb')+"'"
const config=pages?'const campusApi='+JSON.stringify(require('./public-api.json'))+';':''
const app=esbuild.buildSync({entryPoints:['main.js'],loader:{'.mp3':'binary'},bundle:true,minify:true,write:false,target:'es2022'}).outputFiles[0].text
fs.writeFileSync(output,read('page.html').replace(/(boy|girl|baby)\.webp/g,file=>'data:image/webp;base64,'+fs.readFileSync(file).toString('base64')).replace('/*CSS*/',()=>read('style.css')).replace('/*APP*/',()=>`${config}const plan=${read(dir+'plan.json')},dataGLB=${model},mask='${pack('walk.bin')}';\n${app.replaceAll('</script','<\\/script')}`).replace('LICENSE_HERE',()=>read('node_modules/three/LICENSE')))

