import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

function makePlaqueTex(){
 const c=document.createElement('canvas');c.width=512;c.height=360
 const x=c.getContext('2d')
 // White stone plaque with crisp crimson-red double border matching Photo 5!
 x.fillStyle='#f4f0e8';x.fillRect(0,0,512,360)
 x.strokeStyle='#9e1f24';x.lineWidth=14;x.strokeRect(16,16,480,328)
 x.strokeStyle='#b83236';x.lineWidth=3;x.strokeRect(32,32,448,296)
 // Small golden emblem header
 x.fillStyle='#9e1f24';x.font='bold 34px "Microsoft YaHei",serif';x.textAlign='center';x.textBaseline='middle'
 x.fillText('临川一中',256,108)
 x.strokeStyle='#c8a45c';x.lineWidth=3;x.beginPath();x.moveTo(136,144);x.lineTo(376,144);x.stroke()
 x.fillStyle='#8c1a1f';x.font='bold 104px "KaiTi","Microsoft YaHei",serif'
 x.fillText('若士楼',256,238)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeRedWallTex(){
 const c=document.createElement('canvas');c.width=1024;c.height=640
 const x=c.getContext('2d')
 // Vibrant crimson-red gradient matching Photo 6's iconic focal wall!
 const g=x.createLinearGradient(0,0,1024,640)
 g.addColorStop(0,'#b81c20');g.addColorStop(.55,'#d22624');g.addColorStop(1,'#961418')
 x.fillStyle=g;x.fillRect(0,0,1024,640)
 // Subtle golden decorative wave ribbons at bottom
 x.fillStyle='rgba(246,204,96,0.28)'
 x.beginPath();x.moveTo(0,510);x.quadraticCurveTo(290,430,580,520);x.quadraticCurveTo(840,590,1024,480);x.lineTo(1024,640);x.lineTo(0,640);x.closePath();x.fill()
 x.fillStyle='rgba(255,222,126,0.22)'
 x.beginPath();x.moveTo(0,550);x.quadraticCurveTo(360,490,720,575);x.lineTo(1024,520);x.lineTo(1024,640);x.lineTo(0,640);x.closePath();x.fill()
 // Top circular golden emblems
 ;[412,512,612].forEach(cx=>{
  x.beginPath();x.arc(cx,118,30,0,Math.PI*2);x.strokeStyle='#f7d87a';x.lineWidth=4;x.stroke()
  x.beginPath();x.arc(cx,118,16,0,Math.PI*2);x.fillStyle='rgba(247,216,122,0.55)';x.fill()
 })
 x.textAlign='center';x.textBaseline='middle'
 x.fillStyle='#ffe89e';x.font='bold 74px "KaiTi","Microsoft YaHei",serif'
 x.fillText('临川一中红色快乐驿站',512,248)
 x.fillStyle='#fff4d8';x.font='bold 32px "Microsoft YaHei",sans-serif'
 x.fillText('学生社团活动中心',512,324)
 x.strokeStyle='rgba(255,226,140,0.65)';x.lineWidth=3
 x.beginPath();x.moveTo(220,368);x.lineTo(804,368);x.stroke()
 x.font='bold 36px "Microsoft YaHei",sans-serif';x.fillStyle='#fff6de'
 x.fillText('1F   团委 · 社团大厅',512,424)
 x.fillText('2F   阅览 · 书画展厅',512,482)
 x.fillText('3F   报告 · 学术会议',512,540)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function makeScreenTex(){
 const c=document.createElement('canvas');c.width=1024;c.height=460
 const x=c.getContext('2d')
 const g=x.createLinearGradient(0,0,1024,460)
 g.addColorStop(0,'#12274a');g.addColorStop(.5,'#1c3f73');g.addColorStop(1,'#0e1f3b')
 x.fillStyle=g;x.fillRect(0,0,1024,460)
 x.strokeStyle='rgba(232,196,112,0.65)';x.lineWidth=6;x.strokeRect(22,22,980,416)
 x.textAlign='center';x.textBaseline='middle'
 x.fillStyle='#f6d982';x.font='bold 36px "Microsoft YaHei",serif'
 x.fillText('江西省临川第一中学 · 若士楼',512,132)
 x.fillStyle='#ffffff';x.font='bold 64px "Microsoft YaHei",sans-serif'
 x.fillText('阶 梯 教 室 · 报 告 厅',512,238)
 x.fillStyle='rgba(218,232,248,0.85)';x.font='28px "Microsoft YaHei",sans-serif'
 x.fillText('崇德求实 · 博学创新',512,332)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}

function boxGeo(w,h,d,tx=0,ty=0,tz=0){
 const g=new T.BoxGeometry(w,h,d);g.translate(tx,ty,tz);return g
}

export function buildHall(scene,rails){
 const group=new T.Group()
 const center=new T.Vector3(172,8,248)

 // 1. "临川一中 · 若士楼" red-bordered white stone plaque moved south to outer colonnade arch rim[22] (Fig. 2).
 const theta=22*Math.PI/32
 const nx=Math.cos(theta),nz=Math.sin(theta)
 const plaque=new T.Mesh(new T.BoxGeometry(1.72,1.22,.08),new T.MeshLambertMaterial({map:makePlaqueTex()}))
 plaque.position.set(172+25*nx+.80*nx,6.2,255+20*nz+.80*nz)
 plaque.rotation.y=Math.atan2(nx,nz)
 group.add(plaque)

 // 2. "临川一中红色快乐驿站" vibrant crimson feature wall mural on 1F atrium back wall (Photo 6).
 const mural=new T.Mesh(new T.PlaneGeometry(6.4,3.9),new T.MeshLambertMaterial({map:makeRedWallTex(),emissive:0x360808,emissiveIntensity:.35}))
 mural.position.set(172.0,5.42,241.18)
 group.add(mural)

 // 3. Classical white plaster bust sculpture on crimson-red velvet draped pedestal (Photo 8).
 const bustGroup=new T.Group()
 bustGroup.position.set(156.4,3.40,255.2)
 const velvetMat=new T.MeshLambertMaterial({color:0xb3141c,emissive:0x220406,emissiveIntensity:.25})
 const plasterMat=new T.MeshLambertMaterial({color:0xf4f2ec})
 const plinth=new T.Mesh(boxGeo(.82,1.02,.82,0,.51,0),velvetMat)
 const skirt=new T.Mesh(boxGeo(.96,.12,.96,0,.06,0),velvetMat)
 const bustGeo=mergeGeometries([
  new T.CylinderGeometry(.14,.16,.12,10).translate(0,1.08,0),
  new T.BoxGeometry(.48,.34,.24).translate(0,1.30,0),
  new T.CylinderGeometry(.095,.11,.18,10).translate(0,1.54,0),
  new T.SphereGeometry(.175,12,10).translate(0,1.76,0),
  new T.BoxGeometry(.055,.09,.07).translate(0,1.74,.165),
  new T.SphereGeometry(.145,10,8).translate(0,1.87,-.04),
 ])
 const bust=new T.Mesh(bustGeo,plasterMat)
 bustGroup.add(skirt,plinth,bust)
 group.add(bustGroup)

 // 4. Tiered lecture hall projection screen + acoustic wood slat panels + lectern on stage.
 const screen=new T.Mesh(new T.PlaneGeometry(8.8,3.9),new T.MeshStandardMaterial({map:makeScreenTex(),roughness:.25,emissive:0x10203a,emissiveIntensity:.45}))
 screen.position.set(171.8,6.75,240.82);screen.rotation.y=Math.PI
 group.add(screen)
 const slatMat=new T.MeshLambertMaterial({color:0x8e5c34})
 for(const sx of [165.4,178.2]){
  const panel=new T.Mesh(new T.BoxGeometry(2.6,4.2,.12),slatMat)
  panel.position.set(sx,6.55,240.82);group.add(panel)
 }
 const lectern=new T.Mesh(mergeGeometries([boxGeo(.72,1.05,1.10,0,.525,0),boxGeo(.84,.06,1.22,0,1.08,0)]),slatMat)
 lectern.position.set(171.8,4.02,237.8);group.add(lectern)

 // 5. Instanced tiered lecture-hall desks + folding burgundy seats + steel legs (160 seats, only 3 draw calls!).
 const deskG=mergeGeometries([boxGeo(.92,.04,.46,0,.74,0),boxGeo(.92,.36,.04,0,.56,.21)])
 const seatG=mergeGeometries([boxGeo(.52,.06,.44,0,.44,-.38),boxGeo(.52,.42,.06,0,.67,-.57)])
 const legG=mergeGeometries([boxGeo(.045,.72,.045,-.42,.36,0),boxGeo(.045,.72,.045,.42,.36,0)])
 const deskMat=new T.MeshLambertMaterial({color:0xd8bd92})
 const seatMat=new T.MeshLambertMaterial({color:0x8c2329})
 const legMat=new T.MeshLambertMaterial({color:0x363b42})
 const seats=[],colliders=[
  new T.Box3(new T.Vector3(155.9,3.4,254.7),new T.Vector3(156.9,5.4,255.7)), // bust pedestal
  new T.Box3(new T.Vector3(171.2,4.0,237.2),new T.Vector3(172.4,5.2,238.4)), // stage lectern
 ]
 const blocks=[[156.4,5],[165.4,10],[179.4,5]]
 for(let tr=0;tr<8;tr++){
  const tz=234.6-tr*1.20
  const ty=3.48+.25*(tr+1)
  for(const [bx,cnt] of blocks){
   colliders.push(new T.Box3(new T.Vector3(bx-.1,ty,tz-.65),new T.Vector3(bx+cnt*1.0+.1,ty+.82,tz+.25)))
   for(let j=0;j<cnt;j++)seats.push([bx+(j+.5)*1.0,ty,tz])
  }
 }
 const dummy=new T.Object3D()
 const makeInst=(geo,mat)=>{
  const im=new T.InstancedMesh(geo,mat,seats.length)
  seats.forEach(([x,y,z],i)=>{dummy.position.set(x,y,z);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix)})
  im.instanceMatrix.needsUpdate=true;return im
 }
 group.add(makeInst(deskG,deskMat),makeInst(seatG,seatMat),makeInst(legG,legMat))

 // 6. Lecture-hall ceiling recessed warm-white LED panels.
 const ledG=new T.BoxGeometry(1.1,.06,1.1)
 const ledMat=new T.MeshBasicMaterial({color:0xfff7e2})
 const ledPts=[]
 for(const lx of [156,162.5,169,175.5,182,188.5])for(const lz of [227,232,237])ledPts.push([lx,15.30,lz])
 const ledIm=new T.InstancedMesh(ledG,ledMat,ledPts.length)
 ledPts.forEach(([x,y,z],i)=>{dummy.position.set(x,y,z);dummy.updateMatrix();ledIm.setMatrixAt(i,dummy.matrix)})
 ledIm.instanceMatrix.needsUpdate=true
 group.add(ledIm)

 // Dynamic interior fill lights (zero cost when camera is outside HALL!).
 const atriumLight=new T.PointLight(0xfff4dc,0,34,1.2)
 atriumLight.position.set(172,10.5,254)
 const lectureLight=new T.PointLight(0xfff3d8,0,30,1.2)
 lectureLight.position.set(171.8,11.0,232)
 group.add(atriumLight,lectureLight)
 scene.add(group)

 const probe=new T.Box3()
 let theme=0
 return {
  setTheme(i){theme=i;ledMat.color.set(i===2?0xffeed0:0xfff7e2)},
  hitsFurniture(x,y,z){
   if(x<146||x>196||z<222||z>260||y<3||y>15.6)return false
   if(Math.abs(z-255.96)<.44&&(x<150.44||x>193.26))return true
   if(Math.abs(z-256.2)<.65&&Math.abs(x-158)<.65)return true
   // Project onto the same inclined segments that form the rendered handrails.
   for(const [ax,az,ay,bx,bz,by] of rails){
    const dx=bx-ax,dz=bz-az
    const t=T.MathUtils.clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1)
    const h=ay+t*(by-ay)
    if(y<h+1&&y+1.5>h&&(x-ax-t*dx)**2+(z-az-t*dz)**2<.34**2)return true
   }
   // Continuous gallery wall above the two ground-floor doorways.
   if(x>146.56&&x<194.14&&Math.abs(z-241)<.48&&y+1.55>3.4&&y<15.6){
    if(y+1.55>6.4||Math.min(Math.abs(x-159.6),Math.abs(x-184.4))>1.12)return true
   }
   if(y>6.8)return false
   probe.min.set(x-.24,y+.25,z-.24);probe.max.set(x+.24,y+1.05,z+.24)
   return colliders.some(b=>b.intersectsBox(probe))
  },
  update(t,camera){
   const d=camera.position.distanceTo(center)
   group.visible=d<180
   const near=d<56
   const baseI=theme===2?3.6:theme===1?2.8:2.2
   atriumLight.intensity=near?baseI:0
   lectureLight.intensity=near?baseI:0
  }
 }
}
