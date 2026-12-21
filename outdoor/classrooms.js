import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const BOOK_PAL=['#3b6998','#c2524a','#447d58','#d19d3e','#6a588a','#e0dbd0','#2f4961','#c97343','#4d898e','#9c4d66']

function makeFixedLeftTex(){
 const c=document.createElement('canvas');c.width=512;c.height=384
 const x=c.getContext('2d')
 const g=x.createLinearGradient(0,0,512,384)
 g.addColorStop(0,'#24503a');g.addColorStop(.55,'#2a5a42');g.addColorStop(1,'#1f4632')
 x.fillStyle=g;x.fillRect(0,0,512,384)
 // Subtle chalk dust haze
 for(let i=0;i<18;i++){
  x.fillStyle=`rgba(235,244,236,${0.018+(i%3)*0.01})`
  x.fillRect(10+(i*37)%460,20+(i*53)%320,55+(i%4)*18,22)
 }
 // Far-left permanent daily schedule / homework grid (visible beside left sliding leaf, matching Fig. 2)
 x.fillStyle='rgba(242,247,238,0.88)';x.font='bold 18px "Microsoft YaHei",sans-serif'
 x.fillText('每日作业',22,38)
 x.strokeStyle='rgba(240,246,236,0.58)';x.lineWidth=1.8
 x.strokeRect(14,48,148,316)
 x.beginPath();x.moveTo(64,48);x.lineTo(64,364);x.stroke()
 x.font='14px "Microsoft YaHei",sans-serif'
 const rows=[['语文','背诵'],['数学','P42'],['英语','默写'],['物理','例题'],['化学','方程'],['生物','学案'],['政治','提纲'],['历史','笔记']]
 rows.forEach(([sub,txt],i)=>{
  const y=48+39*(i+1)
  x.beginPath();x.moveTo(14,y);x.lineTo(162,y);x.stroke()
  x.fillStyle='rgba(242,247,238,0.86)';x.fillText(sub,24,y-14)
  x.fillStyle='rgba(234,242,232,0.72)';x.fillText(txt,78,y-14)
 })
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeFixedRightTex(){
 const c=document.createElement('canvas');c.width=512;c.height=384
 const x=c.getContext('2d')
 const g=x.createLinearGradient(0,0,512,384)
 g.addColorStop(0,'#214935');g.addColorStop(.5,'#2a5841');g.addColorStop(1,'#1e4330')
 x.fillStyle=g;x.fillRect(0,0,512,384)
 for(let i=0;i<16;i++){
  x.fillStyle=`rgba(235,244,236,${0.018+(i%3)*0.012})`
  x.fillRect((i*41)%450,18+(i*47)%330,68,26)
 }
 x.fillStyle='rgba(240,246,236,0.62)';x.font='16px "Microsoft YaHei",sans-serif'
 x.fillText('值日生',428,44)
 x.fillText('周三：第三组',396,76)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeSlideLeftTex(){
 const c=document.createElement('canvas');c.width=512;c.height=384
 const x=c.getContext('2d')
 const g=x.createLinearGradient(0,0,512,384)
 g.addColorStop(0,'#25543c');g.addColorStop(.48,'#2e6348');g.addColorStop(1,'#224c37')
 x.fillStyle=g;x.fillRect(0,0,512,384)
 for(let i=0;i<22;i++){
  x.fillStyle=`rgba(238,246,238,${0.02+(i%4)*0.012})`
  x.fillRect(16+(i*43)%440,18+(i*59)%320,66+(i%3)*26,24)
 }
 x.fillStyle='rgba(242,248,238,0.85)';x.font='bold 22px "Microsoft YaHei",sans-serif'
 x.fillText('今日作业',36,52)
 x.strokeStyle='rgba(240,246,236,0.48)';x.lineWidth=2
 x.beginPath();x.moveTo(32,64);x.lineTo(320,64);x.stroke()
 x.beginPath();x.moveTo(106,68);x.lineTo(106,336);x.stroke()
 x.font='19px "Microsoft YaHei",sans-serif'
 for(const [i,sub,txt] of [[0,'语文','背诵课文并预习'],[1,'数学','习题册 P42 1–6'],[2,'英语','单词默写 30 个'],[3,'物理','复习力学例题'],[4,'化学','方程式配平练习'],[5,'生物','完成导学案']]) {
  const y=106+i*42
  x.fillStyle='rgba(242,248,238,0.82)';x.fillText(sub,44,y)
  x.fillStyle='rgba(236,244,234,0.74)';x.fillText(txt,124,y)
  x.strokeStyle='rgba(238,245,236,0.18)';x.beginPath();x.moveTo(34,y+13);x.lineTo(466,y+13);x.stroke()
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeSlideRightTex(){
 const c=document.createElement('canvas');c.width=512;c.height=384
 const x=c.getContext('2d')
 const g=x.createLinearGradient(0,0,512,384)
 g.addColorStop(0,'#24523b');g.addColorStop(.52,'#2f6549');g.addColorStop(1,'#214b36')
 x.fillStyle=g;x.fillRect(0,0,512,384)
 for(let i=0;i<24;i++){
  x.fillStyle=`rgba(238,246,238,${0.022+(i%4)*0.012})`
  x.fillRect(18+(i*47)%430,22+(i*53)%315,72+(i%3)*24,26)
 }
 x.fillStyle='rgba(242,248,238,0.74)';x.font='21px "Microsoft YaHei",sans-serif'
 x.fillText('鲜花 · 孤勇者',48,66)
 x.font='22px "Microsoft YaHei",sans-serif'
 x.fillText('f(x) = ax² + bx + c  (a ≠ 0)',48,128)
 x.fillText('Δ = b² - 4ac > 0',48,180)
 x.fillText('cell + 细胞 → tissue',48,236)
 x.strokeStyle='rgba(242,248,238,0.45)';x.lineWidth=2
 x.beginPath();x.moveTo(48,308);x.lineTo(256,308);x.moveTo(152,332);x.lineTo(152,262);x.stroke()
 x.strokeStyle='rgba(255,236,160,0.68)';x.lineWidth=2.5
 x.beginPath()
 for(let t=-70;t<=70;t+=5){const px=152+t,py=316-(t*t)/95;t===-70?x.moveTo(px,py):x.lineTo(px,py)}
 x.stroke()
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeMultimediaTex(mode=1){
 const c=document.createElement('canvas');c.width=768;c.height=512
 const x=c.getContext('2d')
 if(mode===0){
  x.fillStyle='#0c1118';x.fillRect(0,0,768,512)
  x.fillStyle='#14181e';x.fillRect(0,488,768,24)
  x.fillStyle='#ef4444';x.fillRect(736,497,8,6)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
 }
 if(mode===2){
  const bg=x.createLinearGradient(0,0,768,512)
  bg.addColorStop(0,'#17293d');bg.addColorStop(1,'#0e1b29')
  x.fillStyle=bg;x.fillRect(0,0,768,512)
  x.fillStyle='rgba(255,255,255,0.08)';x.fillRect(0,0,768,44)
  x.fillStyle='#ffe28a';x.font='bold 20px "Microsoft YaHei",sans-serif'
  x.fillText('高三9班 · 智慧课堂互动屏',22,29)
  x.fillStyle='#9fc4ee';x.font='16px "Microsoft YaHei",sans-serif'
  x.fillText('距高考 168 天',618,29)
  x.fillStyle='rgba(250,247,238,0.96)';x.fillRect(46,72,676,356)
  x.fillStyle='#1d4b3b';x.fillRect(46,72,676,58)
  x.fillStyle='#ffffff';x.font='bold 28px "Microsoft YaHei",sans-serif';x.textAlign='center'
  x.fillText('以梦为马 · 不负韶华 —— 高三9班晨读提纲',384,110)
  x.textAlign='left';x.fillStyle='#243642';x.font='bold 22px "Microsoft YaHei",sans-serif'
  x.fillText('今日重点任务',82,174)
  x.font='20px "Microsoft YaHei",sans-serif';x.fillStyle='#334955'
  const tasks=['1. 语文：《赤壁赋》《琵琶行》背诵抽查','2. 数学：导数压轴题综合演练（P78）','3. 英语：高频词汇 50 个 + 读后续写讲评','4. 理综：限时 45 分钟选择题专项训练']
  tasks.forEach((ln,i)=>x.fillText(ln,82,222+i*48))
  x.fillStyle='#0c1118';x.fillRect(0,446,768,42)
  x.fillStyle='#cfd8e4';x.font='15px sans-serif';x.fillText('高三9班  WiFi  07:30',612,472)
  x.fillStyle='#14181e';x.fillRect(0,488,768,24)
  x.fillStyle='#39e56a';x.fillRect(736,497,8,6)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
 }
 // Deep navy-slate interactive smartboard OS background
 const bg=x.createLinearGradient(0,0,768,512)
 bg.addColorStop(0,'#131c29');bg.addColorStop(.5,'#1b2a3f');bg.addColorStop(1,'#111a26')
 x.fillStyle=bg;x.fillRect(0,0,768,512)
 // Top status header
 x.fillStyle='rgba(255,255,255,0.08)';x.fillRect(0,0,768,40)
 x.fillStyle='#dbe9fa';x.font='bold 18px "Microsoft YaHei",sans-serif'
 x.fillText('临川一中智慧课堂 · 多媒体教学系统',20,26)
 x.fillStyle='#9fc4ee';x.font='15px "Microsoft YaHei",sans-serif'
 x.fillText('2026-12-21  星期一  第三节',532,25)
 // Center presentation slide area
 x.fillStyle='rgba(246,249,252,0.95)';x.fillRect(46,64,616,356)
 x.fillStyle='#1f4b7d';x.fillRect(46,64,616,48)
 x.fillStyle='#ffffff';x.font='bold 22px "Microsoft YaHei",sans-serif'
 x.fillText('二次函数的图象与性质  y = ax² + bx + c',68,95)
 // Function graph inside slide
 x.strokeStyle='#b8c4d0';x.lineWidth=1.5
 for(let gx=90;gx<=330;gx+=40){x.beginPath();x.moveTo(gx,138);x.lineTo(gx,378);x.stroke()}
 for(let gy=158;gy<=358;gy+=40){x.beginPath();x.moveTo(76,gy);x.lineTo(356,gy);x.stroke()}
 x.strokeStyle='#344252';x.lineWidth=2.4
 x.beginPath();x.moveTo(76,318);x.lineTo(358,318);x.moveTo(216,386);x.lineTo(216,130);x.stroke()
 x.strokeStyle='#d64030';x.lineWidth=3.5
 x.beginPath()
 for(let t=-110;t<=110;t+=4){const px=216+t,py=346-(t*t)/66;t===-110?x.moveTo(px,py):x.lineTo(px,py)}
 x.stroke()
 // Slide bullet notes
 x.fillStyle='#243140';x.font='bold 18px "Microsoft YaHei",sans-serif'
 x.fillText('核心要点',392,162)
 x.font='16px "Microsoft YaHei",sans-serif';x.fillStyle='#344556'
 x.fillText('1. 开口方向由 a 的符号决定',392,204)
 x.fillText('2. 对称轴：x = -b / (2a)',392,244)
 x.fillText('3. 顶点：( -b/2a , (4ac-b²)/4a )',392,284)
 x.fillText('4. 判别式：Δ = b² - 4ac',392,324)
 // QR badge card
 x.fillStyle='#e8eff6';x.fillRect(392,346,238,54)
 x.fillStyle='#1d2733';x.fillRect(404,355,36,36)
 x.fillStyle='#fff';x.fillRect(410,361,10,10);x.fillRect(424,361,10,10);x.fillRect(410,375,10,10)
 x.fillStyle='#284768';x.font='14px "Microsoft YaHei",sans-serif';x.fillText('扫码同步本节课件与练习',450,378)
 // Right floating whiteboard toolbar
 x.fillStyle='rgba(20,30,44,0.88)';x.fillRect(682,118,58,250)
 ;['#ffffff','#4da3ff','#f5b742','#ef6452','#69cc88'].forEach((col,i)=>{
  x.fillStyle=col;x.fillRect(697,138+i*42,28,24)
 })
 // Bottom dark Windows/multimedia taskbar
 x.fillStyle='#0c1118';x.fillRect(0,446,768,42)
 x.fillStyle='#3a96f5';x.fillRect(20,456,22,22)
 ;['#e8b048','#58c07c','#e46b5c','#9ab3cc','#b884e0'].forEach((col,i)=>{
  x.fillStyle=col;x.fillRect(64+i*40,458,20,18)
 })
 x.fillStyle='#cfd8e4';x.font='15px sans-serif';x.fillText('WiFi  10:25',674,472)
 // Bottom slim integrated speaker bezel bar with green power LED
 x.fillStyle='#14181e';x.fillRect(0,488,768,24)
 x.fillStyle='#39e56a';x.fillRect(736,497,8,6)
 // Subtle diagonal glass reflection sheen
 const sheen=x.createLinearGradient(0,0,768,512)
 sheen.addColorStop(0,'rgba(255,255,255,0.11)')
 sheen.addColorStop(.32,'rgba(255,255,255,0.03)')
 sheen.addColorStop(.5,'rgba(255,255,255,0)')
 sheen.addColorStop(.72,'rgba(255,255,255,0.06)')
 sheen.addColorStop(1,'rgba(255,255,255,0)')
 x.fillStyle=sheen;x.fillRect(0,0,768,488)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeRearBoardTex(){
 const c=document.createElement('canvas');c.width=1024;c.height=288
 const x=c.getContext('2d')
 x.fillStyle='#a87f4d';x.fillRect(0,0,1024,288)
 x.fillStyle='#1e3d2c';x.fillRect(14,14,996,260)
 // Decorative border chalk frame
 x.strokeStyle='rgba(255,222,140,0.55)';x.lineWidth=3;x.strokeRect(26,26,972,236)
 x.textAlign='center';x.textBaseline='middle'
 x.fillStyle='#f5d87d';x.font='bold 42px "Microsoft YaHei",sans-serif'
 x.fillText('青春梦想 · 砥砺前行',512,72)
 x.textAlign='left';x.font='bold 20px "Microsoft YaHei",sans-serif'
 for(const [cx,head,col,lines] of [
  [64,'学习园地','#9cd4ff',['本周目标：高效课堂','错题整理 · 每日复盘','互助小组 · 共同进步']],
  [376,'班级公约','#ffb8a8',['按时到校 · 严守纪律','勤学好问 · 尊重师长','保持整洁 · 爱护公物']],
  [690,'光荣榜','#ffe48a',['月考之星 · 进步之星','卫生标兵 · 文明宿舍','志愿服务先进个人']],
 ]){
  x.fillStyle=col;x.fillText(head,cx,132)
  x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(cx,148);x.lineTo(cx+230,148);x.stroke()
  x.fillStyle='rgba(240,244,238,0.72)';x.font='16px "Microsoft YaHei",sans-serif'
  lines.forEach((ln,i)=>x.fillText(ln,cx,178+i*28))
  x.font='bold 20px "Microsoft YaHei",sans-serif'
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeBannerTex(){
 const c=document.createElement('canvas');c.width=1024;c.height=128
 const x=c.getContext('2d')
 x.fillStyle='#edeae2';x.fillRect(0,0,1024,128)
 x.beginPath();x.arc(72,64,34,0,Math.PI*2);x.fillStyle='#fafaf8';x.fill();x.lineWidth=4;x.strokeStyle='#4a4c4e';x.stroke()
 x.strokeStyle='#222';x.lineWidth=3
 x.beginPath();x.moveTo(72,64);x.lineTo(72,42);x.moveTo(72,64);x.lineTo(90,68);x.stroke()
 const leftChars=['崇','德','求','实'],rightChars=['博','学','创','新']
 x.textAlign='center';x.textBaseline='middle';x.font='bold 48px "Microsoft YaHei",sans-serif'
 const drawTile=(cx,ch)=>{
  x.fillStyle='#f8f6f2';x.fillRect(cx-34,26,68,76)
  x.strokeStyle='#d02824';x.lineWidth=3.5;x.strokeRect(cx-32,28,64,72)
  x.fillStyle='#c9221e';x.fillText(ch,cx,66)
 }
 leftChars.forEach((ch,i)=>drawTile(168+i*76,ch))
 rightChars.forEach((ch,i)=>drawTile(656+i*76,ch))
 const fx=458,fy=22,fw=128,fh=84
 x.fillStyle='#de2910';x.fillRect(fx,fy,fw,fh)
 const star=(sx,sy,r,rot)=>{
  x.save();x.translate(sx,sy);x.rotate(rot);x.beginPath()
  for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.38:r;x[i?'lineTo':'moveTo'](Math.cos(a)*rr,Math.sin(a)*rr)}
  x.closePath();x.fillStyle='#ffde00';x.fill();x.restore()
 }
 star(fx+22,fy+24,11,0)
 star(fx+42,fy+12,4,.4);star(fx+49,fy+22,4,.7);star(fx+47,fy+34,4,0);star(fx+40,fy+42,4,-.4)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makePlaqueAtlas(){
 const c=document.createElement('canvas');c.width=c.height=512
 const x=c.getContext('2d')
 const cols=6,cw=512/cols,ch=512/cols
 x.textAlign='center';x.textBaseline='middle';x.font='bold 34px sans-serif'
 for(let f=1;f<=6;f++)for(let r=1;r<=5;r++){
  const ox=(r-1)*cw,oy=(f-1)*ch
  x.fillStyle='#1d4b3b';x.fillRect(ox+4,oy+14,cw-8,ch-28)
  x.strokeStyle='#dce2de';x.lineWidth=2.5;x.strokeRect(ox+6,oy+16,cw-12,ch-32)
  x.fillStyle='#f8faf8';x.fillText(`${f}0${r}`,ox+cw/2,oy+ch/2+2)
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeClass302PlaqueTex(){
 const c=document.createElement('canvas');c.width=384;c.height=160
 const x=c.getContext('2d')
 x.fillStyle='#1d4b3b';x.fillRect(0,0,384,160)
 x.strokeStyle='#e6ede8';x.lineWidth=8;x.strokeRect(10,10,364,140)
 x.strokeStyle='rgba(230,237,232,0.55)';x.lineWidth=2;x.strokeRect(20,20,344,120)
 x.textAlign='center';x.textBaseline='middle'
 x.fillStyle='#f8faf8';x.font='bold 66px "Microsoft YaHei",sans-serif'
 x.fillText('高三9班',192,84)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeSwitchLabelTex(){
 const c=document.createElement('canvas');c.width=256;c.height=128
 const x=c.getContext('2d')
 x.fillStyle='#f2f1eb';x.fillRect(0,0,256,128)
 x.strokeStyle='#cfd2cd';x.lineWidth=4;x.strokeRect(4,4,248,120)
 x.fillStyle='#2a3338';x.font='bold 24px "Microsoft YaHei",sans-serif';x.textAlign='center';x.textBaseline='middle'
 x.fillText('照明',76,26);x.fillText('吊扇',180,26)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeCurtainTex(tint='north'){
 const c=document.createElement('canvas');c.width=256;c.height=512
 const x=c.getContext('2d')
 for(let i=0;i<256;i+=16){
  if(tint==='north')x.fillStyle=i%32?'#cfd4d9':'#b4bcc6'
  else x.fillStyle=i%32?'#6b829c':'#546a84'
  x.fillRect(i,0,16,512)
 }
 if(tint==='north'){
  x.fillStyle='#3a4f6b';x.fillRect(0,112,256,42)
  x.fillStyle='#566d8c';x.fillRect(0,122,256,6);x.fillRect(0,138,256,6)
 }else{
  x.fillStyle='#465970';x.fillRect(0,260,256,28)
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeAcFrontTex(display='25°'){
 const c=document.createElement('canvas');c.width=192;c.height=512
 const x=c.getContext('2d')
 x.fillStyle='#f4f4f1';x.fillRect(0,0,192,512)
 x.strokeStyle='#d6d6d0';x.lineWidth=4;x.strokeRect(6,6,180,500)
 // Upper dark louver vent
 x.fillStyle='#2b3036';x.fillRect(28,34,136,128)
 x.fillStyle='#485058'
 for(let y=46;y<154;y+=16)x.fillRect(34,y,124,6)
 // Circular LED display badge
 x.beginPath();x.arc(96,214,28,0,Math.PI*2);x.fillStyle='#252a30';x.fill()
 x.fillStyle='#72e0ff';x.font='bold 18px sans-serif';x.textAlign='center';x.textBaseline='middle'
 if(display)x.fillText(display,96,214)
 // Decorative silver stripe
 x.fillStyle='#c4c8cc';x.fillRect(14,274,164,8)
 // Lower intake grille
 x.fillStyle='#d8dad6'
 for(let y=340;y<486;y+=12)x.fillRect(28,y,136,5)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeBookEdgeTex(){
 const c=document.createElement('canvas');c.width=128;c.height=64
 const x=c.getContext('2d')
 x.fillStyle='#e8e3d8';x.fillRect(0,0,128,64)
 for(let y=0;y<64;y+=5){
  x.fillStyle=y%10?'#dad3c4':'#f2eee5';x.fillRect(0,y,128,4)
  if(y%15===0){x.fillStyle='#5c7b9e';x.fillRect(0,y,128,2)}
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeWindowTex(){
 const c=document.createElement('canvas');c.width=512;c.height=320
 const x=c.getContext('2d')
 // Subtle sky-tinted glass base with diagonal specular reflection sheen.
 const g=x.createLinearGradient(0,0,512,320)
 g.addColorStop(0,'rgba(190,220,238,0.28)')
 g.addColorStop(.36,'rgba(242,250,255,0.40)')
 g.addColorStop(.48,'rgba(182,214,232,0.22)')
 g.addColorStop(1,'rgba(196,222,238,0.28)')
 x.fillStyle=g;x.fillRect(0,0,512,320)
 // Subtle horizontal overlap shade along middle sliding sash.
 x.fillStyle='rgba(30,45,60,0.08)';x.fillRect(166,90,10,218);x.fillRect(336,90,10,218)
 // Sleek metallic stainless-steel security bars (vertical + 2 crisp horizontal tie-bars, matching Fig. 7).
 for(let bx=26;bx<496;bx+=34){
  x.fillStyle='rgba(95,102,110,0.45)';x.fillRect(bx+3,12,3,296)
  x.fillStyle='#cfd5da';x.fillRect(bx,12,4,296)
  x.fillStyle='#eef2f5';x.fillRect(bx,12,1.5,296)
 }
 for(const hy of [140,226]){
  x.fillStyle='rgba(95,102,110,0.45)';x.fillRect(10,hy+4,492,3)
  x.fillStyle='#c4cbd1';x.fillRect(10,hy,492,5)
  x.fillStyle='#edf1f4';x.fillRect(10,hy,492,2)
 }
 // Anodized aluminum outer 4-sided frame + 3-panel sliding mullions + upper transom bar.
 x.fillStyle='#9ba2a8'
 x.fillRect(0,0,512,14);x.fillRect(0,306,512,14)
 x.fillRect(0,0,14,320);x.fillRect(498,0,14,320)
 x.fillRect(0,82,512,12) // upper transom bar
 x.fillRect(166,0,10,320);x.fillRect(336,0,10,320) // 3 sliding panels
 // Crisp dark inner bevel line for depth.
 x.strokeStyle='rgba(55,62,70,0.52)';x.lineWidth=2
 x.strokeRect(14,14,484,292)
 x.strokeRect(14,94,152,212);x.strokeRect(176,94,160,212);x.strokeRect(346,94,152,212)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeTransomTex(){
 const c=document.createElement('canvas');c.width=256;c.height=128
 const x=c.getContext('2d')
 const g=x.createLinearGradient(0,0,256,128)
 g.addColorStop(0,'rgba(192,222,240,0.32)')
 g.addColorStop(.5,'rgba(244,251,255,0.44)')
 g.addColorStop(1,'rgba(182,214,232,0.26)')
 x.fillStyle=g;x.fillRect(0,0,256,128)
 x.fillStyle='#9ca3a9'
 x.fillRect(0,0,256,10);x.fillRect(0,118,256,10)
 x.fillRect(0,0,10,128);x.fillRect(246,0,10,128)
 x.fillRect(78,0,8,128);x.fillRect(170,0,8,128)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function boxGeo(w,h,d,tx=0,ty=0,tz=0){
 const g=new T.BoxGeometry(w,h,d)
 g.translate(tx,ty,tz)
 return g
}

function colorGeo(g,hex){
 const out=g.index?g.toNonIndexed():g.clone()
 if(out.attributes.uv)out.deleteAttribute('uv')
 const c=new T.Color(hex),n=out.attributes.position.count
 const arr=new Float32Array(n*3)
 for(let i=0;i<n;i++){arr[i*3]=c.r;arr[i*3+1]=c.g;arr[i*3+2]=c.b}
 out.setAttribute('color',new T.BufferAttribute(arr,3))
 return out
}

export function buildClassrooms(scene,rooms){
 if(!rooms||!rooms.length)return {update(){},setTheme(){},hitsFurniture(){return false},room302:null}
 const fixedLeftMat=new T.MeshLambertMaterial({map:makeFixedLeftTex()})
 const fixedRightMat=new T.MeshLambertMaterial({map:makeFixedRightTex()})
 const slideLeftMat=new T.MeshLambertMaterial({map:makeSlideLeftTex()})
 const slideRightMat=new T.MeshLambertMaterial({map:makeSlideRightTex()})
 const mmTex1=makeMultimediaTex(1),mmTex2=makeMultimediaTex(2),mmTex0=makeMultimediaTex(0)
 const mmScreenMat=new T.MeshStandardMaterial({map:mmTex1,roughness:.22,metalness:.06,emissive:0x101c2c,emissiveIntensity:.45})
 const trackAlumMat=new T.MeshLambertMaterial({color:0xb69564})
 const trackGrooveMat=new T.MeshLambertMaterial({color:0x26292e})
 const handleMat=new T.MeshLambertMaterial({color:0xc8cdd2})
 const rearBbMat=new T.MeshLambertMaterial({map:makeRearBoardTex()})
 const bannerMat=new T.MeshLambertMaterial({map:makeBannerTex()})
 const plaqueMat=new T.MeshLambertMaterial({map:makePlaqueAtlas()})
 const plaque302Mat=new T.MeshLambertMaterial({map:makeClass302PlaqueTex()})
 const northCurtainMat=new T.MeshLambertMaterial({map:makeCurtainTex('north'),side:T.DoubleSide})
 const southCurtainMat=new T.MeshLambertMaterial({map:makeCurtainTex('south'),side:T.DoubleSide})
 const acFrontMat=new T.MeshLambertMaterial({map:makeAcFrontTex()})
 const winPaneMat=new T.MeshBasicMaterial({map:makeWindowTex(),transparent:true,side:T.DoubleSide,depthWrite:false})
 const transomMat=new T.MeshBasicMaterial({map:makeTransomTex(),transparent:true,side:T.DoubleSide,depthWrite:false})

 const ledMat=new T.MeshBasicMaterial({color:0xfff9ea})
 const ledFrameMat=new T.MeshLambertMaterial({color:0xd7b78c})
 const metalMat=new T.MeshLambertMaterial({color:0x8e959c})
 const rodMat=new T.MeshLambertMaterial({color:0xc4c8cc})
 const darkMat=new T.MeshLambertMaterial({color:0x23262a})
 const furnVCMat=new T.MeshLambertMaterial({vertexColors:true})
 const lecternMat=new T.MeshLambertMaterial({color:0x9e6336})
 const sideStandMat=new T.MeshLambertMaterial({color:0xb58958})
 const acMat=new T.MeshLambertMaterial({color:0xf2f2ef})
 const fanMat=new T.MeshLambertMaterial({color:0xd4d3cc})
 const bookMat=new T.MeshLambertMaterial({color:0xffffff})
 const paperMat=new T.MeshLambertMaterial({color:0xfaf8f2})
 const bottleMat=new T.MeshLambertMaterial({color:0x7cb8b0})
 const plantMat=new T.MeshLambertMaterial({color:0x3f7841})
 const bagMat=new T.MeshLambertMaterial({color:0x20242c})
 const honorMat=new T.MeshLambertMaterial({color:0xb83028})
 const goldMat=new T.MeshLambertMaterial({color:0xe5bf50})
 const whiteTrimMat=new T.MeshLambertMaterial({color:0xf0efe9})

 // Merged vertex-colored desk & stool geometries (1 draw call each instead of 3–4!).
 const deskMetalG=mergeGeometries([
  boxGeo(.036,.72,.036,-.19,.36,-.24),boxGeo(.036,.72,.036,.19,.36,-.24),
  boxGeo(.036,.72,.036,-.19,.36,.24),boxGeo(.036,.72,.036,.19,.36,.24),
  boxGeo(.40,.032,.036,0,.02,-.24),boxGeo(.40,.032,.036,0,.02,.24),
  boxGeo(.38,.16,.50,0,.62,0),
 ])
 const bookBoxG=boxGeo(.36,.13,.46,-.02,.62,0)
 const deskTopG=boxGeo(.46,.026,.58,0,.73,0)
 const deskRimG=boxGeo(.485,.030,.605,0,.726,0)
 const deskBodyG=mergeGeometries([
  colorGeo(deskMetalG,0x8e959c),
  colorGeo(bookBoxG,0xd8d0be),
  colorGeo(deskRimG,0x2b72c6),
  colorGeo(deskTopG,0xe2cfa9),
 ])
 const stoolMetalG=mergeGeometries([
  boxGeo(.03,.43,.03,-.12,.215,-.13),boxGeo(.03,.43,.03,.12,.215,-.13),
  boxGeo(.03,.43,.03,-.12,.215,.13),boxGeo(.03,.43,.03,.12,.215,.13),
  boxGeo(.25,.026,.026,0,.11,-.13),boxGeo(.25,.026,.026,0,.11,.13),
  boxGeo(.026,.026,.27,-.12,.11,0),boxGeo(.026,.026,.27,.12,.11,0),
 ])
 const stoolTopG=boxGeo(.30,.024,.32,0,.44,0)
 const stoolRimG=boxGeo(.322,.022,.342,0,.436,0)
 const stoolBodyG=mergeGeometries([
  colorGeo(stoolMetalG,0x8e959c),
  colorGeo(stoolRimG,0x2b72c6),
  colorGeo(stoolTopG,0xe2cfa9),
 ])
 // 3-fold pleated curtain wing geometry
 const curtainWingG=mergeGeometries([
  boxGeo(.16,2.08,.04,-.15,0,0),
  boxGeo(.16,2.08,.04,0,0,.05),
  boxGeo(.16,2.08,.04,.15,0,0),
 ])
 const rodG=new T.CylinderGeometry(.016,.016,3.30,6);rodG.rotateZ(Math.PI/2)
 const fanBladeG=mergeGeometries([
  boxGeo(.06,.26,.06,0,-.13,0),
  boxGeo(.60,.018,.11,.30,-.26,0),
  ...[-1,1].map(s=>{const bg=boxGeo(.60,.018,.11,.30,-.26,0);bg.rotateY(s*Math.PI*2/3);return bg}),
 ])
 const ledBoxG=boxGeo(.26,.06,1.12)
 const ledRimG=boxGeo(.32,.07,1.18,0,.015,0)
 const acG=boxGeo(.48,1.76,.38)
 const sideStandG=mergeGeometries([
  boxGeo(.50,.72,.56,0,.36,0),
  boxGeo(.56,.04,.62,0,.74,0),
 ])
 const lecternG=mergeGeometries([
  boxGeo(.56,1.02,.96,0,.51,0),
  boxGeo(.66,.05,1.08,0,1.04,0),
  boxGeo(.08,.28,.40,.20,1.20,0),
 ])
 const bookStackG=boxGeo(.24,.045,.18)
 const paperG=boxGeo(.28,.006,.20)
 const bottleG=new T.CylinderGeometry(.034,.034,.20,8)
 const speakerG=boxGeo(.22,.34,.20)
 const potG=new T.CylinderGeometry(.10,.075,.22,8)
 const bushG=mergeGeometries([
  new T.IcosahedronGeometry(.14,0),
  new T.IcosahedronGeometry(.11,0).translate(.09,.05,.07),
  new T.IcosahedronGeometry(.10,0).translate(-.08,.06,-.06),
 ])
 const bagG=boxGeo(.14,.32,.26)
 const cardG=boxGeo(.03,.24,.18)
 const honorG=boxGeo(.03,.34,.22)
 const honorRimG=boxGeo(.02,.38,.26)
 const switchG=boxGeo(.03,.13,.36)
 const ctrlBoxG=boxGeo(.09,.30,.24)
 // Enlarged 6.20m × 1.56m 3D double-track sliding blackboard + recessed 86" multimedia screen (local -X faces room).
 const bbOuterFrameG=mergeGeometries([
  boxGeo(.13,.068,6.28,-.065,.805,0),
  boxGeo(.16,.056,6.32,-.08,-.80,0),
  boxGeo(.018,.028,6.32,-.152,-.77,0),
  boxGeo(.13,1.66,.065,-.065,0,-3.11),
  boxGeo(.13,1.66,.065,-.065,0,3.11),
 ])
 const bbTrackDarkG=mergeGeometries([
  boxGeo(.015,1.54,6.16,-.012,0,0),
  boxGeo(.014,.016,6.16,-.045,.768,0),
  boxGeo(.014,.016,6.16,-.098,.768,0),
  boxGeo(.014,.016,6.16,-.045,-.768,0),
  boxGeo(.014,.016,6.16,-.098,-.768,0),
  boxGeo(.048,1.40,2.22,-.042,0,0),
 ])
 const bbSlideFrame=(zc,w)=>mergeGeometries([
  boxGeo(.024,1.46,w,-.094,0,zc),
  boxGeo(.032,.034,w,-.102,.713,zc),
  boxGeo(.032,.034,w,-.102,-.713,zc),
  boxGeo(.032,1.46,.034,-.102,0,zc-w/2+.017),
  boxGeo(.032,1.46,.034,-.102,0,zc+w/2-.017),
 ])
 const bbSlideTrimG=mergeGeometries([bbSlideFrame(-1.84,1.44),bbSlideFrame(2.04,1.82)])
 const bbHandleG=mergeGeometries([
  boxGeo(.014,.34,.022,-.118,0,-1.16),
  boxGeo(.014,.34,.022,-.118,0,1.17),
  boxGeo(.016,.024,.06,-.104,.745,-2.48),
  boxGeo(.016,.024,.06,-.104,.745,-1.20),
  boxGeo(.016,.024,.06,-.104,.745,1.22),
  boxGeo(.016,.024,.06,-.104,.745,2.86),
  boxGeo(.016,.024,.06,-.104,-.745,-2.48),
  boxGeo(.016,.024,.06,-.104,-.745,-1.20),
  boxGeo(.016,.024,.06,-.104,-.745,1.22),
  boxGeo(.016,.024,.06,-.104,-.745,2.86),
 ])
 const bbFace=(w,h,tx,ty,tz)=>{const g=new T.PlaneGeometry(w,h);g.rotateY(-Math.PI/2);g.translate(tx,ty,tz);return g}
 const mmScreenG=bbFace(2.10,1.28,-.068,.02,0)
 const fixedLeftG=bbFace(1.94,1.46,-.028,0,-2.08)
 const fixedRightG=bbFace(1.94,1.46,-.028,0,2.08)
 const slideLeftG=bbFace(1.37,1.39,-.113,0,-1.84)
 const slideRightG=bbFace(1.75,1.39,-.113,0,2.04)
 const bannerFaceG=bbFace(5.80,.44,-.015,0,0)
 const bbLampG=mergeGeometries([
  boxGeo(.09,.05,1.25),
  boxGeo(.02,.22,.02,0,.12,-.45),
  boxGeo(.02,.22,.02,0,.12,.45),
 ])

 const byBld=new Map()
 for(const rm of rooms){
  const k=rm[0]
  if(!byBld.has(k))byBld.set(k,[])
  byBld.get(k).push(rm)
 }
 const buildingGroups=[],floorGroups=[],roomCenters=[],roomColliders=[]
 const dummy=new T.Object3D(),tmpCol=new T.Color()
 let room302=null,rm302Ctx=null

 const addInst=(parent,geo,mat,list,fn)=>{
  if(!list.length)return null
  const im=new T.InstancedMesh(geo,mat,list.length)
  list.forEach((item,i)=>fn(im,i,item))
  im.instanceMatrix.needsUpdate=true
  if(im.instanceColor)im.instanceColor.needsUpdate=true
  parent.add(im);return im
 }
 const put=(im,i,x,y,z,ry=0,sx=1,sy=1,sz=1)=>{dummy.position.set(x,y,z);dummy.rotation.set(0,ry,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix)}

 for(const [bk,list] of byBld){
  const bBox=new T.Box3()
  const slope=bk.startsWith('TEACH_W')?1.5/86.5:0
  const winGroup=new T.Group(),mid=new T.Group()
  const boards=[],banners=[],bbLamps=[],speakers=[],switches=[],ctrlBoxes=[],cards=[],honors=[],rods=[],nCurtains=[],sCurtains=[],leds=[],sWins=[],nWins=[],transoms=[]
  const byFloor=new Map()

  for(const rm of list){
   const [,floor,idx,x0,x1,ysIn,ynIn,zf,doorFrontX,ysFront,hasNorthWin]=rm
   const baseY=floor===1?.30:zf
   const zS=-ysIn,zN=-ynIn,zMid=(zS+zN)/2,roomD=zS-zN,roomW=x1-x0
   const is302=(bk==='TEACH_W2'&&floor===3&&idx===2)
   bBox.expandByPoint(new T.Vector3(x0,baseY,zN)).expandByPoint(new T.Vector3(x1,baseY+3.4,zS))
   roomCenters.push({x:(x0+x1)/2,y:baseY+2.45,z:zMid,x0,x1,zN,zS,baseY,is302})
   const rcBoxes=[]
   const batch=is302?'302':floor
   if(!byFloor.has(batch))byFloor.set(batch,{bounds:new T.Box3(),midY:baseY+1.7,desks:[],stools:[],books:[],papers:[],bottles:[],bags:[],fans:[],acs:[],acFronts:[],lecterns:[],stands:[],pots:[]})
   const fl=byFloor.get(batch)
   fl.bounds.expandByPoint(new T.Vector3(x0,baseY,zN)).expandByPoint(new T.Vector3(x1,baseY+3.4,zS))

   // Front wall enlarged 6.2m 3D sliding blackboard + recessed multimedia screen + motto banner + speakers.
   const fx=x1-.145,boardZ=zMid-.28
   if(!is302){
    boards.push([fx,baseY+1.81,boardZ])
    bbLamps.push([fx-.55,zf+2.98,boardZ-1.55],[fx-.55,zf+2.98,boardZ+1.55])
    switches.push([fx-.02,baseY+1.32,boardZ+3.44])
   }
   banners.push([fx,baseY+2.88,boardZ])
   speakers.push([fx-.11,baseY+2.82,boardZ-3.48],[fx-.11,baseY+2.82,boardZ+3.48])
   ctrlBoxes.push([fx-.04,baseY+1.72,boardZ-3.46])

   // Rear classroom blackboard (黑板报) on west interior wall facing +X.
   const rb=new T.Mesh(new T.PlaneGeometry(3.8,1.18),rearBbMat)
   rb.position.set(x0+.17,baseY+1.80,zMid);rb.rotation.y=Math.PI/2;mid.add(rb)

   // Corridor door plaque: custom "高三9班" for TEACH_W2 302, generic 101–605 otherwise.
   if(is302){
    const pq=new T.Mesh(new T.PlaneGeometry(.74,.28),plaque302Mat)
    pq.position.set(doorFrontX,baseY+2.62,-ysFront+.12);mid.add(pq)
   }else{
    const pqG=new T.PlaneGeometry(.52,.22)
    const uv=pqG.attributes.uv
    const cu=(idx-1)/6,cv=1-floor/6
    for(let i=0;i<uv.count;i++)uv.setXY(i,cu+uv.getX(i)/6,cv+uv.getY(i)/6)
    const pq=new T.Mesh(pqG,plaqueMat)
    pq.position.set(doorFrontX,baseY+2.62,-ysFront+.12);mid.add(pq)
   }
   cards.push([doorFrontX-.82,baseY+1.52,-ysFront+.11])
   honors.push([doorFrontX-.82,baseY+2.05,-ysFront+.11])

   // Standing white AC + potted plant + wooden side stand (front-left corner).
   fl.acs.push([x1-.48,baseY+.88,zN+.48])
   if(!is302)fl.acFronts.push([x1-.725,baseY+.88,zN+.48])
   fl.pots.push([x1-.48,baseY+1.88,zN+.48])
   rcBoxes.push(new T.Box3(new T.Vector3(x1-.78,baseY,zN+.20),new T.Vector3(x1-.16,baseY+1.80,zN+.76)))
   fl.stands.push([x1-.52,baseY,zN+1.26])
   rcBoxes.push(new T.Box3(new T.Vector3(x1-.80,baseY,zN+.95),new T.Vector3(x1-.24,baseY+.78,zN+1.56)))

   // Teacher's wooden lectern on raised 0.18m podium.
   const lx=x1-1.24,lz=boardZ
   fl.lecterns.push([lx,baseY+.18,lz])
   rcBoxes.push(new T.Box3(new T.Vector3(lx-.30,baseY+.18,lz-.50),new T.Vector3(lx+.30,baseY+1.25,lz+.50)))

   // 2x3 LED lights + 3 spinning ceiling fans (302 mounts its own interactive lights & fans).
   if(!is302){
    for(const xf of [.28,.55,.80])for(const zf2 of [.30,.70])leds.push([x0+roomW*xf,zf+3.08,zN+roomD*zf2])
    for(const xf of [.28,.54,.78])fl.fans.push([x0+roomW*xf,zf+3.14,zMid])
   }

   // North exterior windows + curtain rods + curtains.
   const doorBackX=x0+(x1-doorFrontX)
   const cw=2.85,cMidX=(doorBackX+doorFrontX)/2
   if(hasNorthWin){
    for(const wf of [.20,.50,.80]){
     const wx=x0+roomW*wf
     nWins.push([wx,zf+1.92,zN-.22])
     rods.push([wx,baseY+2.94,zN+.07,0])
     if(!is302)nCurtains.push([wx-1.40,baseY+1.88,zN+.10],[wx+1.40,baseY+1.88,zN+.10])
    }
   }
   for(const sWx of [cMidX-cw*.58,cMidX+cw*.58]){
    const wz=-(ysFront+slope*(sWx-doorFrontX))+.03
    sWins.push([sWx,zf+1.925,wz])
    rods.push([sWx,baseY+2.92,wz-.11,slope])
    if(!is302)sCurtains.push([sWx-1.44,baseY+1.90,wz-.14],[sWx+1.44,baseY+1.90,wz-.14])
   }
   for(const dX of [doorBackX,doorFrontX]){
    const dz=-(ysFront+slope*(dX-doorFrontX))+.01
    transoms.push([dX,zf+2.625,dz])
   }

   // Build exclusive interactive rig for TEACH_W2 302 (高三9班).
   if(is302){
    const g302=new T.Group(),pickables=[]
    const tag302=(obj,id)=>{obj.traverse(o=>{if(o.isMesh){o.userData.room302=id;pickables.push(o)}});return obj}
    const doorWoodMat=new T.MeshLambertMaterial({color:0xc8b28e})
    const doorGlassMat=new T.MeshBasicMaterial({color:0xa8c8d8,transparent:true,opacity:.45,side:T.DoubleSide})
    const zDoorFront=-ysFront+.02
    const zDoorBack=-(ysFront+slope*(doorBackX-doorFrontX))+.02
    const makeDoorLeaf=(pivotX,pivotZ,dir,id)=>{
     const pivot=new T.Group();pivot.position.set(pivotX,baseY,pivotZ)
     const leaf=new T.Mesh(new T.BoxGeometry(1.24,2.32,.052),doorWoodMat)
     leaf.position.set(dir*.62,1.16,0);pivot.add(leaf)
     // Viewing glass pane + rim + front/back silver handles
     const pane=new T.Mesh(new T.PlaneGeometry(.30,.46),doorGlassMat)
     pane.position.set(dir*.78,1.52,.033);pivot.add(pane)
     const paneB=pane.clone();paneB.position.z=-.033;pivot.add(paneB)
     const hBar=new T.Mesh(new T.BoxGeometry(.13,.032,.11),handleMat)
     hBar.position.set(dir*1.04,1.02,0);pivot.add(hBar)
     const frameM=new T.Mesh(new T.BoxGeometry(.34,.50,.058),whiteTrimMat)
     frameM.position.set(dir*.78,1.52,0);pivot.add(frameM)
     tag302(pivot,id);g302.add(pivot);return pivot
    }
    const frontDoorPivot=makeDoorLeaf(doorFrontX+.62,zDoorFront,-1,'frontDoor')
    const backDoorPivot=makeDoorLeaf(doorBackX-.62,zDoorBack,1,'backDoor')

    // Wall switch panel mounted on the interior south wall to the LEFT of the front door (when entering, facing -Z).
    const swGroup=new T.Group()
    swGroup.position.set(doorFrontX-1.03,baseY+1.32,zDoorFront-.24)
    swGroup.rotation.y=slope
    const swPlate=new T.Mesh(new T.BoxGeometry(.36,.18,.04),new T.MeshLambertMaterial({map:makeSwitchLabelTex()}))
    swGroup.add(swPlate)
    const rockerMatL=new T.MeshStandardMaterial({color:0xf8f8f5,roughness:.38,emissive:0xffcf55,emissiveIntensity:.35})
    const rockerMatF=new T.MeshStandardMaterial({color:0xf8f8f5,roughness:.38,emissive:0x66d4a8,emissiveIntensity:.35})
    const ledDotL=new T.Mesh(new T.BoxGeometry(.055,.012,.015),new T.MeshBasicMaterial({color:0xffc438}))
    const ledDotF=new T.Mesh(new T.BoxGeometry(.055,.012,.015),new T.MeshBasicMaterial({color:0x4ce0a0}))
    const rockL=new T.Mesh(new T.BoxGeometry(.10,.085,.028),rockerMatL);rockL.position.set(-.07,-.018,-.024)
    const rockF=new T.Mesh(new T.BoxGeometry(.10,.085,.028),rockerMatF);rockF.position.set(.07,-.018,-.024)
    ledDotL.position.set(-.07,.014,-.038);ledDotF.position.set(.07,.014,-.038)
    rockL.userData.room302='light';rockF.userData.room302='fan'
    ledDotL.userData.room302='light';ledDotF.userData.room302='fan'
    swPlate.userData.room302='light'
    pickables.push(swPlate,rockL,rockF,ledDotL,ledDotF)
    swGroup.add(rockL,rockF,ledDotL,ledDotF);g302.add(swGroup)

    // Interactive LED panels & blackboard spotlights for 302.
    const led302Mat=new T.MeshBasicMaterial({color:0xfff9ea})
    for(const xf of [.28,.55,.80])for(const zf2 of [.30,.70]){
     const lm=new T.Mesh(ledBoxG,led302Mat);lm.position.set(x0+roomW*xf,zf+3.08,zN+roomD*zf2)
     const lr=new T.Mesh(ledRimG,ledFrameMat);lr.position.copy(lm.position)
     g302.add(lm,lr)
    }
    for(const bz of [boardZ-1.55,boardZ+1.55]){
     const bl=new T.Mesh(bbLampG,led302Mat);bl.position.set(fx-.55,zf+2.98,bz);g302.add(bl)
    }

    // Interactive spinning ceiling fans for 302.
    const fans302=[]
    for(const xf of [.28,.54,.78]){
     const fm=new T.Mesh(fanBladeG,fanMat);fm.position.set(x0+roomW*xf,zf+3.14,zMid)
     g302.add(fm);fans302.push(fm)
    }

    // Interactive pleated curtains on north & south windows.
    const curWings=[]
    if(hasNorthWin){
     for(const wf of [.20,.50,.80]){
      const wx=x0+roomW*wf
      const L=new T.Mesh(curtainWingG,northCurtainMat);L.position.set(wx-1.40,baseY+1.88,zN+.10)
      const R=new T.Mesh(curtainWingG,northCurtainMat);R.position.set(wx+1.40,baseY+1.88,zN+.10)
      tag302(L,'curtain');tag302(R,'curtain');g302.add(L,R)
      curWings.push({m:L,cx:wx,side:-1,openOff:1.40,z:zN+.10,ry:0,slope:0})
      curWings.push({m:R,cx:wx,side:1,openOff:1.40,z:zN+.10,ry:0,slope:0})
     }
    }
    for(const sWx of [cMidX-cw*.58,cMidX+cw*.58]){
     const wz=-(ysFront+slope*(sWx-doorFrontX))+.03-.14
     const L=new T.Mesh(curtainWingG,southCurtainMat);L.position.set(sWx-1.44,baseY+1.90,wz);L.rotation.y=Math.PI
     const R=new T.Mesh(curtainWingG,southCurtainMat);R.position.set(sWx+1.44,baseY+1.90,wz);R.rotation.y=Math.PI
     tag302(L,'curtain');tag302(R,'curtain');g302.add(L,R)
     curWings.push({m:L,cx:sWx,side:-1,openOff:1.44,z:wz,ry:Math.PI,slope})
     curWings.push({m:R,cx:sWx,side:1,openOff:1.44,z:wz,ry:Math.PI,slope})
    }

    // Interactive 6.2m sliding blackboard + 86" multimedia screen.
    const bb302=new T.Group();bb302.position.set(fx,baseY+1.81,boardZ)
    bb302.add(new T.Mesh(bbOuterFrameG,trackAlumMat))
    bb302.add(new T.Mesh(bbTrackDarkG,trackGrooveMat))
    bb302.add(new T.Mesh(fixedLeftG,fixedLeftMat))
    bb302.add(new T.Mesh(fixedRightG,fixedRightMat))
    const mm302Mat=new T.MeshStandardMaterial({map:mmTex1,roughness:.22,metalness:.06,emissive:0x101c2c,emissiveIntensity:.55})
    const mm302Mesh=new T.Mesh(mmScreenG,mm302Mat);tag302(mm302Mesh,'screen');bb302.add(mm302Mesh)
    const slLeft=new T.Group()
    slLeft.add(new T.Mesh(bbSlideFrame(0,1.44),trackAlumMat))
    const slLFace=new T.Mesh(bbFace(1.37,1.39,-.113,0,0),slideLeftMat);slLeft.add(slLFace)
    slLeft.add(new T.Mesh(boxGeo(.014,.34,.022,-.118,0,.68),handleMat))
    slLeft.position.z=-1.84;tag302(slLeft,'board');bb302.add(slLeft)
    const slRight=new T.Group()
    slRight.add(new T.Mesh(bbSlideFrame(0,1.82),trackAlumMat))
    const slRFace=new T.Mesh(bbFace(1.75,1.39,-.113,0,0),slideRightMat);slRight.add(slRFace)
    slRight.add(new T.Mesh(boxGeo(.014,.34,.022,-.118,0,-.87),handleMat))
    slRight.position.z=2.04;tag302(slRight,'board');bb302.add(slRight)
    g302.add(bb302)
    const ac=new T.Group(),wind=new T.Group()
    ac.position.set(x1-.726,baseY+.88,zN+.48);ac.rotation.y=-Math.PI/2
    const offTex=makeAcFrontTex(''),onTex=makeAcFrontTex('26°')
    const panel=new T.Mesh(new T.PlaneGeometry(.46,1.72),new T.MeshLambertMaterial({map:offTex}))
    ac.add(tag302(panel,'ac'),wind);wind.visible=false
    const blade=boxGeo(.31,.02,.075,0,0,.0375),silver=new T.MeshLambertMaterial({color:0xb4c3c9})
    for(let i=-1;i<=1;i++){
     const flap=new T.Mesh(blade,silver);flap.position.set(0,.53+i*.12,.004);wind.add(flap)
    }
    for(let i=-2;i<=2;i++){
     const path=new T.CatmullRomCurve3([
      new T.Vector3(i*.06,.51,.08),new T.Vector3(i*.14,.46,.55),
      new T.Vector3(i*.29,.25,1.12),new T.Vector3(i*.40,-.12,1.65)])
     wind.add(new T.Mesh(new T.TubeGeometry(path,32,.018,5,false),
      new T.MeshBasicMaterial({color:0x98efff,transparent:true,depthWrite:false})))
    }
    g302.add(ac)
    scene.add(g302)

    const st={frontDoor:true,backDoor:true,light:true,fan:true,curtain:false,board:true,screen:1,ac:false}
    const ph={frontDoor:1,backDoor:1,curtain:0,board:1,fanAng:0,fanSpd:2.4}
    const items=[
     {id:'ac',name:'空调',anchor:new T.Vector3(x1-.78,baseY+1.18,zN+.48),getState:()=>st.ac,label:()=>st.ac?'关闭空调':'开启空调'},
     {id:'frontDoor',name:'前门',anchor:new T.Vector3(doorFrontX,baseY+1.35,zDoorFront+.08),getState:()=>st.frontDoor,label:()=>st.frontDoor?'关前门':'开前门'},
     {id:'backDoor',name:'后门',anchor:new T.Vector3(doorBackX,baseY+1.35,zDoorBack+.08),getState:()=>st.backDoor,label:()=>st.backDoor?'关后门':'开后门'},
     {id:'light',name:'灯光',anchor:new T.Vector3(doorFrontX-1.18,baseY+1.52,zDoorFront-.28),getState:()=>st.light,label:()=>st.light?'关灯':'开灯'},
     {id:'fan',name:'吊扇',anchor:new T.Vector3(doorFrontX-.86,baseY+1.52,zDoorFront-.28),getState:()=>st.fan,label:()=>st.fan?'关吊扇':'开吊扇'},
     {id:'curtain',name:'窗帘',anchor:new T.Vector3(x0+roomW*.50,baseY+1.85,zN+.18),getState:()=>st.curtain,label:()=>st.curtain?'拉开窗帘':'拉上窗帘'},
     {id:'board',name:'黑板',anchor:new T.Vector3(fx-.25,baseY+1.85,boardZ-1.45),getState:()=>st.board,label:()=>st.board?'合上黑板':'拉开黑板'},
     {id:'screen',name:'多媒体',anchor:new T.Vector3(fx-.20,baseY+1.85,boardZ),getState:()=>st.screen>0,label:()=>st.screen===0?'打开屏幕':st.screen===1?'切换课件':'关闭屏幕'},
    ]
    const applySwitchVisual=()=>{
     rockL.rotation.x=st.light?-.18:.18;rockF.rotation.x=st.fan?-.18:.18
     rockerMatL.emissiveIntensity=st.light?.38:0;ledDotL.material.color.set(st.light?0xffc438:0x4a4e54)
     rockerMatF.emissiveIntensity=st.fan?.38:0;ledDotF.material.color.set(st.fan?0x4ce0a0:0x4a4e54)
     led302Mat.color.set(st.light?0xfff9ea:0x60656c)
    }
    const applyScreen=()=>{
     mm302Mat.map=st.screen===2?mmTex2:st.screen===1?mmTex1:mmTex0
     mm302Mat.emissiveIntensity=st.screen===0?0:.58
     mm302Mat.needsUpdate=true
    }
    applySwitchVisual()
    rm302Ctx={
     center:new T.Vector3((x0+x1)/2,baseY+1.6,zMid),
     updateAC(t){
      if(!st.ac)return
      for(let i=0;i<3;i++)wind.children[i].rotation.x=.26+.22*Math.sin(t*1.8)
      for(let i=3;i<wind.children.length;i++){
       const jet=wind.children[i],p=(t*.82+i*.37)%1
       // Each tube segment has five faces with six indices each.
       jet.geometry.setDrawRange(Math.max(0,Math.floor(46*p)-14)*30,420)
       jet.material.opacity=.55*Math.sin(Math.PI*p)
      }
     },
     g302,st,ph,doorFrontX,doorBackX,zS,zDoorFront,zDoorBack,slope,baseY,frontDoorPivot,backDoorPivot,curWings,slLeft,slRight,fans302,
     inZone:p=>p.x>=x0-1.0&&p.x<=x1+1.0&&p.z>=zN-1.0&&p.z<=zS+3.2&&p.y>=baseY-.8&&p.y<=baseY+3.6,
     doorBlocked:(x,y,z)=>{
      if(y<baseY-.4||y>baseY+2.4)return false
      if(ph.frontDoor<.45&&x>=doorFrontX-.66&&x<=doorFrontX+.66&&z>=zDoorFront-.28&&z<=zDoorFront+.26)return true
      if(ph.backDoor<.45&&x>=doorBackX-.66&&x<=doorBackX+.66&&z>=zDoorBack-.28&&z<=zDoorBack+.26)return true
      return false
     },
    }
    room302={
     items,
     inZone:rm302Ctx.inZone,
     inRoom:p=>p.x>=x0-.2&&p.x<=x1+.2&&p.z>=zN-.2&&p.z<=zDoorFront+.15&&p.y>=baseY-.5&&p.y<=baseY+3.5,
     pick(raycaster){
      const hit=raycaster.intersectObjects(pickables,false).find(h=>h.distance<6.5&&h.object.visible)
      return hit?.object.userData.room302||null
     },
     toggle(id,playerPos){
      if(id==='frontDoor'||id==='backDoor'){
       const dx=id==='frontDoor'?doorFrontX:doorBackX
       const dz=id==='frontDoor'?zDoorFront:zDoorBack
       if(st[id]&&playerPos&&Math.abs(playerPos.x-dx)<.72&&Math.abs(playerPos.z-dz)<.58)
        return {ok:false,msg:'请先离开门口再关门'}
       st[id]=!st[id]
       return {ok:true,msg:`高三9班 · 已${st[id]?'打开':'关闭'}${id==='frontDoor'?'前门':'后门'}`}
      }
      if(id==='ac'){
       st.ac=!st.ac;wind.visible=st.ac;panel.material.map=st.ac?onTex:offTex
       return {ok:true,msg:st.ac?'空调已开启 · 26°C':'空调已关闭'}
      }
      if(id==='light'){st.light=!st.light;applySwitchVisual();return {ok:true,msg:`高三9班 · 已${st.light?'开灯':'关灯'}`}}
      if(id==='fan'){st.fan=!st.fan;applySwitchVisual();return {ok:true,msg:`高三9班 · 已${st.fan?'开启':'关闭'}吊扇`}}
      if(id==='curtain'){st.curtain=!st.curtain;return {ok:true,msg:`高三9班 · 已${st.curtain?'拉上':'拉开'}窗帘`}}
      if(id==='board'){st.board=!st.board;return {ok:true,msg:`高三9班 · 已${st.board?'拉开':'合上'}黑板`}}
      if(id==='screen'){
       st.screen=st.screen===1?2:st.screen===2?0:1
       if(st.screen>0&&!st.board)st.board=true
       applyScreen()
       return {ok:true,msg:st.screen===0?'高三9班 · 多媒体已息屏':st.screen===2?'高三9班 · 切换晨读课件':'高三9班 · 切换数学课件'}
      }
      return {ok:false,msg:''}
     },
    }
   }

   // Expanded full-width desk layout filling BOTH north & south window strips (Fig. 3).
   const counts=roomD>=15.5?[3,3,3,3,3]:roomD>=13.0?[2,3,3,3,2]:[2,3,3,2]
   const deskPitchZ=.60,marginN=.70,marginS=1.24
   const totalDeskZ=counts.reduce((a,b)=>a+b,0)*deskPitchZ
   const availZ=roomD-marginN-marginS
   const aisle=Math.max(.84,(availZ-totalDeskZ)/(counts.length-1))
   const blocks=[]
   let bz=zN+marginN
   for(const n of counts){blocks.push({n,z0:bz});bz+=n*deskPitchZ+aisle}

   const podiumX=x1-1.82
   const availX=(podiumX-1.35)-(x0+1.55)
   const rowPitchX=Math.min(1.36,availX/5)
   const deskX0=x0+1.55+(availX-5*rowPitchX)/2

   for(let row=0;row<6;row++){
    const dx=deskX0+row*rowPitchX
    for(const blk of blocks){
     const bzEnd=blk.z0+blk.n*deskPitchZ
     rcBoxes.push(new T.Box3(
      new T.Vector3(dx-.22,baseY,blk.z0+.06),
      new T.Vector3(dx+.22,baseY+.78,bzEnd-.06)
     ))
     for(let j=0;j<blk.n;j++){
      const dz=blk.z0+(j+.5)*deskPitchZ
      const seed=(floor*17+idx*11+row*7+j*5+blk.n*3)%13
      const jx=((seed%3)-1)*.03,jr=((seed%5)-2)*.05
      fl.desks.push([dx,baseY,dz])
      fl.stools.push([dx-.44+jx,baseY,dz,jr])
      if(seed<9)fl.books.push([dx+.03,baseY+.768,dz+(j%2?-.09:.09),seed])
      if(seed%2===0)fl.papers.push([dx-.04,baseY+.747,dz+(j%2?.08:-.08),seed])
      if(seed%3===0)fl.bottles.push([dx-.08,baseY+.84,dz+(j%2?.21:-.21)])
      if(seed===1||seed===7)fl.bags.push([dx-.02,baseY+.44,blk.z0-.06])
     }
    }
   }
   roomColliders.push({floorBounds:fl.bounds,
    bounds:new T.Box3(new T.Vector3(x0,baseY-.2,zN),new T.Vector3(x1,baseY+3.5,zS)),
    boxes:rcBoxes,
   })
  }

  addInst(mid,ledBoxG,ledMat,leds,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,ledRimG,ledFrameMat,leds,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,bbOuterFrameG,trackAlumMat,boards,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,bbTrackDarkG,trackGrooveMat,boards,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,bbSlideTrimG,trackAlumMat,boards,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,bbHandleG,handleMat,boards,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,mmScreenG,mmScreenMat,boards,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,fixedLeftG,fixedLeftMat,boards,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,fixedRightG,fixedRightMat,boards,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,slideLeftG,slideLeftMat,boards,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,slideRightG,slideRightMat,boards,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,bannerFaceG,bannerMat,banners,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,bbLampG,whiteTrimMat,bbLamps,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,speakerG,darkMat,speakers,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,switchG,whiteTrimMat,switches,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,ctrlBoxG,whiteTrimMat,ctrlBoxes,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,cardG,darkMat,cards,(im,i,[x,y,z])=>put(im,i,x,y,z,Math.PI/2))
  addInst(mid,honorG,honorMat,honors,(im,i,[x,y,z])=>put(im,i,x,y,z,Math.PI/2))
  addInst(mid,honorRimG,goldMat,honors,(im,i,[x,y,z])=>put(im,i,x,y,z-.008,Math.PI/2))
  addInst(mid,rodG,rodMat,rods,(im,i,[x,y,z,ry])=>put(im,i,x,y,z,ry))
  addInst(mid,curtainWingG,northCurtainMat,nCurtains,(im,i,[x,y,z])=>put(im,i,x,y,z))
  addInst(mid,curtainWingG,southCurtainMat,sCurtains,(im,i,[x,y,z])=>put(im,i,x,y,z,Math.PI))
  addInst(winGroup,new T.PlaneGeometry(2.85,1.95),winPaneMat,sWins,(im,i,[x,y,z])=>put(im,i,x,y,z,slope))
  addInst(winGroup,new T.PlaneGeometry(2.60,2.00),winPaneMat,nWins,(im,i,[x,y,z])=>put(im,i,x,y,z,0))
  addInst(winGroup,new T.PlaneGeometry(1.20,.55),transomMat,transoms,(im,i,[x,y,z])=>put(im,i,x,y,z,slope))

  // Per-floor furniture & micro-prop groups (tight LOD culling keeps close-ups ultra-smooth!).
  for(const fl of byFloor.values()){
   const desksGrp=new T.Group(),microGrp=new T.Group()
   addInst(desksGrp,deskBodyG,furnVCMat,fl.desks,(im,i,[x,y,z])=>put(im,i,x,y,z))
   addInst(desksGrp,stoolBodyG,furnVCMat,fl.stools,(im,i,[x,y,z,r])=>put(im,i,x,y,z,r))
   addInst(desksGrp,acG,acMat,fl.acs,(im,i,[x,y,z])=>put(im,i,x,y,z))
   addInst(desksGrp,new T.PlaneGeometry(.46,1.72),acFrontMat,fl.acFronts,(im,i,[x,y,z])=>put(im,i,x,y,z,-Math.PI/2))
   addInst(desksGrp,lecternG,lecternMat,fl.lecterns,(im,i,[x,y,z])=>put(im,i,x,y,z))
   addInst(desksGrp,sideStandG,sideStandMat,fl.stands,(im,i,[x,y,z])=>put(im,i,x,y,z))
   addInst(desksGrp,potG,acMat,fl.pots,(im,i,[x,y,z])=>put(im,i,x,y,z))
   addInst(desksGrp,bushG,plantMat,fl.pots,(im,i,[x,y,z])=>put(im,i,x,y+.22,z))
   addInst(microGrp,bookStackG,bookMat,fl.books,(im,i,[x,y,z,seed])=>{
    put(im,i,x,y,z,(seed-6)*.06,.92+(seed%3)*.10,.70+(seed%4)*.32,.92+(seed%2)*.12)
    im.setColorAt(i,tmpCol.set(BOOK_PAL[seed%BOOK_PAL.length]))
   })
   addInst(microGrp,paperG,paperMat,fl.papers,(im,i,[x,y,z,seed])=>put(im,i,x,y,z,(seed-5)*.08))
   addInst(microGrp,bottleG,bottleMat,fl.bottles,(im,i,[x,y,z])=>put(im,i,x,y,z))
   addInst(microGrp,bagG,bagMat,fl.bags,(im,i,[x,y,z])=>put(im,i,x,y,z))
   const fanMesh=addInst(microGrp,fanBladeG,fanMat,fl.fans,(im,i,[x,y,z])=>put(im,i,x,y,z))
   scene.add(desksGrp,microGrp)
   floorGroups.push({bounds:fl.bounds,midY:fl.midY,desksGrp,microGrp,fanMesh,fans:fl.fans})
  }
  scene.add(winGroup,mid)
  buildingGroups.push({bounds:bBox,winGroup,mid})
 }

 const roomLight=new T.PointLight(0xfff5e4,0,18,1.4)
 const probe=new T.Box3()
 scene.add(roomLight)
 let theme=0

 return {
  room302,
  setTheme(i){
   theme=i
   ledMat.color.set(i===2?0xfff1c9:0xfff9ea)
  },
  hitsFurniture(x,y,z){
   if(rm302Ctx?.doorBlocked(x,y,z))return true
   probe.min.set(x-.24,y+.25,z-.24)
   probe.max.set(x+.24,y+1.05,z+.24)
   for(const rc of roomColliders){
    if(!rc.bounds.intersectsBox(probe))continue
    if(rc.boxes.some(b=>b.intersectsBox(probe)))return true
   }
   return false
  },
  update(t,camera,frustum,dt=.016){
   const eye=camera.position
   for(const bg of buildingGroups){
    const d=bg.bounds.distanceToPoint(eye)
    const inView=!frustum||frustum.intersectsBox(bg.bounds)
    bg.winGroup.visible=inView&&d<220
    bg.mid.visible=inView&&d<46
   }
   // Closed floors and side walls hide the furniture in adjacent classrooms.
   const indoor=roomColliders.find(rc=>rc.bounds.containsPoint(eye))
   for(const fg of floorGroups){
    if(indoor&&fg.bounds!==indoor.floorBounds){
     fg.desksGrp.visible=fg.microGrp.visible=false
     continue
    }
    const fd=fg.bounds.distanceToPoint(eye)
    const inView=!frustum||frustum.intersectsBox(fg.bounds)
    const floorNear=eye.y<22?Math.abs(eye.y-fg.midY)<5.5:false
    fg.desksGrp.visible=inView&&fd<24&&floorNear
    fg.microGrp.visible=inView&&fd<15&&floorNear
    if(fg.microGrp.visible&&fg.fanMesh){
     fg.fans.forEach(([x,y,z],i)=>{
      dummy.position.set(x,y,z);dummy.rotation.set(0,t*2.4+i,0);dummy.scale.set(1,1,1);dummy.updateMatrix()
      fg.fanMesh.setMatrixAt(i,dummy.matrix)
     })
     fg.fanMesh.instanceMatrix.needsUpdate=true
    }
   }
   if(rm302Ctx){
    const {g302,st,ph,frontDoorPivot,backDoorPivot,curWings,slLeft,slRight,fans302}=rm302Ctx
    g302.visible=eye.distanceTo(rm302Ctx.center)<56
    if(g302.visible)rm302Ctx.updateAC(t)
    const damp=(cur,tgt,k)=>T.MathUtils.damp(cur,tgt,k,dt)
    ph.frontDoor=damp(ph.frontDoor,st.frontDoor?1:0,8)
    ph.backDoor=damp(ph.backDoor,st.backDoor?1:0,8)
    ph.curtain=damp(ph.curtain,st.curtain?1:0,7)
    ph.board=damp(ph.board,st.board?1:0,7)
    ph.fanSpd=damp(ph.fanSpd,st.fan?2.4:0,3.2)
    ph.fanAng+=ph.fanSpd*dt
    frontDoorPivot.rotation.y=rm302Ctx.slope-1.62*ph.frontDoor
    backDoorPivot.rotation.y=rm302Ctx.slope+1.62*ph.backDoor
    for(const w of curWings){
     const sx=T.MathUtils.lerp(1.0,3.20,ph.curtain)
     const off=T.MathUtils.lerp(w.openOff,.72,ph.curtain)
     w.m.position.x=w.cx+w.side*off
     w.m.scale.x=sx
    }
    slLeft.position.z=T.MathUtils.lerp(-.73,-1.84,ph.board)
    slRight.position.z=T.MathUtils.lerp(.89,2.04,ph.board)
    fans302.forEach((fm,i)=>{fm.rotation.y=ph.fanAng+i})
   }
   let best=null,bestD=12
   for(const rc of roomCenters){
    const inside=eye.x>=rc.x0-.5&&eye.x<=rc.x1+.5&&eye.z>=rc.zN-.5&&eye.z<=rc.zS+3.2&&eye.y>=rc.baseY-.5&&eye.y<=rc.baseY+3.8
    const d=Math.hypot(eye.x-rc.x,eye.y-rc.y,eye.z-rc.z)+(inside?0:4)
    if(d<bestD){bestD=d;best=rc}
   }
   if(best){
    roomLight.position.set(best.x,best.y,best.z)
    if(best.is302&&rm302Ctx){
     const lit=rm302Ctx.st.light
     const dim=1-.65*rm302Ctx.ph.curtain
     roomLight.intensity=lit?(theme===2?4.2:theme===1?3.6:3.4):(theme===2?.06:.12*dim)
    }else roomLight.intensity=theme===2?3.2:theme===1?2.5:2.0
   }else roomLight.intensity=0
  }
 }
}
