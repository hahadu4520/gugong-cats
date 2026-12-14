
const D=window.Gugong={"id": "gugong.wumen", "axes": "meters [x east,y north], Three.js (x,height,-y)", "spawn": [0, -66, 0], "roads": [[[-14.5, -42], [-14.5, -2], [-14.5, 31], [-14.5, 52], [-14.5, 82], [-14.5, 98]], [[0, -42], [0, -2], [0, 31], [0, 52], [0, 82], [0, 98]], [[14.5, -42], [14.5, -2], [14.5, 31], [14.5, 52], [14.5, 82], [14.5, 98]], [[-29, 52], [-29, 82]], [[29, 52], [29, 82]]], "walkable": [[-48, -78, 48, -0.65], [-68, 30.65, 68, 53.35], [-68, 80.65, 68, 104], [-2.21, -2, 2.21, 32], [-16.35, -2, -12.65, 32], [12.65, -2, 16.35, 32], [-3.38, 52, 3.38, 82], [11.91, 52, 17.09, 82], [-17.09, 52, -11.91, 82], [26.41, 52, 31.59, 82], [-31.59, 52, -26.41, 82]], "blocks": [], "investigate": [["stud", "鎏金门钉", 1.7, 1, "铜钉上挂着一根白胡须。"], ["light", "壁灯", -1.7, 26.9, "灯下的爪印一路朝北。"], ["bridge", "金水桥", 0, 67, "水面漾开了小圈，桥那头传来一声喵。"]], "light": [["晨光", "08:00", 18, 13, 17, 16767691, 3.78], ["午后", "14:00", -9, 24, 13, 16773090, 3.46], ["暮色", "17:00", -22, 9, 8, 16750400, 3.02]]},T=THREE,$=id=>document.getElementById(id),{sin,cos,PI,abs,hypot,min,max}=Math,cl=(a,b,c)=>max(b,min(a,c)),scene=new T.Scene(),V=T.Vector3,cam=new T.PerspectiveCamera(56,1,.055,380)
let ctx,hero,texture,shadow,cast,steps=0
function character(){
 const cv=document.createElement('canvas');cv.width=512;cv.height=384;ctx=cv.getContext('2d');texture=new THREE.CanvasTexture(cv);texture.colorSpace=THREE.SRGBColorSpace
 hero=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthWrite:false,alphaTest:.04}));hero.center.set(.5,.068);hero.scale.set(1.67,1.2525,1);scene.add(hero)
 let sh=document.createElement('canvas');sh.width=sh.height=128;let cc=sh.getContext('2d'),g=cc.createRadialGradient(64,64,1,64,64,64);g.addColorStop(0,'#211b19bb');g.addColorStop(1,'#211b1900');cc.fillStyle=g;cc.fillRect(0,0,128,128)
 shadow=new THREE.Mesh(new THREE.PlaneGeometry(1.05,.64),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sh),transparent:true,depthWrite:false}));scene.add(shadow)
 let shape=new THREE.PlaneGeometry(1.24,1.04)
 shape.translate(0,.43,0)
 cast=new THREE.Mesh(shape,new THREE.MeshBasicMaterial({color:0x24202a,map:texture,transparent:true,opacity:.24,depthWrite:false,side:THREE.DoubleSide}))
 cast.renderOrder=-1;cast.rotation.order='YXZ';scene.add(cast)
}
let gait=0,lean=0,look=0,follow=0,drive=0,orbit=0
function angle(d){return Math.atan2(sin(d),cos(d))}
function paintCat(t,moving,dir){
 const c=ctx,tau=2*PI,p=steps*tau,k=window.manual&&!window.drill?1:gait
 const ink='#382020',coat='#fc892f',stripe='#c14f1c',milk='#fff8e8',scarf='#007269',shade='#d96524',rose='#fa9b89'
 const mix=(a,b,u)=>a+(b-a)*u,soft=(x,a,b)=>{let v=cl((x-a)/(b-a),0,1);return v*v*(3-2*v)}
 const path=(d,f,s=ink,w=3.4)=>{let z=new Path2D(d);if(f){c.fillStyle=f;c.fill(z)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(z)}return z}
 function dot(x,y,r,h,f,a=0){c.beginPath();c.ellipse(x,y,r,h,a,0,tau);c.fillStyle=f;c.fill()}
 function group(x,y,a=0){c.save();c.translate(x,y);c.rotate(a)}
 const mirror=sin(dir)<0?-1:1,C=cos(dir),S=abs(sin(dir)),fwd=-C
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,512,384);c.translate(256,358);c.scale(1.54*mirror,1.54);c.lineJoin=c.lineCap='round'
 const run=soft(drive,3.88,6.55),bob=k*(1.6+3.1*cos(p*2-.48)+run*1.7*cos(p*2-.48))+(1-k)*1.27*sin(t*2.6)
 const span=33+k*(3.1+3.5*run*cos(2*p-.5)),hip=-S*span+C*(2.2*k*sin(p)-lean*9)*mirror,should=S*span+C*(lean*9-1.1*k*sin(p))*mirror
 const hy=-59-bob+S*k*2.1*sin(p),sy=-69-.94*bob-S*k*2.1*sin(p),breath=(1-k)*sin(t*2.35)
 function tail(){
  let dx=-S*(65+5*run)+C*mirror*(63+7*sin(t*2.6)-13*follow)-follow*mirror*20*C
  let tip=cl(hip+dx,-132,132),a=(tip-hip)/Math.sqrt(36+(tip-hip)**2),h=hy-44-20*S+5*C*C+19*k+7*sin(t*2.4)+6*k*sin(p-.8)
  let x0=hip-16*S,y0=hy-3+12*C*C,x1=x0+48*a,y1=y0+5+5*k*sin(p),x2=tip-17*a,y2=h+4*k*cos(p)-12
  let x3=tip+6*a,y3=h+3
  let pts=[]
  for(let j=0;j<=24;j++){
   let u=j/24,r=1-u;pts.push([r*r*r*x0+3*r*r*u*x1+3*r*u*u*x2+u*u*u*x3,r*r*r*y0+3*r*r*u*y1+3*r*u*u*y2+u*u*u*y3])
  }
  let range=(a,b,color,w)=>path('M'+pts.slice(a,b+1).map(q=>q.join(' ')).join('L'),null,color,w)
  range(0,24,ink,22);range(0,24,coat,15.6)
  c.lineCap='butt';range(12,13,stripe,15.4);range(15,16,stripe,15.4);range(19,24,milk,15.6);c.lineCap='round'
  dot(x3,y3,7.9,7.9,milk)
 }
 let over=soft(C,.23,.45)
 if(over<1)tail()
 let legs=[]
 for(let f of [-1,1])for(let side of [-1,1]){
  let near=side*mirror
  let u=steps+(side===1?0:.5)+(f===1?.61:0),v=u-Math.floor(u),stand=.55-.125*run
  let lift=v<stand?0:Math.pow(sin((v-stand)/(1-stand)*PI),1.25)
  let stride=v<stand?1-2*v/stand:2*soft(v,stand,1)-1
  let joint=(f===1?should:hip)+C*near*15.5,fy=(f===1?sy+13:hy)+near*3*S
  let depth=cl(.5+.52*(f*C-near*S),0,1)
  let x=joint+S*(f*1.8+near*8.7*(1-k*.85)+k*stride*(23+11*run))+C*near*(1.3+2*lift*k)
  let y=-10-depth*8-(14+5*run)*k*lift
  let knee=mix(joint,x,.43)-S*(f*9+lift*k*4),ky=mix(fy,y,.52)-4
  legs.push({x,y,joint,fy,knee,ky,f,depth,lift})
 }
 function leg(q,edge){
  let {x,y,joint,fy,knee,ky,f,depth,lift}=q,border=edge?3.3:0
  let color=edge?ink:(depth>.5?shade:coat)
  for(let j=0;j<=16;j++){
   let a=j/16,b=1-a,r=mix(f===1?12.6:17.2,8.65,a)
   dot(b*b*joint+2*b*a*knee+a*a*x,b*b*fy+2*b*a*ky+a*a*y,r+border,r+border,color)
  }
  let X=x+S*2.6
  dot(X,y,11.5+border,8.5+border,edge?ink:depth>.5?'#e7c29e':milk)
  if(!edge&&depth<.5){
   if(C>.5&&f===-1&&k*lift>.15){
    c.save();c.globalAlpha*=k*lift*soft(C,.5,.85);dot(X,y+2,3.8,2.7,'#e99a82')
    for(let i=-1;i<2;i++)dot(X+4*i,y-2+i*i,1.25,1.5,'#e99a82');c.restore()
   }else if(S>.66) for(let i=0;i<2;i++)path('M'+(X+2+i*4)+' '+(y+4)+'l1 2',null,'#ce8e64',1.35)
  }
 }
 legs.sort((a,b)=>b.depth-a.depth)
 for(let q of legs){leg(q,true);leg(q,false)}
 const left=hip-33,right=Math.max(hip+33,should+27),by=hy+30
 const torso='M'+left+' '+(hy+2)+' C'+left+' '+(hy-26)+' '+(hip+10)+' '+(sy-21)+' '+(should+5)+' '+(sy-23)+' Q'+right+' '+(sy-25)+' '+right+' '+(sy+9)+' Q'+(right+2)+' '+(by+5)+' '+(.3*hip)+' '+by+' Q'+(left-2)+' '+(by+4)+' '+left+' '+(hy+2)+'Z'
 c.save();c.clip(path(torso,coat))
 c.globalAlpha=soft(.4-C,0,.45)
 path('M'+(should-1)+' '+(sy-23)+' q-20 35 -14 55 q-4 14 -37 16 l76 10 24 -78Z',milk,null)
 c.globalAlpha=1
 for(let i=-1;i<=1;i++){
  group(hip+(should-hip)*.46+i*12,sy-17+2*abs(i),S*.31)
  path('M-5 -7 Q-5 8 -1 15 Q4 18 5 -7Z',stripe,null);c.restore()
 }
 for(let u of [-1,1]){
  group(hip,hy-3);c.scale(u,1);path('M39 -14 Q13 -11 20 -7 L36 -5 M39 -3 Q17 -1 23 4 L39 7',stripe,null);c.restore()
 }
 c.restore()
 for(let q of legs)if(q.depth<=.5){
  c.save()
  let fade=soft(.51-q.depth,0,.22);c.globalAlpha=fade
  if(S>.13){
   const {x,y,knee,ky,joint,fy}=q
   c.save();c.globalAlpha*=soft(S,.13,.5)
   path('M'+joint+' '+(fy+7)+' Q'+knee+' '+ky+' '+x+' '+y,null,ink,23)
   dot(x+2.6*S,y,14.8,11.8,ink);c.restore()
  }
  leg(q,false);c.restore()
 }
 if(over>0){c.save();c.globalAlpha=over;tail();dot(hip-16*S,hy-3+12*C*C,11.5,10,coat);c.restore()}
 // Head, scarf and muzzle use one local frame.
 let gaze=dir+look*.49+k*.018*sin(p-.7),sd=sin(gaze)*mirror,F=-cos(gaze),r=abs(sd)
 let hx=should+sd*11,headY=sy-33+S*5+bob*.14
 group(hx,headY,mirror*(lean*.1-.022*sin(dir))+.019*k*sin(p)+.007*breath)
 group(-sd*7,27,.075*sd)
 path('M-28 -11 Q-3 0 27 -8 L26 5 Q5 15 -26 6Z',scarf,ink,2.8)
 let knotX=-sd*25
 if(F<.46){
  group(knotX,1,sd*.22+k*.085*sin(p))
  path('M0 0 Q-15 -11 -19 -5 L-14 5 L-19 10 Q-8 12 0 4 Q9 12 15 6 L13 -3 Q7 -6 0 0Z',scarf,ink,2.6)
  dot(-1,2,5,5,'#1da09a');c.restore()
 }
 if(F>-.57){
  c.save();c.globalAlpha=soft(F,-.57,-.13)
  group(sd*8,1)
  path('M-17 4 Q1 9 18 2 L9 19 Q4 23 -17 4',scarf,ink,2.7)
  dot(8,12,3.5,3.5,'#f4c15a');c.restore();c.restore()
 }
 c.restore()
 let ff=soft(F,-.64,-.56),profile=soft(r,.35,.997)*soft(F,-.82,-.27)
 let farEar=43-19*profile,nearEar=-43+7*profile
 let outline='M-41 -5 Q-49 -24 '+nearEar+' -49 Q'+(nearEar+2)+' -54 -19 -36 Q-4 -41 16 -36 Q'+(farEar+7)+' -54 '+(farEar+9)+' -47 Q'+(farEar+10)+' -29 40 -11 Q'+(42+profile*6)+' -4 '+(42+profile*7)+' 5 C'+(44+profile*6)+' 27 7 32 -17 26 Q-48 22 -41 -5Z'
 c.save();c.clip(path(outline,coat,null))
 for(let i=-1;i<=1;i++){
  group(i*10-sd*7,-36,-sd*.21)
  path('M-4 -6 Q-4 11 0 '+(i?'10':'14')+' Q4 11 4 -6Z',stripe,null);c.restore()
 }
 c.globalAlpha=ff
 path('M'+(nearEar+4)+' -40 l13 10 -13 7Z M'+(farEar+3)+' -40 l-12 10 13 7Z','#ffad8e',null)
 let unfold=soft(F,.18,.65),nx=sd*(36+7*profile-14*unfold),ey= -5+(1-k)*.7*sin(t*2.2)
 let mouthX=sd*(32+6*profile-14*unfold)
 dot(mouthX,20,27+2*profile,17,milk,-sd*.12)
 let blink=1-soft(abs(((t+1.32)%4.65)-2.32),.016,.099)
 for(let side of [-1,1]){
  let far=side*sd>0
  let show=far?soft(F,.41,.61):1
  if(show<.001)continue
  let ex=sd*23+side*(17.7-15*profile*(1-unfold))
  if(far)ex=side*(17.7+14*r)
  let w=10.85*(far?.55+.45*show:1)
  c.save();c.globalAlpha*=show;group(ex,ey,-.03*side)
  if(blink>.8)path('M-8 0 Q-1 6 8 0',null,ink,3)
  else{
   c.scale(1,1-.83*blink)
   dot(0,0,w+1.6,14,ink);dot(0,0,w-1,11.55,'#fffcf5')
   let a=sd*2.15
   dot(a,.1,w*.75,10.8,'#633821');dot(a,-1,w*.64,9.7,'#2c1f1c')
   dot(a-2.4,-5,3,3,'#fff');dot(a+2.2,4.2,1.35,1.35,'#fff4df')
  }
  c.restore();c.restore()
 }
 group(nx,7)
 path('M-4 -1 Q0 -3 4 -1 Q5 2 0 4 Q-5 2 -4 -1','#bf6854',ink,1.9)
 path('M0 4 Q-3 11 -9 7',null,ink,2.05)
 if(profile<.83)path('M0 4 Q3 11 9 7',null,ink,2.05)
 c.restore()
 c.restore();path(outline,null)
 for(let d of [-1,1]){
  c.save();c.globalAlpha=ff*(d*sd>0?soft(F,.25,.72):1)
  group(sd*(19-7*unfold)+d*27,9);c.scale(d,1)
  dot(-5,3,5.7,2.8,'#f27853')
  path('M0 0 Q10 -3 22 -4 M1 5 Q13 6 21 10',null,ink,2.15)
  c.restore();c.restore()
 }
 c.restore();texture.needsUpdate=true
}
async function main(){
const r=new T.WebGLRenderer({canvas:$('view'),antialias:true,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false
function resize(){cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?74:53;cam.updateProjectionMatrix();r.setPixelRatio(min(devicePixelRatio,1.5,2048/innerWidth));r.setSize(innerWidth,innerHeight,false)}onresize=resize;resize()
const stream=async (url)=>{
  const resp=await fetch(url)
  if(!resp.ok)throw new Error('场景资源读取失败，请刷新重试')
  if(!window.DecompressionStream)throw new Error('请使用新版浏览器打开三维场景')
  return new Response(resp.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 }
 const archLoad=stream('./assets/palace-0036ca271b53.bin'),catLoad=stream('./assets/lions-e6287535fd19.bin')
 let maps=await Promise.all((["./assets/map0-9243dee4cc38.jpg", "./assets/map1-7fb1c17e5a9e.jpg", "./assets/map2-2e0fc5e01fc0.jpg", "./assets/map3-31c239c198b8.jpg", null, "./assets/map5-60967aea4b8d.jpg"]).map(async (s,i)=>{if(!s)return null;let t=await new T.TextureLoader().loadAsync(s);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(i===3||i===5)t.colorSpace=T.SRGBColorSpace;return t}))
let v=new DataView(await archLoad),groups=Array.from({length:7},()=>({N:0,I:0})),k=0,num=()=>{k+=4;return v.getInt32(k-4,true)/10000}
a=null
while(k<v.byteLength){let n=v.getUint8(k),g=groups[v.getUint8(k+1)];g.N+=n;g.I+=(n-2)*3;k+=5+n*20}
for(let g of groups){g.p=new Float32Array(g.N*3);g.uv=new Float32Array(g.N*2);g.c=new Uint8Array(g.N*3);g.i=new Uint32Array(g.I);g.N=g.I=0}
let lut=Array.from({length:256},(_,j)=>Math.round(new T.Color().setRGB(j/255,0,0,T.SRGBColorSpace).r*255))
k=0
while(k<v.byteLength){
let n=v.getUint8(k++),m=v.getUint8(k++),g=groups[m],{p,uv,c,i}=g,l=g.N,R=lut[v.getUint8(k++)],G=lut[v.getUint8(k++)],B=lut[v.getUint8(k++)]
for(let j=0;j<n;j++){let X=num(),Y=num(),Z=num(),s=g.N*3,r=g.N*2;p[s]=X;p[s+1]=Z;p[s+2]=-Y;uv[r]=num();uv[r+1]=num();c[s]=R;c[s+1]=G;c[s+2]=B;if(j>1){i[g.I++]=l;i[g.I++]=g.N-1;i[g.I++]=g.N}g.N++}
}
v=null
const clockU={value:0};groups.forEach(({p,uv,c,i},j)=>{
let geo=new T.BufferGeometry();for(let [key,arr,size] of [['position',p,3],['color',c,3],['uv',uv,2]])geo.setAttribute(key,new T.BufferAttribute(arr,size,key==='color'));geo.setIndex(new T.BufferAttribute(i,1));geo.computeVertexNormals()


let mat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,map:maps[j]||null,bumpMap:j<3?maps[j]:null,bumpScale:[.014,.048,.033,0,0][j],roughness:j===4?.39:.92})
mat.shadowSide=T.DoubleSide;mat.roughness=j===2?.6:j===4?.41:j===6?.24:j===5?.51:.88;
mat.customProgramCacheKey=()=>String(j);
mat.onBeforeCompile=s=>{
s.uniforms.patina={value:maps[2]};s.uniforms.tick=clockU;s.fragmentShader='uniform sampler2D patina;uniform float tick;\n'+s.fragmentShader;s.vertexShader='varying vec3 wp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position;')
s.fragmentShader='varying vec3 wp;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float x=abs(wp.x),z=-wp.z,h=wp.y;
float u=min(x,abs(x-14.5));
float interior=smoothstep(-.65,5.,z)*(1.-smoothstep(25.,30.7,z))*(1.-smoothstep(2.9,3.4,u))*(1.-smoothstep(6.,7.,h));
float ao=1.-interior*.81;
float wall=min(abs(z),abs(z-30.));
ao*=1.-.46*exp(-max(0.,h)*1.6-wall*1.7)*smoothstep(2.22,3.24,u);
ao*=1.-.41*exp(-abs(h-1.29)*3.)*exp(-wall*3.);
ao*=1.-.5*exp(-abs(h-.04)*2.)*exp(-abs(u-2.9)*3.)*interior;
float cornice=exp(-abs(h-12.)*1.54)+exp(-abs(h-1.4)*2.6);
ao*=1.-.28*cornice;
ao*=1.-.44*exp(-max(0.,h)*1.5)*exp(-abs(x-3.74)*2.2)*smoothstep(52.,54.,z)*(1.-smoothstep(80.,82.,z));
ao*=1.-.31*exp(-abs(h-19.8)*.54);
diffuseColor.rgb*=ao;
float gleam=exp(-u*u*.26)*smoothstep(1.,7.,z)*(1.-smoothstep(21.,29.,z))*exp(-abs(h)*4.);
float rough=texture2D(patina,wp.xz*.61).r;
float wet=texture2D(patina,wp.xz*.128).r;
float groove=min(abs(fract(z+.5)-.5),abs(fract(wp.x/1.56)-.5));
float joint=1.-smoothstep(.004,.008+fwidth(z)*.5,groove);
float track=(1.-smoothstep(2.3,2.38,x))*(1.-smoothstep(.025,.12,h));
float rock=clamp(.39*rough+.85*wet,.5,1.24);
diffuseColor.rgb*=mix(1.,(.36+.68*rock)*(1.-.16*joint),track);
diffuseColor.rgb+=vec3(.16,.18,.22)*gleam*smoothstep(.38,1.05,rock)*(.34+.69*rough)*(1.-.36*joint);
if(h>.2 && h<5. && z>.04 && z<4.05 && u>2.05 && u<3.04){
 float scratch=texture2D(patina,vec2(z*.27,h*.13)).r;
 diffuseColor.rgb*=.69+.34*scratch;
}
if(z>0. && z<30. && h>1.3 && h<6.6 && u<3.12){
 float l=length(vec2(min(abs(z-6.2),min(abs(z-16.8),abs(z-27.4))),h-3.47));
 float glow=exp(-2.36*l);
 diffuseColor.rgb+=vec3(.26,.117,.039)*glow;
 if(l<.328&&u<2.81&&u>1.9&&vColor.g>.48)diffuseColor.rgb+=vec3(1.2,.69,.28);
}
if(h>1.35 && h<12. && wall<.12){
 float drip=texture2D(patina,vec2(wp.x*.1,h*.023)).r;
 diffuseColor.rgb*=.88+.17*drip-.56*exp(-abs(h-1.34)*1.56)*smoothstep(.55,.95,drip);
}

float chipNoise=texture2D(patina,wp.xz*.812+wp.xy*.29).r;
float blot=texture2D(patina,wp.xz*.088+wp.zy*.057).r;
float speck=texture2D(patina,wp.xy*3.47+wp.zy*1.19).r;
if(h>1.32&&h<12.&&wall<.22){
 float band=texture2D(patina,vec2(wp.x*.063,h*.16)).r;
 float crack=texture2D(patina,vec2(wp.x*1.75,h*.083)).r;
 float wear=1.-smoothstep(1.28,1.6+2.3*max(0.,band-.66),h);
 float dust=wear*smoothstep(.73,.94,chipNoise*.45+speck*.33+band*.22);
 diffuseColor.rgb*=1.-.22*smoothstep(.82,.98,crack)*(.45+.55*exp(-abs(11.9-h)))-.23*wear;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.19,.106),dust*.79);
}
if(h<.03||z>54.&&z<80.&&abs(h-.02-1.65*sin(3.14159*(z-54.)/26.))<.018){
 vec2 p=wp.xz;
 vec2 key=floor(p/vec2(1.56,1.));
 float phase=fract(dot(key,vec2(.4281,.78137)));
 float mott=texture2D(patina,p*.27+phase*.53).r;
 float worn=smoothstep(.49,.85,mott*.65+chipNoise*.35);
 float low=texture2D(patina,p*.058).r;
 float center=1.-smoothstep(2.33,2.39,abs(wp.x));
 diffuseColor.rgb*=mix(vec3(.82,.852,.89),vec3(1.06,1.02,.961),smoothstep(.52,.95,low));
 diffuseColor.rgb*=.77+.22*worn+.16*blot;
 diffuseColor.rgb*=1.-.33*smoothstep(.83,.99,chipNoise)*smoothstep(.71,.89,low);
 diffuseColor.rgb*=1.-.19*exp(-abs(abs(wp.x)-2.34)*8.)*center;
 if(h<.03&&abs(wp.x)>2.66){
 vec2 row=p*vec2(1.18,2.36);
 row.x+=.5*mod(floor(row.y),2.);
 vec2 joint=abs(fract(row+.5)-.5);
 float gap=min(joint.x,joint.y*.5);
 float seam=1.-smoothstep(.003,.014+fwidth(z)*.76,gap);
 diffuseColor.rgb*=.98-.22*seam+.14*(fract(dot(floor(row),vec2(.329,.893)))-.5);
 }
}
if(z>0.&&z<4.04&&h<6.3&&u>2.11&&u<3.06&&vColor.r>vColor.g*3.){
 vec2 wood=vec2(z*1.22,h*.1);
 float grain=texture2D(patina,wood+vec2(.009*sin(h*3.),.0)).r;
 float ochre=texture2D(patina,vec2(z*.33,h*.4)).r;
 float wear=smoothstep(.79,.965,grain*.41+ochre*.49+speck*.10);
 float nearEdge=pow(abs(fract((z-.068)/.429)-.5)*2.,5.);
 diffuseColor.rgb*=vec3(.85,.79,.72)*(.65+.42*grain+.23*ochre);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.213,.086,.025),wear*(.18+.5*nearEdge+.3*exp(-h*3.)));
 float pitch=x>7.?.57125:.67375;
 vec2 stud=vec2(mod(z-.32+.2095,.419)-.2095,mod(h-.44+pitch*.5,pitch)-pitch*.5);
 diffuseColor.rgb*=1.-.54*exp(-16.*max(0.,length(stud)-.107));
}
if(h>12.&&h<21.&&z>-.7&&z<31.){
 diffuseColor.rgb*=1.-.28*exp(-.9*abs(h-19.37))-.31*exp(-abs(h-13.54)*1.86);
}


float film=texture2D(patina,wp.xy*.25+wp.zy*.22).r;
float grit=texture2D(patina,wp.xy*1.5+wp.zy*2.1).r;
if(h>1.34&&h<12.&&wall<.21){
 float rain=texture2D(patina,vec2(wp.x*.22,h*.021)).r;
 float fade=smoothstep(.74,.93,rain);
 float chalk=smoothstep(.8,.92,film*.6+grit*.4)*exp(-.79*(h-1.34));
 diffuseColor.rgb*=1.-.21*fade*exp(-.38*abs(h-11.8))-.24*smoothstep(.78,.98,film);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.27,.19),chalk*.73);
}
if(z>0. && z<4.1 && u>2.08 && u<3.03 && h<6.4){
 float edge=abs(fract((z-.068)/.429)-.5);
 float rub=smoothstep(.68,.96,grit)*smoothstep(.48,.89,film);
 diffuseColor.rgb*=.63+.49*film;
 if(vColor.r>vColor.g*3.){
  diffuseColor.rgb*=1.-.39*smoothstep(.43,.499,edge);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.21,.086),rub*(.17+.67*exp(-h)));
 }
}
if(h<1.35&&wall<.16){
 float split=abs(fract(wp.x*.66+floor(h*2.)*.45)-.5);
 diffuseColor.rgb*=.83+.2*grit-.24*smoothstep(.489,.5,split)-.27*exp(-h*5.);
}
float stone=min(abs(fract(wp.x/1.56)-.5),abs(fract(z+.5)-.5));
if(h<.04&&abs(wp.x)<2.34){
 float cracks=1.-smoothstep(.002,.012+.014*(1.-grit)+fwidth(z)*.29,stone);
 diffuseColor.rgb*=1.-.22*cracks;
 diffuseColor.rgb*=.83+.33*texture2D(patina,wp.xz*.21+vec2(floor(z)*.14)).r;
}
if(z>54.&&z<80.&&h>0.){
 float road=1.65*sin(3.14159*(z-54.)/26.)+.02;
 float span=min(x,min(abs(x-14.5),abs(x-29.)));
 float kerb=abs(span-(x<7.?3.91:3.11));
 float tread=abs(fract((z-54.)*32./26.+.5)-.5);
 float seam=min(abs(fract(wp.x/1.36)-.5),.93*abs(fract((z-54.)*16./26.+.5)-.5));
 diffuseColor.rgb*=1.-.53*exp(-kerb*2.8-max(0.,h-road)*4.);
 if(h-road<.014)diffuseColor.rgb*=.91+.12*rough-.23*(1.-smoothstep(.001,.008+.25*fwidth(z),seam));
 if(h-road>.01 && kerb<.29){
 float cut=abs(fract((z-54.)/1.625+.5)-.5);
 float dirt=1.-smoothstep(0.,.23,h-road);
 diffuseColor.rgb*=(.76+.27*film)*(1.-.36*dirt-.24*exp(-cut*22.)*exp(-abs(h-road-.45)*5.));
 }
}


if(h<-.75 && z>54. && z<80.){float f=texture2D(patina,vec2(wp.x*.23,z*.81+tick*.027)).r;
float spark=sin(wp.x*5.+z*23.+f*7.+tick*1.7)*.5+.5;
float shade=.24+.76*smoothstep(3.9,6.3,min(x,abs(x-14.5)+.6));
diffuseColor.rgb=(vec3(.04,.123,.142)+.09*f+pow(spark,10.)*.085)*shade;}

if(z>0. && z<30. && h<5.)diffuseColor.rgb*=vec3(1.12,.96,.86);
`+(j===0?'diffuseColor.rgb*=.95+.17*texture2D(map,vMapUv*.36).r;float g=texture2D(map,vMapUv).r;float stain=texture2D(map,vMapUv*vec2(1.7,.39)).r;diffuseColor.rgb*=.94+.1*g-.48*smoothstep(.8,.97,stain)*exp(-abs(h-1.5)*.92);':j===4?'diffuseColor.rgb*=.89+.11*smoothstep(16.,23.,h);':''))
s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>

// additional age and light variation for plaster, granite and fired clay
vec3 nw=inverseTransformDirection(normal,viewMatrix);
if(h>1.3 && h<11.99 && wall<.17 && vColor.g<.17){
 vec2 plane=vec2(wp.x,h);
 float streak=texture2D(patina,plane*vec2(.87,.052)).r;
 float cloud=texture2D(patina,plane*.172+vec2(.113,.679)).r;
 float daub=texture2D(patina,plane*3.21).r;
 float bloom=clamp(.84*exp(-.9*(h-1.3))+.31*exp(-abs(h-11.85)*1.6),.0,1.);
 float fleck=smoothstep(.728,.846,.41*cloud+.37*daub+.22*streak);
 float grout=exp(-max(.0,11.96-h)*1.34)*pow(abs(cos(wp.x*2.254)),19.);
 diffuseColor.rgb*=vec3(.95,.91,.87)*(.83+.26*cloud-.39*grout-.42*abs(streak-.75)*bloom);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.329,.185,.133),fleck*bloom*.59);
}
if(h<.029||z>54.&&z<80.&&h<1.68&&abs(nw.y)>.93){
 vec2 q=wp.xz;
 float veining=texture2D(patina,q*.39+texture2D(patina,q*.082).rr*.62).r;
 float white=texture2D(patina,q*vec2(.092,.23)).r;
 float granite=texture2D(patina,q*1.46).r;
 float grit2=texture2D(patina,q*4.3).r;
 float y0=(.82+.27*white)*(.51+.69*granite)*(.46+.74*veining);
 float depth=abs(veining-.57);
 float hairline=1.-smoothstep(.001,.013+fwidth(depth),depth);
 diffuseColor.rgb*=vec3(.995,1.007,1.022)*(y0-.21*hairline-.37*(1.-smoothstep(.43,.65,grit2)));
 roughnessFactor=clamp(.746+.73*(white-granite),.41,.95);
}
if(z>53.9&&z<80.1&&h>.07&&x<35.&&vColor.b>.32){
 float v=texture2D(patina,wp.xy*.69+wp.zy*.53).r;
 float m=texture2D(patina,wp.zy*.154+wp.xx*.051).r;
 float height=h-.02-1.65*sin(3.1415926*(z-54.)/26.);
 float dr=exp(-abs(height-.168)*14.)+.7*exp(-abs(height-.504)*23.)+.69*exp(-abs(height-.946)*39.)+.8*exp(-abs(height-1.146)*27.);
 diffuseColor.rgb*=vec3(.982,1.,1.05)*(.58+.64*v)*(.76+.34*m)*(1.-.31*dr);
 roughnessFactor=.48+.3*m;
}
if(h>1.33&&z>4.06&&z<29.98&&h<6.45&&u<3.22&&vColor.g<.32){
 float jointY=fract(z/.69+.5*mod(floor(h/.27),2.));
 float distJ=min(min(jointY,1.-jointY),.42*abs(fract(h/.27+.5)-.5));
 diffuseColor.rgb*=.95+.12*texture2D(patina,wp.zy*.32).r-.085*(1.-smoothstep(.001,.008+fwidth(z),distJ));
}


if(z>.13 && z<3.95 && h>.26 && h<6.13 && u>2.03 && u<2.73 && vColor.g>.135 && vColor.r>.31){
 float sp=x>7.?.57125:.67375;
 vec2 offset=vec2(mod(h-.44+sp*.5,sp)-sp*.5,mod(z-.32+.2095,.419)-.2095);
 if(length(offset)<.096){
 vec3 nMetal=normalize(vec3(-sign(wp.x-14.5*round(wp.x/14.5))*sqrt(max(.0001,.0097-dot(offset,offset))),offset.x,-offset.y));
 normal=normalize(mat3(viewMatrix)*nMetal);
 }
}
`)
s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
vec3 ww=normalize(cameraPosition-wp);
vec3 rr=reflect(-ww,inverseTransformDirection(normal,viewMatrix));
if(wp.y< -1.27)discard;
float port=smoothstep(-1.,7.,z)*(1.-smoothstep(24.,31.,z))*(1.-smoothstep(2.95,3.3,u));
if(h<.03 && z>-2. && z<33. && u<3.){
 float bounced=pow(abs(rr.z),7.)*smoothstep(.58,.96,rough*.6+wet*.4)*port;
 outgoingLight+=vec3(.119,.134,.15)*bounced*(1.-joint*.65);
}
if(h>0. && h<6.5 && z>0. && z<4.12 && u>2. && u<3.1){
 float spacing=x>7.?.57125:.67375;
 float dz=mod(z-.32+.2095,.419)-.2095;
 float dh=mod(h-.44+.5*spacing,spacing)-.5*spacing;
 if(length(vec2(dz,dh))<.097){
  vec3 nn=normalize(vec3(-sign(wp.x-14.5*round(wp.x/14.5))*sqrt(max(.0001,.010-dz*dz-dh*dh)),dh,-dz));
  rr=reflect(-ww,nn);
 }
 float skyLight=smoothstep(-.3,.52,rr.y)*.21+pow(max(0.,rr.z),6.)*.91;
 if(vColor.g>.155 && vColor.r>.33 && vColor.b<.155){
 outgoingLight*=.6;
 outgoingLight+=vec3(.94,.61,.266)*(skyLight*.75+pow(max(0.,dot(rr,normalize(vec3(.35,.47,.89)))),24.)*1.35);
 }else if(vColor.g<.054)outgoingLight+=vec3(.063,.035,.026)*skyLight;
}
if(h<.08&&z>-.8&&z<30.8&&u<3.1){
 float inner=smoothstep(0.,6.,z)*(1.-smoothstep(24.,30.,z));
 float mirror=pow(max(0.,-rr.z),18.)*(.07+.24*smoothstep(.52,.96,rough))*(1.-.82*joint);
 outgoingLight+=inner*vec3(.164,.192,.227)*mirror;
 outgoingLight+=vec3(.1,.042,.014)*inner*exp(-abs(u-2.2)*2.3)*exp(-min(abs(z-6.2),abs(z-16.8))*.7)*wet;
}

if(h>21.28&&h<22.31&&z>26.88&&z<30.50&&x<5.7&&vColor.r>.32&&vColor.g>.1){
 float xTile=wp.x/(.336-.0092*(30.5-z));
 float edge=abs(fract(xTile+.5)-.5);
 float pat=texture2D(patina,wp.xz*.87).r;
 float spec=pow(max(0.,dot(rr,normalize(vec3(-.33,.56,-.76)))),18.);
 float seam0=fract((30.5-z)/.445);
 float glaze=pow(max(0.,dot(rr,normalize(vec3(.49,.63,-.57)))),8.);
 outgoingLight+=vec3(.59,.237,.032)*(.325+.29*pat)+vec3(.93,.83,.62)*(.59*spec+.24*glaze);
 outgoingLight*=.81+.23*pat-.27*smoothstep(.918,.999,seam0)-.22*exp(-abs(edge-.316)*33.);
}
if(h>21.15&&h<21.6&&z>30.55&&z<30.68){
 outgoingLight=outgoingLight*1.36+diffuseColor.rgb*.28;
}
if(h>6.48&&vColor.r>vColor.g*1.54&&vColor.g>.096&&vColor.b<.085){
 vec2 uvG=wp.xz*vec2(.79,.39);
 float dust=texture2D(patina,uvG).r;
 float thin=texture2D(patina,uvG*3.).r;
 float val=smoothstep(.46,.93,dust*.72+thin*.28);
 float fre=pow(1.-max(0.,dot(nw,ww)),3.);
 float lightStrip=pow(max(0.,dot(rr,normalize(vec3(.49,.58,-.63)))),16.);
 outgoingLight*=vec3(1.012,.916,.89)*(.76+.29*val);
 outgoingLight+=vec3(.395,.332,.216)*lightStrip*(.25+.73*val)+vec3(.156,.186,.22)*fre*max(rr.y,0.);
}
if(h>12.&&h<25.&&vColor.b>.12&&vColor.r>.85)outgoingLight*=1.28;
outgoingLight*=mix(vec3(.84,.924,1.09),vec3(1.022,1.008,.976),smoothstep(.014,.36,dot(outgoingLight,vec3(.24,.64,.12))));
#include <opaque_fragment>
`)


}

let o=new T.Mesh(geo,mat);o.receiveShadow=o.castShadow=true;scene.add(o)})
let sun=new T.DirectionalLight(),env=new T.HemisphereLight(0xc6dcff,0xe2b596,1.62);scene.add(sun,env,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(innerWidth<760?2048:4096,innerWidth<760?2048:4096);Object.assign(sun.shadow.camera,{left:-105,right:105,top:105,bottom:-105,near:.1,far:365});sun.shadow.normalBias=.062;sun.shadow.bias=-.000047
let mode=-1
function light(){let [name,time,X,Y,Z,c,i]=D.light[mode=(mode+1)%3];sun.target.position.set(0,0,-34);sun.position.set(X*6,Y*6,Z*6-34);sun.color.set(c);sun.intensity=i;env.intensity=mode===2?1.06:1.24;scene.background=new T.Color(mode===2?0xf7b68d:0xe1ecf1);scene.fog=new T.FogExp2(mode===2?0xf7bd94:0xecdfd3,.00335);r.shadowMap.needsUpdate=true;$('hour').textContent=name+' '+time}
let sky=new T.Mesh(new T.SphereGeometry(303,42,24),new T.ShaderMaterial({side:T.BackSide,uniforms:{late:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d; uniform float late;
float hash(vec2 p){vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 q=floor(p);return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);}
void main(){vec3 v=normalize(d);float t=clamp(v.y,0.,1.);vec2 p=v.xz/(t+.07)*1.65;float a=0.;float w=.55;for(int i=0;i<6;i++){a+=noise(p)*w;w*=.52;p=p*2.1+1.7;}
vec3 col=mix(mix(vec3(.823,.895,.945),vec3(.85,.39,.16),late),mix(vec3(.118,.399,.715),vec3(.12,.17,.33),late),smoothstep(0.,.78,pow(t,.66)));
col=mix(col,vec3(1.,.96,.9),smoothstep(.48,.9,a)*.49);gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}))
let swifts=[]
for(let j=0;j<7;j++){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(new Float32Array(3*11),3))
 geo.setIndex([0,1,2,1,2,3,2,3,4,0,5,6,5,6,7,6,7,8,0,2,9,0,6,10,2,6,0])
 let b=new T.Mesh(geo,new T.MeshBasicMaterial({color:0x354048,side:T.DoubleSide}))
 b.frustumCulled=false;scene.add(b);swifts.push(b)
}
function flock(t){
 swifts.forEach((b,j)=>{
  let phase=t*.31+j*.097, theta=phase-.87, outer=j>3,rx=outer?31:33,rz=outer?22:16
  let X=rx*sin(theta)+j%3*2.1,Y=(outer?99:-25)+rz*cos(theta)+sin(t*.63+j)*2
  let h=(outer?19:17)+sin(phase*3)*2.31+sin(j*2)*1.9+sin(.86*t+j)*.7
  b.position.set(X,h,-Y)
  b.rotation.set(-.09,Math.atan2(rx*cos(theta),rz*sin(theta)),.34*sin(phase*1.3+.46*j),'YXZ')
  let p=b.geometry.attributes.position,f=sin(t*29+j*1.8)*(.48+.47*sin(t*2.84+j))
  p.setXYZ(0,0,0,.172)
  for(let s of [-1,1]){
   let a=s===1?1:5
   p.setXYZ(a,s*.18,.045+f*.085,.09);p.setXYZ(a+1,s*.034,0,-.105)
   p.setXYZ(a+2,s*.42,.068+f*.21,-.116);p.setXYZ(a+3,s*.158,.04+f*.08,-.027)
   p.setXYZ(s===1?9:10,s*.08,0,-.204)
  }
  p.needsUpdate=true
 })
}

scene.add(sky);light();$('hour').onclick=light;character();hero.scale.multiplyScalar(.80);shadow.scale.multiplyScalar(.81)
function floorAt(y){return .025+1.65*sin(PI*cl((y-54)/26,0,1))}

const rt=new T.WebGLRenderTarget(640,360,{minFilter:T.LinearFilter,magFilter:T.LinearFilter}),reflection=cam.clone(),project=new T.Matrix4()
const river=new T.Mesh(new T.PlaneGeometry(240,43),new T.ShaderMaterial({uniforms:{waterMap:{value:rt.texture},mat:{value:project},tick:clockU,bump:{value:maps[2]}},
vertexShader:`varying vec3 w;varying vec4 m;uniform mat4 mat;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;m=mat*p;gl_Position=projectionMatrix*viewMatrix*p;}`,
fragmentShader:`varying vec3 w;varying vec4 m;uniform float tick;uniform sampler2D waterMap,bump;
void main(){
 vec2 q=w.xz;
 float a=texture2D(bump,q*vec2(.05,.18)+tick*vec2(.009,.02)).r;
 float b=texture2D(bump,q*vec2(.16,.5)-tick*vec2(.02,.025)).r;
 vec2 uv=m.xy/m.w*.5+.5;
 float wave=sin(q.y*22.+q.x*.41+tick*1.51+a*6.)*.004;
 vec2 d=vec2((b-.74)*.031,(a-.74)*.125+wave);
 vec3 refl=texture2D(waterMap,clamp(uv+d,.001,.999)).rgb;
 float f=pow(1.-abs(normalize(cameraPosition-w).y),3.);
 float x=abs(w.x);float shore=min(abs(x-29.),min(x-.7,abs(x-14.5)));
 vec3 col=mix(vec3(.026,.094,.089)*(.58+.48*b),refl,.26+.56*f)*(.37+.63*smoothstep(3.,6.,shore));
 gl_FragColor=vec4(col+.08*smoothstep(.95,1.,a*b),1.);
 #include <colorspace_fragment>
}`}))
river.rotation.x=-Math.PI/2;river.position.set(0,-1.26,-74);scene.add(river)
let lastMirror=0
function reflect(ms){
 if(y<29||y>104||(!window.manual&&ms-lastMirror<53))return
 lastMirror=ms;reflection.copy(cam);reflection.position.y=-2.52-cam.position.y
 const d=cam.getWorldDirection(new V());d.y*=-1;reflection.up.set(0,-1,0);reflection.lookAt(reflection.position.clone().add(d));reflection.updateMatrixWorld()
 project.multiplyMatrices(reflection.projectionMatrix,reflection.matrixWorldInverse)
 let visible=hero.visible;river.visible=hero.visible=cast.visible=shadow.visible=false
 sky.position.copy(reflection.position);r.setRenderTarget(rt);r.render(scene,reflection);r.setRenderTarget(null)
 sky.position.copy(cam.position);river.visible=true;hero.visible=cast.visible=shadow.visible=visible
}

function steer(goal,dt){
 let delta=angle(goal-head),turn=cl(delta*(1-Math.exp(-dt*15)),-dt*8.65,dt*8.65)
 head+=turn
 lean+=(cl(turn/(dt+.0001)*.045,-.38,.38)-lean)*(1-Math.exp(-dt*10))
 look+=(cl(delta*.36,-.47,.47)-look)*(1-Math.exp(-dt*19))
 follow+=(cl(-delta*.53,-.75,.75)-follow)*(1-Math.exp(-dt*6))
}

let [x,y,yaw]=D.spawn,head=0,pitch=.154,dest=null,keys={},drag=null,joy=[0,0],near,until=0
const valid=(x,y)=>{if(Math.abs(x)>33 && y>52 && y<80.7+7.5*(1-Math.cos(Math.PI*(Math.abs(x)-33)/52)))return false;let inside=([a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d;return D.walkable.some(inside)&&!D.blocks.some(inside)}
$('turn').onclick=()=>{target=-1;orbit=PI;dest=null};$('reset').onclick=()=>{target=-1;[x,y,yaw]=D.spawn;pitch=.154;head=0;orbit=0;drive=gait=lean=look=follow=0;dest=null;until=0;near=null}
onkeydown=e=>{keys[e.code]=1;if(e.code==='KeyE')$('hint').click()};onkeyup=e=>keys[e.code]=0;onblur=()=>{keys={};joy=[0,0];drag=null}
let via=[]
function pathTo(u,v){
 const nodes=[[x,y],...D.roads.flat(),[u,v]];let costs=nodes.map(()=>Infinity),prev=[],seen=new Set();costs[0]=0
 for(let it=0;it<nodes.length;it++){
 let id=-1
 costs.forEach((c,j)=>{if(!seen.has(j)&&c<(costs[id]??Infinity))id=j})
 if(id<0)break;seen.add(id)
 let [a,b]=nodes[id]
 nodes.forEach(([c,d],j)=>{let l=hypot(c-a,d-b);if(seen.has(j)||costs[j]<=costs[id]+l)return
 for(let f=0;f<1;f+=.05/l)if(!valid(a+(c-a)*f,b+(d-b)*f))return
 costs[j]=costs[id]+l;prev[j]=id})
 }
 via=[]
 if(!isFinite(costs.at(-1)))return
 for(let i=nodes.length-1;i;i=prev[i])via.unshift(nodes[i])
 dest=via.shift()
}
let view=$('view');view.onpointerdown=e=>{if(high)return;target=-1;view.setPointerCapture(e.pointerId);orbit=0;drag=[e.clientX,e.clientY,yaw,pitch];dest=null}
view.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.005;pitch=cl(drag[3]+(e.clientY-drag[1])*.003,-.56,.28)}
view.onpointerup=e=>{if(high){if(e.pointerType==="touch"&&e.timeStamp<(window.ignoreRoofTap||0))return;if(nearTiles||e.clientY>innerHeight*.54)roofInfo();return}if(drag&&hypot(drag[0]-e.clientX,drag[1]-e.clientY)<6){if(clickWorld(e.clientX,e.clientY)){drag=null;return}let ray=new T.Raycaster();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);let p=ray.ray.intersectPlane(new T.Plane(new V(0,1,0),0),new V());if(p&&valid(p.x,-p.z))pathTo(p.x,-p.z)}drag=null}
let pad=$('pad');pad.onpointerdown=e=>{target=-1;pad.setPointerCapture(e.pointerId);pad.onpointermove(e)};pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let q=pad.getBoundingClientRect(),a=e.clientX-q.left-56,b=e.clientY-q.top-56,l=max(36,hypot(a,b));joy=[a/l,-b/l];pad.firstChild.style.transform='translate('+36*a/l+'px,'+36*b/l+'px)'}
pad.onlostpointercapture=()=>{joy=[0,0];pad.firstChild.style.transform=''}
const cats=[
 {name:'芝麻',kind:'黑白奶牛猫',zone:'午门外',tag:'偷听脚步的小耳朵',bg:'#b7d1c0',fur:'#39393c',eye:'#dbc35c',ribbon:'#b44530',story:'芝麻把白爪子藏在胸前。栗子刚走近，它就从落叶里探出半张脸。',clue:'喜欢踩着沙沙响的落叶，睡觉时会露出一只白爪。'},
 {name:'云团',kind:'长毛白猫',zone:'午门洞',tag:'最轻的一声喵',bg:'#abc8d3',fur:'#fff8e7',eye:'#5cacc0',ribbon:'#19665c',story:'门洞里响起三声喵。原来云团只叫了一声，剩下两声都是回音。',clue:'怕晒太阳，常靠着门洞里最后一盏灯打盹。'},
 {name:'柿子',kind:'三花猫',zone:'内金水桥',tag:'看鱼不眨眼',bg:'#efc483',fur:'#fff3de',eye:'#839747',ribbon:'#a84622',story:'柿子盯着水面，连尾巴尖都不动。看见栗子的倒影，它才回过头来。',clue:'爱听流水声。去中间那座桥，看看朝西的石栏。'},
 {name:'墨豆',kind:'金眼黑猫',zone:'太和门前',tag:'绣球的小守卫',bg:'#e6c18b',fur:'#383847',eye:'#f7bc49',ribbon:'#d04d34',story:'铜狮把爪子稳稳放在绣球上。墨豆也把小爪搭在栗子的脚背上，一动不动地学给它看。',clue:'两位守门的大家伙，一位带着孩子，一位带着玩具。它喜欢有玩具的那一位。',tips:['先点踩绣球的铜狮，看看石座上留下的黑毛。','面向太和门，到右边的东侧铜狮前，往右走到铜狮座和铜鼎之间。走近石座右侧，轻唤它。']},
 {name:'银杏',kind:'银虎斑',zone:'午门洞',tag:'踩着回声的小影子',bg:'#bbd3cd',fur:'#c1bfbc',eye:'#87bc9e',ribbon:'#326f68',story:'栗子走一步，身后就多一声嗒。等它停下来，银杏才从西边门洞的灯影里，伸出一只带着银纹的小脚。',clue:'它在数脚步声。穿过西边的门洞，别把自己的回声当成它。',tips:['从手记里的西侧门洞往北走。哪一盏灯离出口最近？','在西门洞最后一盏灯下停住约两秒，靠右边的墙找一找。']},
 {name:'桂圆',kind:'奶油重点色猫',zone:'内金水桥',tag:'收集晚霞的蓝眼睛',bg:'#e5b3a0',fur:'#f9e3c5',eye:'#85bbd9',ribbon:'#815392',story:'最后一抹金色爬上石栏，桂圆才结束午睡。它把深棕色的尾巴垂在桥边，像一支刚刚蘸过墨的笔。',clue:'它喜欢太阳快落下时的金水河，也喜欢挨着御桥的那座桥。',tips:['走御桥西边紧挨着的那座桥，在北岸附近留意西侧栏杆。','点右下角的时间切到「暮色 17:00」。沿桥走向太和门，在桥的尽头靠左找它。']}
]
const number=i=>'0'+(i+1)
function portrait(i,locked=false,plain=false){
 let q=cats[i],dark='#332924',fur=locked?'#938b76':q.fur,paw=i===0||i===3||i===4?'#fffbeb':fur,ink=locked?'#938b76':dark
 const catHead='M45 76 Q41 51 46 26 Q49 17 76 39 Q102 30 127 40 Q153 16 156 28 Q161 46 155 75 C175 132 30 132 45 76Z'
 const tail=['M133 158 C176 174 167 134 177 129','M125 160 C177 169 174 139 149 145 Q129 151 158 161','M130 159 Q172 169 169 134 Q167 111 181 104','M136 153 Q180 175 170 118 Q167 100 178 96','M134 155 Q155 169 171 149 Q185 136 163 131','M137 163 Q176 172 174 144 Q177 117 161 125'][i]
 const face=i===1?'<path d="M62 78q10 -14 20 0M118 78q10 -14 20 0" stroke-width="4" fill="none"/>':[-1,1].map(s=>'<g transform="translate('+(100+s*27)+' 74)"><ellipse rx="12" ry="14" fill="'+q.eye+'"/><ellipse cy="-1" rx="6" ry="10" fill="'+dark+'"/><circle cx="-3" cy="-6" r="3.4" fill="white" stroke="none"/></g>').join('')
 return `<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${locked?'待发现的小猫':q.name}">
 ${plain?'':`<circle cx="100" cy="100" r="93" fill="${locked?'#d8ceb4':q.bg}"/><circle cx="100" cy="100" r="87" fill="none" stroke="#fff4d4" stroke-width="1.4" stroke-dasharray="3 3"/><g fill="#fffbdf" opacity=".86"><path d="M25 96l4 10 9 3-9 3-4 10-3-10-9-3 9-3zM168 49l3 9 8 3-8 3-3 9-3-9-8-3 8-3z"/><circle cx="141" cy="20" r="3"/><circle cx="40" cy="134" r="3"/></g>`}
 <ellipse cx="102" cy="169" rx="60" ry="7" fill="#523411" opacity=".18"/>
 <g stroke="${ink}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" fill="${fur}">
 <path d="${tail}" stroke-width="22" fill="none"/><path d="${tail}" stroke="${!locked&&i===2?'#d97932':!locked&&i===5?'#684738':fur}" stroke-width="15" fill="none"/>
 <path d="M73 97 Q45 110 51 152 Q44 169 65 169 L138 169 Q158 166 149 151 Q152 114 125 99Z"/>
 ${locked?'':`<path d="M75 104 Q61 141 89 155 L114 156 Q132 131 124 107Z" fill="#fffdf1" stroke="none"/>
 ${i===3?'<path d="M72 114 Q77 153 105 168 L127 108Z" fill="#fff5dc" stroke="none"/>':i===2?'<path d="M133 115q16 10 14 37l-22 7z" fill="#454248" stroke="none"/>':''}
 <path d="M72 139q7 5 6 17q-12 14 6 15q17 1 15-15M124 138q-6 9-4 18q14 15-6 15q-16 1-14-15" fill="${paw}"/>
 <path d="M66 107 Q97 120 134 107 L130 119 Q98 132 71 117Z" fill="${q.ribbon}"/><circle cx="99" cy="125" r="8" fill="#f6c453"/><path d="M96 126h6m-3 1v5" stroke-width="2"/>`}
 <g transform="rotate(${[5,-6,0,8,-7,4][i]} 100 90)"><path d="${catHead}"/>
 ${locked?'':`
 ${i===0?'<path d="M98 55Q102 82 125 91Q143 104 106 114 Q73 114 71 102 Q71 95 87 87Z" fill="#fff9e8" stroke="none"/>':i>=3?'':i===2?'<path d="M46 69 L48 27 L76 42 Q100 30 100 48 Q78 99 46 78Z" fill="#e48034" stroke="none"/><path d="M128 42L154 28L154 76Q138 94 116 58Z" fill="#423e3e" stroke="none"/>':'<path d="M47 82l-10 6 10 4-4 8 19 7M153 82l10 6-10 4 4 8-19 7"/>'}
 ${i===3?'<path d="M53 103 Q93 115 105 100 Q117 95 124 103 L132 111 Q106 122 81 113Z" fill="#fff3d5" stroke="none"/><path d="M72 43 Q83 36 97 42L90 48Z" fill="#575467" stroke="none"/>':''}
 ${i===4?'<g fill="#706766" stroke="none"><path d="M84 39q6 25 10 12l-1-14 9-2 1 20q3 5 7-15l11 1q-17 28-27 18Q85 59 75 40Z"/><path d="M46 65q35 6 3 11M46 79q36 4 1 7M154 65q-35 6-3 11M154 79q-36 4-1 7"/></g>':''}
 ${i===5?'<path fill="#745044" d="M45 60 L46 26Q47 17 75 39Q55 50 45 60M128 40Q153 16 156 28L157 60Q150 48 128 40"/><path fill="#896351" stroke="none" d="M57 82Q51 60 78 56 Q100 53 122 56 Q145 57 144 81 Q127 99 113 108 Q102 117 87 108 Q73 98 57 82Z"/>':''}
 <path d="M53 53L53 34 69 47M147 53V34L131 47" fill="#f4a595" stroke="none"/>
 ${face}<path d="M95 88q5-3 10 0l-5 5z" fill="#d47d6d" stroke-width="1.9"/><path d="M100 92q-5 11-13 4M100 92q6 11 13 4M59 89l-22-3M59 94l-23 4M141 89l22-3M141 94l23 4" fill="none" stroke-width="2.1"/>
 <path d="${catHead}" fill="none"/>`}</g></g>
 ${locked?'<text x="100" y="113" fill="#fff3d8" text-anchor="middle" font-family="Georgia" font-size="54">?</text>':''}
 </svg>`
}
const book=$('book'),storeKey='palace.wumen.cats.v1'
let memory=true,records={seen:[],cats:{}}
try{let a=JSON.parse(localStorage.getItem(storeKey));if(a&&Array.isArray(a.seen)&&a.cats)records=a}catch{memory=false}
const found=new Set(cats.map((_,i)=>i).filter(i=>records.cats[i])),seen=new Set(records.seen)
function save(){records.seen=[...seen];try{localStorage.setItem(storeKey,JSON.stringify(records));memory=true}catch{memory=false}}
function pause(){dest=null;via=[];keys={};drive=0;drag=null;joy=[0,0];orbit=0;pad.firstChild.style.transform='';target=-1}
function panel(html,narrow=false){
 pause()
 book.className=narrow?'narrow':''
 book.innerHTML='<article><button class="close" data-act="exit" aria-label="关闭">×</button>'+html+'</article>'
 if(!book.open)book.showModal()
 book.querySelector('article').scrollTop=0
 book.querySelector('.close').focus({preventScroll:true})
}
function btn(a,label,main=false){return '<button data-act="'+a+'" class="'+(main?'main':'')+'">'+label+'</button>'}
function actions(...a){return '<div class="actions">'+a.join('')+'</div>'}
function headerText(text,title,amount){return '<div class="head"><div><span class="tiny">'+text+'</span><h1>'+title+'</h1></div><strong>'+amount+'</strong></div>'}
const nick=['落叶里','暖灯下','水面上','铜狮旁','回声里','暮色中']
const profiles=[
 ['跳进落叶里吓人','两只雪白的前爪','沙沙的落叶声'],
 ['在墙角睡个回笼觉','粉色小耳朵','刚晒过太阳的石板'],
 ['数河里的鱼','额头上一橘一黑','一圈一圈的水纹'],
 ['模仿铜狮的坐姿','月牙形白围脖','滚动的小绣球'],
 ['跟着影子走','额头三道银纹','安静的穿堂风'],
 ['看最后一缕晚霞','蓝眼睛和可可色鼻尖','暮色里的桥栏']
]
const marks=['初遇','听声','寻影','察物','静候','候时']
const completePart=n=>[0,1,2].every(i=>found.has(i+n))
function album(){
 let deck=cats.map((q,i)=>{
  let ok=found.has(i)
  return '<button class="kit '+(ok?'collected':'pending')+'" data-act="card:'+i+'" style="--sheet:'+(ok?q.bg:'#e4ddcf')+'">'+
   '<div class="paint">'+portrait(i,!ok)+'<span class="plateId">'+number(i)+'</span>'+(ok?'<span class="seal">遇</span>':'')+'</div>'+
   '<div class="kitBody"><small>'+q.zone+'</small><h2>'+(ok?q.name:nick[i])+'</h2><span>'+(ok?q.kind:marks[i]+'  ·  查看线索')+'</span></div></button>'
 }).join('')
 let count=found.size
 let seal=(ok,t)=>'<span class="imprint '+(ok?'stamped':'')+'">'+t+'</span>'
 panel('<div class="foldHead"><div><span class="tiny">故宫寻猫录　 /　卷一</span><h1>猫猫图鉴</h1></div><div class="seals">'+seal(completePart(0),'午门<br>留印')+seal(completePart(3),'寻踪<br>留印')+'</div></div>'+
 '<div class="ribbon"><span>已相遇 <b>'+count+'</b> / '+cats.length+'</span><div>'+cats.map((q,i)=>'<i class="'+(found.has(i)?'known':'')+'"></i>').join('')+'</div><small>'+(count===cats.length?'六猫齐聚　·　双印集齐':completePart(0)?'再找三只藏在暗处的小猫'.replace('三',['零','一','两','三'][6-count]):'点剪影，听一条线索')+'</small></div>'+
 '<div class="catDeck">'+deck+'</div><div class="albumFoot"><small>'+(memory?'进度保存在当前浏览器':'当前浏览器未开启存储，本次进度将无法保留')+'</small>'+btn('exit','继续探索',true)+'</div>')
 book.classList.add('albumView')
 const nav=document.createElement('a');nav.href='/';nav.style.cssText='color:#7e4e28;font:12px var(--font);white-space:nowrap';nav.textContent='回首页分享'
 let bar=book.querySelector('.albumFoot')
 bar.insertBefore(nav,bar.lastElementChild)
 if(innerWidth<510)bar.querySelector('small').textContent=memory?'进度存于本机':'进度仅本次有效'

}
function card(i,newly=false){
 let q=cats[i],ok=found.has(i),p=lair(i),pr=profiles[i],note=records.cats[i]
 let media='<div class="portraitPanel" style="--sheet:'+(ok?q.bg:'#dad3c2')+'"><span class="plateId">故宫寻猫录　/　'+number(i)+'</span>'+portrait(i,!ok)+'<b>'+q.zone+'　·　'+marks[i]+'</b></div>'
 let title=ok?q.name:nick[i]
 let award=ok&&newly?(found.size===cats.length?'六猫齐聚 · 两枚印章都集齐了':i<3&&completePart(0)?'获得「午门留印」':i>=3&&completePart(3)?'获得「寻踪留印」':'新相遇 · 已收录图鉴'):''
 let detail=ok?'<span class="tiny">'+(award||q.tag)+'</span><h1>'+title+'<small>'+q.kind+'</small></h1><p>'+q.story+'</p><dl>'+
 [['认一认',pr[1]],['最爱',pr[2]],['小习惯',pr[0]],['相遇处',p.name]].map(([key,val])=>'<div><dt>'+key+'</dt><dd>'+val+'</dd></div>').join('')+'</dl>'+
 '<div class="metDate">初遇　'+note.date+'　·　'+note.light+'</div>'+learn(i<3?p.id:p.fact):
 '<span class="tiny">尚未相遇　·　'+(i>=3?'进阶寻踪':'寻猫线索')+'</span><h1>'+title+'</h1><p>'+q.clue+'</p>'+
 (q.tips||[]).map((hint,j)=>'<details class="fieldNote"><summary>'+(j?'还没找到？看具体走法':'再听一条线索')+'</summary><p>'+hint+'</p></details>').join('')+
 '<div class="metDate">'+(i>=3?'到附近后，留心屏幕上方的动静。':'到达后，点标记或按 E 调查。')+'</div>'
 panel('<div class="catSpread">'+media+'<div class="catStory">'+detail+
 actions(btn('album','猫猫图鉴'),ok?btn('exit','继续探索',true):btn('search:'+i,'去附近找',true))+'</div></div>')
 book.classList.add('encounter')
}
const areas=[
 ['午门',270,552,'从午门穿过门洞，沿内金水桥走到太和门前。'],
 ['太和门',270,469,'隔着内金水河，朝南与午门相望。'],
 ['太和殿',270,397,'前朝三大殿的第一座。'],
 ['中和殿',270,347,'一座位于太和殿与保和殿之间的方殿。'],
 ['保和殿',270,297,'三大殿中最北的一座。'],
 ['乾清门',270,245,'穿过这里，就到了内廷。'],
 ['乾清宫',270,197,'后三宫中最靠南的一座。'],
 ['交泰殿',270,151,'位于乾清宫与坤宁宫之间。'],
 ['坤宁宫',270,108,'向北便是御花园。'],
 ['御花园',270,65,'宫城北端的花园。'],
 ['神武门',270,21,'紫禁城北门。'],
 ['西六宫',153,124,'后三宫西侧的六座院落。'],
 ['养心殿',153,200,'西六宫以南的宫殿。'],
 ['慈宁宫',88,261,'内廷西路的宫殿。'],
 ['寿康宫',81,193,'慈宁宫以西的院落。'],
 ['武英殿',131,452,'外朝西路，沿河而建。'],
 ['西华门',47,377,'紫禁城的西门。'],
 ['东六宫',379,115,'后三宫东侧的六座院落。'],
 ['苍震门',460,174,'从东筒子长街通往东六宫。'],
 ['宁寿宫',469,111,'位于紫禁城外东路。'],
 ['九龙壁',460,233,'宁寿宫区南端的琉璃照壁。'],
 ['奉先殿',389,291,'内廷东侧的殿宇。'],
 ['文华殿',407,451,'与武英殿分列外朝东西两侧。'],
 ['东华门',493,377,'紫禁城的东门。'],
 ['角楼',467,555,'沿宫墙转角而建，图中标出东南角。'],
 ['延禧宫',378,174,'东六宫中的一座院落。']
]
function chart(){
 let a='<svg id="atlas" viewBox="0 0 540 606" xmlns="http://www.w3.org/2000/svg" aria-label="紫禁城分区示意图，上北下南">'
 const rect=(x,y,w,h,c,s,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="'+s+'" rx="'+r+'"/>'
 const path=(d,c,w=1,f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'"/>'
 a+=rect(0,0,540,606,'#ebe2cb','none',10)+rect(16,17,508,571,'#b1c3b9','#829e96',15)+rect(31,31,478,543,'#f6ebce','#766048',4)+rect(37,37,466,531,'none','#a58766',3)
 function palace(X,Y,w,h){
 let d=''
 for(let j=0;j<2;j++){
 let y=Y+j*h*.33, v=w*(j?1:.84)
 d+=rect(X-v*.38,y+3,v*.76,h*.47,'#c2ab87','#aa906d')
 d+=path('M'+(X-v*.52)+' '+(y+1)+'l'+v*.16+' -'+h*.37+'h'+v*.72+'l'+v*.16+' '+h*.37+'Z','#a4977d',1,'#cfbc9a')
 for(let i=-2;i<=2;i++)d+=path('M'+(X+i*v*.13)+' '+(y-h*.32)+'l'+i*1.1+' '+h*.31,'#b19d79',.7)
 }
 return d
 }
 for(let x of [46,421])for(let i=0;i<7;i++)a+=rect(x,44+73*i,73,66,'#f3e7ca','#ccb999')+palace(x+36,61+73*i,54,17)+palace(x+36,89+73*i,37,11)
 for(let x of [126,345])for(let i=0;i<7;i++)a+=rect(x,44+68*i,68,62,'#efe0c0','#c9af86')+palace(x+34,57+68*i,48,19)+palace(x+34,88+68*i,51,11)
 for(let x of [203,324])a+=rect(x,45,13,427,'#d4c3a3','#b09a76')
 for(let i=0;i<12;i++)a+=palace(209,53+i*35,16,20)+palace(331,53+i*35,16,20)
 a+=rect(221,48,98,210,'#ede0bf','#b8a37c')+rect(222,272,96,143,'#efe6d0','#b6a079')+rect(260,42,20,512,'#fcf1d7','none')
 for(let [n,x,y] of areas.slice(1,11))a+=palace(x,y-8,n==='太和殿'?130:102,23)
 for(let x of [38,502])for(let y of [39,565])a+=palace(x,y-6,35,17)
 a+=path('M35 297 Q96 324 94 452 Q97 505 178 497 T338 499 T504 453','#c7b58c',16)
 a+=path('M35 297 Q96 324 94 452 Q97 505 178 497 T338 499 T504 453','#9bb9b4',12)
 for(let x of [230,250,270,290,310])a+=rect(x-4,x<270?481:483,8,27,'#fff7dd','#ae9777')
 a+=path('M198 561v-31h144v31','#ad5837',10)+path('M198 561v-31h144v31','#e6a547',3)
 a+='<text x="64" y="100" fill="#76694e" font-size="16" text-anchor="middle">北</text>'+path('M64 51L55 81L64 74L73 81Z','#83633d',1,'#83633d')
 for(let [i,[n,x,y]] of areas.entries()){
 let w=i?Math.max(62,n.length*15+27):83
 a+=`<g role="button" data-act="region:${i}" aria-label="${n}，${i?'未点亮':'已点亮'}" tabindex="0" transform="translate(${x} ${y})">`+rect(-w/2,-14,w,28,i?'#efe7d3':'#a63524',i?'#b5a382':'#edb653',6)
 if(i)a+=path('M'+(-w/2+8)+' -1v-3a3.3 3.3 0 0 1 6.6 0v3','#8c816b',1.6)+rect(-w/2+6,-1,10.5,8,'#998b6e','none',1)
 a+=`<text x="${i?7:0}" y="5.4" fill="${i?'#625b4b':'#fff7db'}" font-family="Microsoft YaHei" font-weight="${i?400:700}" text-anchor="middle" font-size="${i?15:18}">${i?n:'✦ 午门'}</text></g>`
 }
 return a+'</svg>'
}
function atlas(){
 panel(headerText('紫禁城　·　探索地图','故宫全图','已点亮 1 / '+areas.length)+'<div class="layout">'+chart()+'<div class="aside"><section id="region"></section><hr><h3>午门区 · 选择落脚点</h3><p>四处落脚点可以直接抵达。</p><div class="zones">'+[...cats.slice(0,3),{zone:"太和门前"}].map((q,i)=>'<button data-act="zone:'+i+'">'+q.zone+'<small>'+(['午门外','午门洞','内金水桥','太和门前'].map((n,j)=>{let a=cats.map((_,k)=>k).filter(k=>[0,1,2,3,1,2][k]===j);return '寻猫 '+a.filter(k=>found.has(k)).length+' / '+a.length})[i])+'</small></button>').join('')+'</div><div class="mini">上北下南 · 游戏分区示意图<br>金红色已点亮，灰色尚未开放。</div></div></div>')
 region(0)
}
function region(i){
 const [n,u,v,desc]=areas[i]
 book.querySelectorAll('#atlas [role=button]').forEach((g,j)=>g.classList.toggle('chosen',i===j))
 $('region').innerHTML='<span class="tiny">'+(i?'未点亮　·　敬请期待':'已点亮　·　当前区域')+'</span><h2>'+n+'</h2><p>'+desc+'</p>'+(i?btn('region:0','查看午门区',true):btn('exit','继续探索　·　已找到 '+found.size+' / '+cats.length,true))
 if(i&&innerWidth<=720)$('region').scrollIntoView({behavior:'smooth',block:'nearest'})
}
const catsculpt=[new T.Group(),new T.Group(),new T.Group()]
{
 let data=await catLoad
 let p=0,reader=new DataView(data),num=()=>{p+=4;return reader.getUint32(p-4,true)}
 const finishes=[0x465951,0x988359,0x1f211d,0xc2bbac,0x6e695f,0xafa897,0x348570].map((color,i)=>{
 let alloy=[0,1,6].includes(i)
 let mat=new T.MeshStandardMaterial({color,vertexColors:true,roughness:alloy?.42:.78,metalness:alloy?.38:.015,side:T.DoubleSide})
 mat.customProgramCacheKey=()=>'lion'+i
 mat.onBeforeCompile=s=>{
  s.uniforms.oxideMap={value:maps[2]}
  s.vertexShader='varying vec3 localStone;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalStone=position;')
  s.fragmentShader='varying vec3 localStone;uniform sampler2D oxideMap;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec2 lens=localStone.xz+localStone.yy*vec2(.44,.752);float grain1=texture2D(oxideMap,lens*.387).r;float grain2=texture2D(oxideMap,lens*2.56).r;float grain3=texture2D(oxideMap,lens*.893).r;diffuseColor.rgb*=.37+.41*grain1+.4*grain2;'+(alloy?'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.063,.247,.179),smoothstep(.743,.897,.46*grain1+.37*grain2+.17*grain3)*.74);':'diffuseColor.rgb*=.42+.83*grain3;'))
 }
 return mat})
 while(p<data.byteLength){
 let j=num(),m=num(),nv=num(),nf=num(),g=new T.BufferGeometry(),xyz=Float32Array.from(new Int16Array(data.slice(p,p+nv*2)),v=>v/6500);p+=nv*2
 for(let k=0;k<nv;k+=3){let b=xyz[k+1];xyz[k+1]=xyz[k+2];xyz[k+2]=-b}
 g.setAttribute('position',new T.BufferAttribute(xyz,3));g.setIndex(new T.BufferAttribute(new Uint32Array(data.slice(p,p+nf*4)),1));p+=nf*4;g.computeVertexNormals()
 let occ=new Uint8Array(data,p,nv/3),shade=new Uint8Array(nv);p+=Math.ceil(occ.length/4)*4
 for(let i=0;i<occ.length;i++)shade.fill(occ[i],3*i,3*i+3)
 g.setAttribute('color',new T.BufferAttribute(shade,3,true))
 let mesh=new T.Mesh(g,finishes[m]);mesh.castShadow=mesh.receiveShadow=true;catsculpt[j].add(mesh)
 }
 for(let X of [-18,-3.6,3.6,18])D.blocks.push([X-.745,104,X+.745,105.55]);
 for(let j=0;j<2;j++){
 let X=j?-12.2:12.2;catsculpt[j].position.set(X,1.44,-105.5);scene.add(catsculpt[j]);D.blocks.push([X-1.68,103.56,X+1.68,107.4])
 }
 r.shadowMap.needsUpdate=true
}
let artRenderer,artScene,artCam,artNode
function displaySculpture(j){
 if(!artRenderer){
  artRenderer=new T.WebGLRenderer({alpha:true,antialias:true});artRenderer.setPixelRatio(Math.min(2,devicePixelRatio));artRenderer.toneMapping=T.ACESFilmicToneMapping;artRenderer.toneMappingExposure=1.035
  artScene=new T.Scene();artCam=new T.PerspectiveCamera(31,1,.1,30)
  artScene.add(new T.HemisphereLight(0xf3f9ff,0xc8b59b,1.39))
  for(let [a,b,c,i,col] of [[-3,5,4,3.2,0xffeed6],[3,2,-3,4,0xc1e5ff],[3,-1,1,.52,0xffecb5]]){
   let l=new T.DirectionalLight(col,i);l.position.set(a,b,c);artScene.add(l)
  }
 }
 if(artNode)artScene.remove(artNode)
 artNode=catsculpt[j].clone();artNode.position.set(0,0,0);artScene.add(artNode)
 const canvas=artRenderer.domElement,wrap=$('turntable')
 wrap.appendChild(canvas);canvas.style.touchAction='none';canvas.setAttribute('aria-label','拖动或使用左右方向键旋转狮子');canvas.tabIndex=0
 let rot=j===1?-.44:.44,zoom=1,dragX=null,tilt=.115
 function paint(){
  if(!wrap.isConnected)return
  let w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return
  artRenderer.setSize(w,h,false);artCam.aspect=w/h;artCam.updateProjectionMatrix()
  let len=Math.max(j==2?9:10.15,(j==2?5.45:8.6)/artCam.aspect)*zoom
  let cy=j==2?1.02:1.03
  artCam.position.set(0,cy+len*tilt,len);artCam.lookAt(0,cy+(1-zoom)*2.42,0);artNode.rotation.y=rot;artRenderer.render(artScene,artCam)
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);dragX=[e.clientX,e.clientY,rot,tilt]}
 canvas.onpointermove=e=>{if(dragX){rot=dragX[2]+(e.clientX-dragX[0])*.014;tilt=cl(dragX[3]+(e.clientY-dragX[1])*.0035,-.23,.54);paint()}}
 canvas.onpointerup=canvas.onpointercancel=()=>dragX=null
 canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();rot+=e.key==='ArrowLeft'?-.26:.26;paint()}}
 $('mag').onclick=()=>{zoom=zoom===1?.665:1;$('mag').textContent=zoom===1?'看细节':'看全貌';paint()}
 const ro=new ResizeObserver(()=>{if(!wrap.isConnected)ro.disconnect();else paint()});ro.observe(wrap)
 paint()
}

const facts=[["御道石板", "从这条路能看见什么？", "低头看石缝，再抬头看正中的门洞。它们把目光引向同一个方向。", "对准中轴", "站到御道中间，午门正楼、内金水桥中的御桥和太和门沿同一条线展开。两边的建筑成对排列，使人一眼就能找到主路。", "为什么要分道", "明清宫门有通行礼制。中门主要供皇帝出入，两侧另有官员和宗室行走的门。脚下的路也在提醒来人该往哪里走。", "0", "gate"], ["落叶堆", "南面看三门，北面看五门", "顺着落叶望向两边。午门伸出的两翼把另外两个门洞藏了起来。", "被藏起的掖门", "午门中央开三座门洞，两侧还有左、右掖门。从南边看，两翼挡住视线。穿过门洞再回头，才能看清五个出口。", "什么时候才开", "掖门通常关闭，举行大型活动时才开启。古人把这种从两面看门数不同的布局称作“明三暗五”。", "0", "gate"], ["御道石缝", "一块石板怎么铺平？", "一条笔直的缝，往往比一整块平面更能看出石匠的手艺。", "先定边，再找平", "铺石要先确定路面边线和高低，再修整石料的边与面。两块石板只要有一边翘起，接缝处就会有高差。", "看缝也看纹", "天然石纹会转弯、分叉，工匠修出的板边却要互相对齐。游戏中这段铺地按常见石作做法表现，石纹和磨损是模拟的。", "8", "path"], ["鎏金门钉", "门上的金色从哪里来？", "金色只在表面。圆鼓鼓的钉帽里面，通常是铜。", "先成形，再修整", "工匠依照钉帽的形状制模，把铜液浇入模腔。待冷却后取出，修去接缝和毛边，磨平将要装饰的表面。", "薄薄一层金", "传统鎏金利用金汞混合物把金留在金属表面，最后压磨出光泽。凸面反光特别明显。历史工艺含有毒汞，今天的文物修复另有专门规范。", "3", "stud"], ["西侧壁灯", "为什么灯下能看清拱顶？", "沿着亮光找一找，门洞的直墙是从哪里开始变弯的？", "拱从哪里起", "直墙过渡到弧面的位置叫起拱处。拱顶把上方的重量往两边传，厚实的侧墙承受向外推的力。", "分辨年代", "午门建成于明永乐十八年（1420 年）。今天穿行时看到的灯光与古建筑本体属于不同的观察对象，游戏里的六面灯是照明示意，不能当作明代原灯。", "0", "arch"], ["灯下的墙脚", "城台为什么这样厚？", "在门洞里走一段，你走过的距离，正是高大城台的进深。", "砖石托起木楼", "午门下部是厚重的墩台，上面才是木构门楼。墩台承托上部建筑，通道从它的下部穿过去。", "抬头找拱券", "砖石擅长承受挤压。一块块拱砖沿弧线排齐，把力量传到两端。墙脚既靠近地面，又承接上面的重量，所以格外需要保护。", "0", "arch"], ["桥头石柱", "栏杆也有自己的名字", "从桥头数过去，竖起来的叫望柱，横在两柱之间的叫栏板。", "先分件再相连", "石匠要先把石柱和栏板的尺寸定好，再做各自的装饰。柱子定位置，栏板连成一排，形成桥面两侧的防护。", "抬头看柱顶", "望柱顶端叫柱头。内金水桥的中桥和边桥用了不同纹饰，站在桥头并排看，最容易发现这种区别。", "1", "bridge"], ["西侧桥栏", "图案为何会从石头里浮出来？", "沿着斜光看栏板。一条只有几毫米深的边也能留下清晰的阴影。", "浮雕做的是减法", "先把花纹轮廓留在石面上，再把纹样周围凿低。花纹仍连着背后的石面，却显得凸起，这就是浮雕。", "透过去的又是什么", "把花纹之间的石料凿穿，能从空隙看见河水，叫透雕。细窄部分容易折断，设计时要考虑哪里需要相连。", "1", "bridge"], ["北岸石板", "为什么并排造了五座桥？", "站在北岸回望，桥洞、宫门和广场构成一组有秩序的通道。", "五座桥，一条河", "太和门前这五座汉白玉石拱桥合称内金水桥。河道在广场前弯成弓形，桥梁顺着南北通行的方向越过河面。", "正中那座最醒目", "中央的御桥对应中轴，装饰尤其讲究。留意桥面宽度与望柱的变化，礼制也能通过建筑的大小和纹饰表达出来。", "1", "bridge"], ["门洞中段的壁灯", "拱砖砌到一半，怎么不掉？", "拱券还没有合拢时，砖块需要临时的支撑。", "先搭出一道木弧", "传统砖拱施工常先搭起与拱底弧度相合的木架，叫券胎。工匠从两侧逐渐往上砌，让两边受到的压力尽量均匀。", "合拢之后", "等拱券合拢、灰浆达到所需强度，才逐步卸去支撑。这里讲的是砌拱的一般原理。眼前的灯是游戏中的观察路标。", "0", "arch"], ["西侧门钉", "数一数，门钉为什么排成方阵？", "在一扇门上沿横向数一遍，再沿竖向数一遍。", "从固定到装饰", "木门由多块板材拼合，钉子能把面板与背后的横木连在一起。露在外面的钉帽逐渐成为有秩序的装饰。", "看一扇，不数两扇", "这扇宫门按九行九列排列，共八十一枚。九在传统礼制中有特殊含义。其他宫门的数量也会变化，不能用一个数字套遍所有门。", "3", "stud"], ["东侧桥栏", "柱头上藏着等级差别", "往旁边的桥望过去，试着找一找像火焰一样旋转的石头。", "中桥的云纹", "御桥望柱上雕有云龙、云凤等纹样。石匠在弯曲的柱面上安排图案，纹样要绕得过去，还要从不同角度都看得清。", "两旁的旋纹", "其余四桥的柱头雕有二十四道旋转的凹线，轮廓像一团火焰。相同的石材靠不同的刀路，就有了不同的明暗。", "1", "bridge"], ["午门匾额", "午门为何又叫五凤楼？", "先看最高的正楼，再沿着宫墙往两侧寻找另外四座亭子。", "像鸟儿展开翅膀", "午门正楼面阔九间。东西两翼伸向南边，廊庑俗称雁翅楼，两端各有方亭。正楼加上四座方亭，形成高低起伏的轮廓。", "五凤楼的由来", "整组建筑的布局让人想到朱雀展翅，因此有了“五凤楼”的别称。檐下的匾额也标出正楼的中心。", "0", "approach"], ["西侧门洞", "谁可以走午门中门？", "有些人一生中只有一次机会，能从中门走出去。", "从哪一扇门走", "中门主要供皇帝通行，东门供文武官员通行，西门供宗室王公通行。皇帝大婚时，皇后的喜轿也可从中门进入。", "特别的出宫路线", "殿试后宣布名次，状元、榜眼、探花可由中门出宫。注意方向，一边是入宫，一边是出宫，两件事都很特别。", "0", "approach"], ["午门前广场", "来午门领一本明年的日历", "想象一下，下一年哪天是正月初一，要等历书颁下才知道。", "什么是颁朔", "朔是农历每月的第一天。明清时期，农历十月初一在午门举行颁发来年历书的典礼，叫颁朔。", "一本历书的分量", "历书把月份、节气等排定，让各地按共同的时间安排政务和生活。今天看似平常的日历，当时值得举行一场典礼。", "0", "gate"], ["午门北券洞", "午门真的用来斩首吗？", "戏曲里常听到“推出午门斩首”。这句台词容易让人误会。", "史书里的午门", "明代确有在午门廷杖大臣的记录。廷杖是一种当廷责打的处罚，不能因此把午门当作日常行刑的刑场。", "宫门也是典礼场所", "重要战事结束后，凯旋的军队有时在这里举行献俘礼。颁历、朝仪与献俘，才是理解这道宫门的重要线索。", "0", "arch"], ["断虹桥石狮", "它在挠耳朵，还是在想事情？", "一只爪贴着脸，另一只按在肚子上。把模型转到侧面，试试能不能从手肘下面看过去。", "先从整块石头里找姿势", "石匠先选料、画基准线，再用锤和錾子敲掉多余的石头。头、肩和肘要先留足，等大轮廓定下，才敢仔细凿开手臂旁的空隙。这种可以从四面看的雕法叫圆雕。", "再把表情雕出来", "额头和鼻子留得高，眼窝凿得深，嘴角只需一道阴影，就显得似笑非笑。再看座下层层莲瓣和一圈石珠。这些装饰和小狮子一起，组成了桥栏顶端的柱头。", "2", "stone"], ["东侧铜狮", "怎么认出守门的雄狮？", "面向太和门，右手边是东侧雄狮。它把自己的右前爪搭在绣球上。", "金属怎么有了卷毛", "太和门前的铜狮是明代铸造的。铸造先要做出形状，制成带空腔的铸型，铜液冷却后留下形体，再清理、修整表面。具体分铸方式仍需实物研究。", "近看绣球和铃铛", "球面交错的带纹、项圈下的坠铃、头顶成圈的鬃毛，让光落在不同的高低处。这一对没有鎏金，铜色与表面形成的绿锈都能看见。", "4", "bronze"], ["西侧铜狮", "大爪子底下藏着谁？", "转到正面，沿着母狮的左前腿往下看。那团卷毛里还有一张小脸。", "靠近看幼狮", "太和门西侧雌狮爪下有一只小狮子。东侧雄狮与绣球相伴。两个基座对称，细节却在讲不同的故事。", "铜与石的区别", "铜狮靠铸型得到轮廓，石狮则从整块石料上逐步凿去多余部分。试着转动模型，看看幼狮、爪尖、铃铛之间留下的小空隙。", "4", "bronze"], ["太和门", "皇帝为什么在门口上朝？", "明代这里曾叫奉天门、皇极门。重要政务就在这座门前处理。", "把门廊当成朝堂", "明代皇帝在这里接受大臣朝拜、听取奏报、发布命令，称为御门听政。门前宽阔的广场便于官员依次列班。", "定都北京后的大赦令", "顺治元年，也就是 1644 年，清廷定都北京后，顺治帝福临在这里颁布大赦令。建筑的名字和用途都留下了朝代变迁的痕迹。", "5", "tai"], ["门前铜鼎", "看门前的鼎，能读出什么？", "抬头看铜狮，再低头看看台阶旁边的有盖铜器。", "从炊器到陈设", "鼎最初可用来烹煮食物，后来也用于礼仪。太和门前陈列的四只铜鼎，与铜狮同属明代的陈设铜器。", "仔细看轮廓", "把器物分成顶盖、器腹和下部支撑来观察。铸造让弧形器腹和凸出的装饰可以共存。场景里的鼎简化了纹饰和支脚。", "5", "tai"], ["太和门台阶", "一场火，怎样改变了这座门？", "眼前的太和门经历过重建。把它和门前的铜狮放在一起，就会看到两段不同的年代。", "火从旁边烧来", "光绪十四年，太和门西侧的贞度门失火，火势蔓延到太和门和昭德门。次年三门重建。", "谁更年长", "今天看到的太和门是清代重建的，门前那对铜狮却是明代铸造的。在同一个院子里，相邻的东西可能相差好几个世纪。", "5", "tai"], ["檐下彩画", "为什么金线会从梁上凸出来？", "在蓝绿的底色里找找金线。换个方向看，线的一侧还会出现很细的影子。", "看懂一根彩枋", "和玺彩画中，梁枋正中的长形画面叫枋心，两边有找头，靠近端部的部分叫箍头。各部分用曲线分隔，远处也能看清。", "把线条做高", "沥粉是把调成糊状的材料沿纹样挤出，让线条微微隆起。干后再做贴金等装饰，蓝绿底色衬得金线格外明亮。", "5", "color"], ["黄琉璃瓦", "一片瓦为什么要进两次窑？", "黄色来自表面极薄的一层釉。把瓦想成一件能替宫殿挡雨的陶器，就容易懂了。", "制坯与素烧", "选好原料，粉碎、筛细、和水练泥。普通瓦可用轮制等方法成形，复杂的瓦当纹样常靠模具。晾干后第一次入窑，叫素烧，松软的泥坯由此变成坚硬的胎。", "施釉与釉烧", "把配好的釉料施在素胎上，再以较低温度烧一次。釉料受热熔融，冷却后形成光亮的玻璃质薄层。看瓦垄上的亮带，弧面朝向不同，反光也跟着变。", "6", "tile"], ["瓦当与滴水", "檐口为何一圆一尖？", "从屋顶向外看，一行行凹槽把水送到檐口。再从檐外回看，圆和尖正好交替。", "两类瓦一起防雨", "板瓦凹面朝上，一片压着下一片，形成排水的沟。两列板瓦相邻的接缝上方，再扣上半圆形筒瓦，把接缝遮住。", "到檐口才分工", "筒瓦最前端的圆形瓦当封住端头，也能压出花纹。板瓦伸到檐外，前端向下垂的滴水把水引离木构件。两件相邻，作用不同。", "6", "tile"]]
const plates={"gate": "./assets/gate-f660ad4d2e8b.jpg", "arch": "./assets/arch-ce579260aa59.jpg", "bridge": "./assets/bridge-14d4be329be3.jpg", "tile": "./assets/tile-9fbedb6dfbab.jpg", "tai": "./assets/tai-e1b0b49180b8.jpg", "stud": "./assets/stud-9aad30c66e32.jpg", "color": "./assets/color-5c9d1b7db856.jpg", "approach": "./assets/approach-3047c3197cc7.jpg", "path": "./assets/path-619e1f1c8e1d.jpg"}
const authority=[
 ['故宫博物院 · 午门','https://www.dpm.org.cn/explore/building/236454.html'],
 ['故宫博物院 · 故宫里的桥','https://www.dpm.org.cn/architectural_art/246281.html'],
 ['故宫博物院 · 断虹桥','https://www.dpm.org.cn/explore/building/236575.html'],
 ['文保研究 · 古建筑鎏金构件','https://www.cactch.org.cn/webfile/upload/2021/02-10/23-47-370109683160402.pdf'],
 ['故宫博物院 · 宫廷铜狮','https://www.dpm.org.cn/Uploads/pdf/1602/T00093_00.pdf'],
 ['故宫博物院 · 太和门','https://www.dpm.org.cn/explore/building/236439.html'],
 ['故宫博物院 · 明清建筑琉璃构件','https://img.dpm.org.cn/Uploads/File/2020/02/20/u5e4df572eaf6a.pdf'],
 ['北京旅游网 · 琉璃烧造','https://www.visitbeijing.com.cn/article/47QsmcDCVDD'],
 ['北京旅游网 · 石雕工序','https://www.visitbeijing.com.cn/article/47QkJ1YgC1L'],
 ['故宫博物院 · 断虹桥考古','https://www.dpm.org.cn/Uploads/File/2020/05/18/u5ec243f489c6f.pdf#page=7'],
 ['故宫博物院 · 奉天门及广场','https://www.dpm.org.cn/Uploads/File/2020/10/23/u5f9254d1598ec.pdf'],
 ['北京市园林绿化局 · 狮座纹饰','https://yllhj.beijing.gov.cn/ztxx/lhysh/sh/202412/t20241207_3959265.shtml'],
 ['故宫博物院院刊 · 桥栏纹样','https://www.dpm.org.cn/Uploads/File/pdf/67/ae/92/67ae92f4b593b10e8175cef2bdfabfde.pdf']
]
const vicinity=i=>i===16?'断虹桥 · 异地对照':i>22?'午门北檐':(i>=17?'太和门前':i===15?'午门北侧':i>=12||i<3?'午门外':i<6||i===9||i===10?'午门洞':'内金水桥')
function learn(i){return '<button class="moreFact" data-act="read:'+i+'">古建手记　·　'+facts[i][1]+'　↗</button>'}
function roofInfo(i=23){readEntry(i)}
const extraNotes={
 16:['桥比小狮子还会藏秘密','武英殿东边的断虹桥只有一个拱洞，长约 18.7 米。它究竟建于元代，还是明初？目前还有不同意见。“断虹桥”这个名字也是后来才叫开的，不能凭桥名给这只狮子定年代。'],
 17:['再看脚下的石座','最上面有一块带垂饰的铜座。再往下，石座中间收窄的部分叫束腰，上下两边刻着一排莲瓣。这类中间细、上下宽的基座叫须弥座。模型简化了绶带和行龙纹。'],
 18:['换一个角度看','试着转到侧面，看幼狮与大爪相接的地方。毛卷和爪尖之间的暗处，让相同的铜料看上去分成了几层。再看看铜座下沿和石头上的莲瓣，哪一边更容易反光？'],
 23:['两次烧制，温度差多少？','据北京琉璃烧造工艺的介绍，素烧约为 1100 至 1200℃，釉烧约为 660 至 990℃。第一窑先让泥胎经得起搬动和上釉，第二窑把釉烧亮。各窑口配方不同，这些数字只作参考。'],
 24:['一场雨会怎样走？','从两垄筒瓦中间选一条水路。水先落到凹面的板瓦，沿坡一片接一片往下流，最后从滴水的尖端落下。瓦当遮住筒瓦前端，也给工匠留下了做纹样的圆面。'],
 19:['什么时候改叫太和门？','1420 年建成时叫奉天门，1562 年改为皇极门。直到 1645 年，才改用今天的名字。若穿越到顺治帝在这里颁大赦令那一年，你还看不到“太和门”这个门名。'],
 12:['九间是怎么数的？','古建筑沿正面相邻两根柱子之间的距离叫一间。先找到正中的一间，再向左右各数四间，就能看懂“面阔九间”这句话。'],
 20:['它和铜狮谁更早？','故宫博物院将太和门前这一对铜狮和四只铜鼎都列为明代铸造的陈设铜器。仅凭铜器表面偏绿或偏褐，不能断定两者谁铸得早。']
}
function moreInBook(i){
 let pair=extraNotes[i]
 return pair?'<details class="fieldNote"><summary>'+pair[0]+'</summary><p>'+pair[1]+'</p></details>':''
}
function readEntry(i,actual=false){
 let [topic,q,lead,h1,p1,h2,p2,ref,asset]=facts[i],j=[17,18,16].indexOf(i)
 let src=[+ref,...({16:[9,8],23:[7],24:[7],17:[5,11],18:[5,11],8:[10],11:[12],6:[12]})[i]||[]]
 let cat=i<12&&spots[i].cat!=null
 let note=i===16?'原件在武英殿东边的断虹桥，可与内金水桥的柱头对照。':i<12&&actual&&!cat?'这里没有猫　·　'+spots[i].text:cat&&found.has(spots[i].cat)?'相遇记录　·　'+cats[spots[i].cat].name:''
 if(i===17&&actual&&!found.has(3))note='藏猫线索　·　绣球的另一边，石座外沿粘着一撮黑毛。往右边绕过去看看。'
 if(i===13&&actual&&!found.has(4))note='藏猫线索　·　北边灯影下有脚步声。过去以后，放轻脚步，站一会儿。'
 if(i===11&&actual&&!found.has(5))note='藏猫线索　·　西邻桥头有几颗爪印。太阳落山的时候再去看看。'
 let next={16:17,17:18,18:16,23:24,24:23,7:16,6:16,8:16,11:16,19:21,21:22,22:19,3:10,10:3,12:14,14:13,13:15,15:12}[i]
 let foot=i>22?btn('read:'+next,next===24?'再看排水':'再看烧造'):next!=null?btn('read:'+next,facts[next][0]+' →'):btn('journal','全部手记')
 let main=actual||i>22||high?btn('exit',high?'回到屋檐':'继续探索',true):btn('visit:'+i,i===16?'去桥边对照':'前往观察',true)
 let media=j<0?'<img src="'+plates[asset]+'"><span class="caption">景观复原　/　'+({gate:'午门正楼',path:'御道铺地',color:'太和门梁枋',approach:'午门外',bridge:'内金水桥',arch:'午门门洞',stud:'宫门铜钉',tile:'檐口瓦作',tai:'太和门',bronze:'太和门前'})[asset]+'</span>':'<div id="turntable"></div><button id="mag">看细节</button><span class="caption">拖动旋转　·　造型复原</span>'
 panel('<div class="exhibit"><div class="plate '+(j>=0?'sculpt':asset)+'">'+media+'<span class="plateno">拾 遗　/　'+String(i+1).padStart(2,'0')+'</span></div><div class="reading"><div class="paper"><span class="tiny">'+vicinity(i)+'</span><h1>'+topic+'</h1>'+(note?'<div class="memo">'+note+'</div>':'')+'<h2>'+q+'</h2><p>'+lead+'</p><h3>'+h1+'</h3><p>'+p1+'</p><h3>'+h2+'</h3><p>'+p2+'</p>'+moreInBook(i)+'<div class="cite">'+src.map(k=>'<a rel="noopener" target="_blank" href="'+authority[k][1]+'">'+authority[k][0]+' ↗</a>').join('')+'</div></div>'+actions(foot,main)+'</div></div>')
 book.classList.add('exhibitMode')
 let sub=book.querySelector('.fieldNote')
 if(sub)sub.ontoggle=()=>{if(sub.open){let pane=innerWidth<=720?book.querySelector('article'):book.querySelector('.paper');pane.scrollTo({top:pane.scrollHeight,behavior:'smooth'})}}
 if(j>=0)displaySculpture(j)
}
function journal(){
 let rows=[['宫门与礼制',[12,14,13,15,0,1,2]],['砖石与门饰',[3,10,4,5,9]],['桥与石雕',[16,6,7,8,11]],['太和门前',[17,18,19,20,21,22]],['黄琉璃瓦',[23,24]]]
 panel(headerText('午门区　/　古建与掌故','古建手记','实地调查 '+seen.size+' / '+spots.length)+'<p>翻阅手记不会提前收录猫猫。选一处地标，可以读故事，也可以前往现场。</p>'+rows.map(([title,ids])=>'<section class="chapter"><h3>'+title+'</h3><div>'+ids.map(i=>'<button data-act="read:'+i+'">'+(seen.has(i)?'✓　':'')+facts[i][0]+'</button>').join('')+'</div></section>').join('')+actions(btn('exit','回到场景',true)))
}
let visitPinned=-1,pinX=0,pinY=0
function visit(i){
 const p=spots[i];book.close();pause()
 x=cl(p.X,-17,17);y=p.Y-6.5
 if(i===12){x=0;y=-60}
 if(i===13){x=-14.5;y=-14}
 if(i===14){x=4.9;y=-37}
 if(i===15){x=0;y=45}
 if(i>=17){x=i===22?9:p.X;y=i===19||i===22?89:97}
 if(i<12||i===16){x=0;if(i===16)x=-2.7;if(i===4||i===9)y-=4;if(i===1)y-=5;if(i===7||i===11||i===6)x=Math.sign(p.X)*2.3}
 yaw=head=i===15?PI:0;pitch=i===12?.23:i===19||i===22?.2:i===17||i===18?.16:.06
 if(!valid(x,y)){x=0;y=landings[p.zone]} if(i===4||i===9||i===3||i===10||i===5)yaw=head=Math.sign(p.X)*.31
 visitPinned=i;pinX=x;pinY=y;lean=look=follow=gait=0;paint=-1000
}
$('journal').onclick=journal
let touchStart=null
view.addEventListener('touchstart',e=>{if(e.touches.length===2){touchStart=e.touches[0].clientY;drag=null}}, {passive:true})
view.addEventListener('touchmove',e=>{
 if(touchStart!=null&&e.touches.length===2&&!book.open){
 let d=e.touches[0].clientY-touchStart
 if(abs(d)>62){touchStart=null;window.ignoreRoofTap=e.timeStamp+650;perch(d<0)}
 }
},{passive:true})
view.addEventListener('touchend',()=>touchStart=null)

const viewDetail=document.createElement('button')
viewDetail.id='viewDetail';viewDetail.textContent='近看瓦当';document.body.appendChild(viewDetail)
let nearTiles=false
viewDetail.onclick=()=>{if(!nearTiles)flight=1;nearTiles=!nearTiles;viewDetail.textContent=nearTiles?'眺望太和门':'近看瓦当'}
let high=false,flight=0,tiles=new T.Group()
scene.add(tiles);
let glint=new T.DirectionalLight(0xffefd9,1.65)
glint.position.set(-7,6,2);tiles.add(glint);glint.intensity=1.57
tiles.visible=false
function perch(on){
 if(book.open)book.close()
 nearTiles=false;viewDetail.textContent="近看瓦当";pause();high=on;tiles.visible=on;flight=0;drag=null
 document.body.classList.toggle('high',on)
 hero.material.rotation=0;paint=-1e4
}

function skywalk(ms,dt){
 flight=min(1,flight+dt/.97)
 let u=flight,v=u*u*(3-2*u),arc=4*u*(1-u),X=-1.56*(1-v),Y=29.35+.45*v,H=21.563+.86*arc-1.28*(1-v)
 cam.position.set(X*.32,22.44+.11*v,-27.52);cam.rotation.set(-.215-.024*v,0,0,'YXZ')
 hero.position.set(X,H,-Y);hero.visible=true;hero.material.color.setScalar(1);hero.material.rotation=-.19*arc
 shadow.visible=true;cast.visible=false;shadow.position.set(X,21.572,-Y);shadow.rotation.x=-PI/2+.095
 gait=.83*arc;steps+=dt*arc;paintCat(ms*.001,u<1,1.17*(1-v))
 sky.position.copy(cam.position);flock(ms*.001);clockU.value=ms*.001
 $('place').textContent='午门正楼　·　北檐';$('hint').textContent=u<1?'栗子跃上屋檐…':'轻点瓦片　·　看琉璃工艺'
 if(nearTiles){
 cam.position.set(-2.44+X,22.29,-32.34);cam.lookAt(X+(cam.aspect<1?-.24:.2),21.42,-30.21)
 $('place').textContent='午门北檐　·　瓦当与滴水';$('hint').textContent='点瓦片　·　读工艺小记'
}
r.render(scene,cam);requestAnimationFrame(loop)
}

const spots=[
 ['御道石板',-2.15,-58,.04,0,'leaf','石板边缘留着几根黑白相间的毛。'],
 ['落叶堆',3.32,-50,.08,0,'leaf','拨开黄叶，两只眼睛正偷偷看你。',0],
 ['御道旁的石缝',-1.83,-39,.06,0,'leaf','一片黄叶卡在缝里。往回看看东侧的落叶。'],
 ['鎏金门钉',2.54,1.25,1.8,1,'door','铜钉映出了栗子的脸。门洞深处好像传来了呼噜声。'],
 ['西侧壁灯',-2.57,6.2,3.51,1,'lamp','这里只有暖黄的灯光。另一头的壁灯下落了一点白毛。'],
 ['灯下的墙脚',2.52,27.4,.26,1,'corner','最后一盏灯下，白色的小毛球缩在墙角。',1],
 ['桥头石柱',3.91,54,1.24,2,'post','柱头上有湿湿的爪印，一直通往桥的另一侧。'],
 ['西侧桥栏',-3.86,66,.87,2,'rail','石栏内侧，一条花尾巴随着水波晃来晃去。',2],
 ['北岸石板',2.92,84,.07,2,'leaf','这里没有猫，石面上只剩一片鱼鳞。回到桥上往西看。'],
 ['门洞中段的壁灯',2.57,16.8,3.51,1,'lamp','灯罩里有一点灰尘。再往北走，看最后一盏灯下的墙脚。'],
 ['西侧门钉',-2.54,1.25,1.8,1,'door','门板背后没有猫，门洞另一端有一团白影。'],
 ['东侧桥栏',3.86,66,.87,2,'rail','石头被晒得暖烘烘。对面栏杆边的尾巴动了一下。']
,
 ['午门匾额',0,1.2,23.6,0,'high',''],
 ['西侧门洞',-14.5,0,3.6,0,'site',''],
 ['颁朔典礼',5.8,-26,.36,0,'site',''],
 ['午门北券洞',0,30,5,1,'site',''],
 ['对照 · 断虹桥石狮',-4.25,79,1.29,2,'site',''],
 ['东侧铜狮',12.2,105.5,3.31,3,'lion',''],
 ['西侧铜狮',-12.2,105.5,3.31,3,'lion',''],
 ['太和门',0,122.8,11.8,3,'high',''],
 ['门前铜鼎',3.6,104.8,1.29,3,'site',''],
 ['太和门台阶',0,105.7,.65,3,'site',''],
 ['檐下彩画',10,123.8,10.33,3,'high','']
].map(([name,X,Y,h,zone,kind,text,cat],id)=>({name,X,Y,h,zone,kind,text,cat,id}))
const landings=[-66,-5,48,88],ground=new T.Vector3(),clueLayer=$('markers')
let target=-1,focusSpot=null,auto=false,rayHits=[]
D.investigate=spots.map(p=>['point-'+p.id,p.name,p.X,p.Y,p.text])
const materials={}
function shape(g,geo,c,x,y,z,angle=0){
 let mat=materials[c]??=new T.MeshStandardMaterial({color:c,roughness:.78})
 let o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.rotation.y=angle;o.castShadow=o.receiveShadow=true;g.add(o);return o
}
function prop(p){
 let g=new T.Group(),Y=floorAt(p.Y)
 g.position.set(p.X,Y,-p.Y);g.rotation.y=p.X>0?-.31:.26
 const box=(c,x,y,z,w,h,d)=>shape(g,new T.BoxGeometry(w,h,d),c,x,y,z)
 let wood=0x744021,gold=0xd4a451,deep=0x493326
 if(p.kind==='basket'){
  shape(g,new T.CylinderGeometry(.48,.34,.58,36),0xb17c45,0,.29,0)
  for(let j=0;j<15;j++){
   let r=.344+j*.01
   let ring=shape(g,new T.TorusGeometry(r,j===14?.038:.019,6,40),j%2?0xc49054:0xd2a267,0,.035+j*.039,0);ring.rotation.x=Math.PI/2
  }
  for(let i=0;i<16;i++){let a=i*PI/8,v=box(wood,.42*cos(a),.29,.42*sin(a),.038,.6,.038);v.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(.23*cos(a),1,.23*sin(a)).normalize())}
  shape(g,new T.CylinderGeometry(.49,.51,.056,40),0xdfaf69,0,.62,0)
  let handle=shape(g,new T.TorusGeometry(.37,.03,9,32,PI),wood,0,.61,0)
  box(0x245757,.18,.658,.06,.34,.04,.69);box(0x245757,.18,.51,.442,.33,.29,.043)
  box(gold,.18,.397,.47,.332,.016,.01)
 }else if(p.kind==='case'){
  box(wood,0,.225,0,1.37,.45,.6);box(0x9a5231,0,.47,0,1.42,.087,.65)
  for(let X of [-.51,.51]){box(deep,X,.25,0,.062,.54,.665);for(let h of [.13,.39])box(gold,X,h,.34,.031,.03,.025)}
  box(gold,0,.363,.323,.16,.19,.028);box(deep,0,.34,.345,.042,.057,.014)
  for(let i of [-1,1]){let roll=shape(g,new T.CylinderGeometry(.083,.083,1.05,24),0xe5d9af,0,.606,i*.106);roll.rotation.z=PI/2}
 }else if(p.kind==='seat'){
  box(wood,0,.55,0,1.23,.109,.65);box(0xa96038,0,.61,0,1.29,.055,.68)
  for(let x of [-.46,.46])for(let z of [-.22,.22])box(wood,x,.256,z,.095,.51,.095)
  for(let z of [-.22,.22])box(wood,0,.35,z,1,.093,.067)
 }else if(p.kind==='leaf'){
  for(let i=0;i<(p.id===1?32:5);i++){let leaf=shape(g,new T.SphereGeometry(1,10,6),i%2?0xbe7625:0xe8ab42,sin(i*3.5)*.32,.009+.022*abs(sin(i)),cos(i*2)*.25,i*1.83);leaf.scale.set(.064,.012,.132)}
 }
 if(g.children.length){
  scene.add(g)
  if(p.kind!=='leaf'){
   let shade=shadow.clone();shade.scale.set(1.86,1.95,1);shade.position.set(p.X,Y+.012,-p.Y);shade.rotation.x=-PI/2;scene.add(shade)
   let w=p.kind==='basket'?.58:.76
   D.blocks.push([p.X-w,p.Y-.56,p.X+w,p.Y+.56])
  }
 }
}
function hideFriend(p){
 if(p.cat==null||found.has(p.cat))return
 const data=[
 [p.X-.39,p.Y+.1,.057,'#373339','#fff6e4'],
 [p.X+.18,p.Y-.18,.055,'#f6edda','#ede4d8'],
 [p.X+.19,p.Y-.22,.19,'#eb893b','#473934']
 ][p.cat]
 let [cx,cy,cz,col,tip]=data
 let cv=document.createElement('canvas');cv.width=cv.height=160
 let g=cv.getContext('2d');g.lineCap='round'
 for(let [color,w] of [['#34261f',29],[col,21]]){
  g.lineWidth=w;g.strokeStyle=color;g.beginPath();g.moveTo(144,126);g.bezierCurveTo(68,144,17,97,38,62);g.bezierCurveTo(43,55,52,50,60,48);g.stroke()
 }
 g.strokeStyle=tip;g.beginPath();g.moveTo(43,56);g.lineTo(59,48);g.stroke()
 let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
 let sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}))
 sprite.scale.set(.41,.41,1);sprite.center.set(.85,.21);sprite.position.set(cx,floorAt(cy)+cz,-cy);scene.add(sprite)
 if(p.cat===2){sprite.center.x=.15;sprite.material.map.repeat.x=-1;sprite.material.map.offset.x=1}
 p.peek=sprite
}
function spriteClick(a,b){
 let ndc=new T.Vector2(2*a/innerWidth-1,1-2*b/innerHeight),pick=new T.Raycaster()
 pick.setFromCamera(ndc,cam)
 for(let p of spots){
  let obj=p.sprite||p.peek
  if(!obj||!obj.visible||hypot(x-p.X,y-p.Y)>22)continue
  if(pick.intersectObject(obj).length){inspectSpot(p);return true}
 }
 return false
}


function friend(p){
 if(p.peek)p.peek.visible=false;if(p.foot)p.foot.visible=false
 if(p.sprite)return
 let q=cats[p.cat],tex=new T.TextureLoader().load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(portrait(p.cat,false,true).replace('<svg ','<svg width="512" height="512" ')))
 tex.colorSpace=T.SRGBColorSpace
 let f=new T.Sprite(new T.SpriteMaterial({map:tex,alphaTest:.04,transparent:true,depthWrite:false}))
 f.scale.set(.97,.97,1);f.center.set(.5,.155)
 let pos=p.pos|| (p.cat===0?[p.X-.92,p.Y-.18]:p.cat===1?[p.X-.95,p.Y-.12]:[-3.14,66])
 f.position.set(pos[0],floorAt(pos[1])+.02,-pos[1]);scene.add(f)
 let sh=shadow.clone();sh.position.set(pos[0],floorAt(pos[1])+.024,-pos[1]);sh.rotation.x=-PI/2;sh.scale.set(.97,.7,1);scene.add(sh)
 p.sprite=f
}
for(let p of spots){
 prop(p);hideFriend(p)
 let b=document.createElement('button');b.dataset.spot=p.id;b.hidden=true;b.setAttribute('aria-label','调查'+p.name);b.onclick=()=>{b.blur();inspectSpot(p)};clueLayer.append(b);p.el=b
 if(found.has(p.cat))friend(p)
}
r.shadowMap.needsUpdate=true
const secret=[
 {cat:3,X:14.1,Y:104.1,name:'东侧铜狮 · 石座外沿',base:[12.2,97],pos:[14.18,103.42],fact:17},
 {cat:4,X:-12.40,Y:26.34,name:'西侧门洞 · 北口壁灯',base:[-14.5,12],pos:[-13.2,26.65],fact:13},
 {cat:5,X:-16.45,Y:77.38,name:'御桥西邻 · 北段栏杆',base:[-14.5,63],pos:[-15.97,77.21],fact:11}
]
const lair=i=>i<3?spots.find(s=>s.cat===i):secret[i-3]
const sign=document.createElement('div')
sign.id='softSound';document.body.appendChild(sign)
let waiting=0,readyCat=null,scent=''
for(let s of secret){
 const i=s.cat
 if(found.has(i)){friend(s);continue}
 const tex=new T.TextureLoader().load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(portrait(i,false,true).replace('<svg ','<svg width="384" height="384" ')))
 tex.colorSpace=T.SRGBColorSpace
 const peek=new T.Sprite(new T.SpriteMaterial({map:tex,alphaTest:.09,transparent:true,depthWrite:false}))
 peek.scale.set(.84,.84,1);peek.center.set(.5,.155);peek.visible=false;scene.add(peek)
 s.peek=peek
 const foot=shadow.clone();foot.scale.set(.79,.58,1);foot.visible=false;foot.rotation.x=-PI/2;scene.add(foot);s.foot=foot
}
function investigateCat(s){
 const i=s.cat
 if(book.open||found.has(i)||s!==readyCat)return
 records.cats[i]={date:new Date().toLocaleDateString('zh-CN'),light:D.light[mode][0]}
 found.add(i);readyCat=null;friend(s);save();sync();sign.hidden=true;card(i,true)
}
function watchCats(ms,dt){
 let label='',show=null
 for(let p of secret){
  let i=p.cat,d=hypot(p.X-x,p.Y-y)
  if(p.foot)p.foot.visible=false
  if(p.sprite){p.sprite.scale.y=.97+.015*sin(.0033*ms+i);p.sprite.material.rotation=.016*sin(.0032*ms);continue}
  p.peek.visible=false
  if(d>12.6||window.manual&&!window.drill)continue
  let live=false
  if(i===3){
   if(!seen.has(17))label='石座上有黑毛，先调查踩绣球的铜狮'
   else if(x<14.95||d>4.5)label=d<7?(x<14.95?'绣球另一边，沿石座再向右绕两步':'就在附近，再靠近一点'):'铜狮附近，听见铃铛轻轻响了一声'
   else live=true
  }
  if(i===4){
   if(y<9||y>31||x< -17||x> -12)continue
   if(d>4.15)label='前面有脚步声，比栗子慢了半拍'
   else if(drive>.1||dest){waiting=0;label='它有点胆小，停下脚步试试'}
   else{waiting+=dt;live=waiting>1.55;if(!live)label=waiting<.65?'嘘，先别动…':waiting<1.15?'耳朵动了一下…':'又探出了一点…'}
  }
  if(i===5){
   if(abs(x+14.5)>2.75||y>82)continue
   if(mode!==2)label='栏杆内有一串爪印，暮色时再找找'
   else if(d>4.4)label='尾巴尖从前面的西侧石栏露出来了'
   else live=true
  }
  if(live){
   show=p;label='有只猫探出了头'
   p.peek.visible=true
   let yy=p.Y,xx=p.X;if(i===3){xx=13.93;yy=104.67}
   p.peek.position.set(xx,floorAt(yy)+.014+.006*sin(ms*.005+i),-yy)
   p.peek.material.rotation=.043*sin(ms*.004)+.062*(i===5?1:-1);p.foot.visible=true;p.foot.position.set(xx,floorAt(yy)+.025,-yy)
   
  }
 }
 if(abs(x+14.5)>2.75||hypot(x+12.4,y-26.34)>4.15)waiting=0
 readyCat=show
 sign.hidden=!label
 if(label!==scent){
  scent=label;sign.innerHTML=label?'<i></i>'+label:''
 }
}
function catTap(a,b){
 let ray=new T.Raycaster()
 ray.setFromCamera({x:2*a/innerWidth-1,y:1-2*b/innerHeight},cam)
 for(let s of secret){
  let obj=s.sprite||s.peek
  if(!obj||!obj.visible||hypot(s.X-x,s.Y-y)>13)continue
  if(ray.intersectObject(obj).length){
   if(s.sprite)card(s.cat);else investigateCat(s)
   return true
  }
 }
 return false
}
function investigateArea(i){
 if(i<3){jump(i);return}
 let s=secret[i-3]
 if(!s)return
 if(high)perch(false)
 pause();book.close();visitPinned=-1;[x,y]=s.base;head=yaw=0;pitch=i===3?.095:.022
 waiting=0;gait=lean=look=follow=0;paint=-1e4
}
function sync(){
 if(window.walkState)window.walkState.found=[...found]
 $('count').textContent=found.size+'/'+cats.length
 $('trail').textContent=(found.size===cats.length?'已集齐 6/6':'寻猫　'+found.size+' / '+cats.length)+'　·　调查 '+seen.size+' / '+spots.length
 for(let p of spots){let ok=found.has(p.cat);p.el.className=seen.has(p.id)?'checked':'';p.el.innerHTML='<em>'+(ok?cats[p.cat].name:seen.has(p.id)?'已查 · '+p.name:p.name)+'</em><b></b>'}
}
sync()
function inspectSpot(p){visitPinned=-1;
 if(book.open)return
 seen.add(p.id)
 const yes=p.cat!=null,first=yes&&!found.has(p.cat)
 if(yes){
  if(first){
   records.cats[p.cat]={date:new Date().toLocaleDateString('zh-CN'),light:D.light[mode][0]}
   found.add(p.cat);friend(p)
  }
  card(p.cat,first)
 }else{
  readEntry(p.id,true)
 }
 save();sync()
 dispatchEvent(new CustomEvent('gugong:inspect',{detail:D.investigate[p.id]}))
}
function jump(i){waiting=0;visitPinned=-1;if(high)perch(false);
 book.close();pause();x=0;y=landings[i];yaw=head=0;pitch=.154;lean=look=follow=gait=0;paint=-1000;window.walkState={x,y,yaw,mode,found:[...found]}
}
function guide(i){
 let next=spots.filter(p=>p.zone===i&&!seen.has(p.id)).sort((a,b)=>a.Y-b.Y)[0]
 if(!next){jump(i);return}
 book.close();walkTo(next)
}
function walkTo(p){
 pause()
 if(p.id>=12){visit(p.id);return}
 let X=0,Y=p.Y-(p.kind==='lamp'?5:3.5)
 pathTo(X,Y)
 if(!dest){jump(p.zone);return}
 target=p.id;orbit=angle((y>Y?PI:0)-yaw);pitch=.154
}
function nextSpot(){
 let choices=spots.filter(p=>p.id<12&&!seen.has(p.id)&&!found.has(p.zone))
 if(!choices.length)choices=spots.filter(p=>!seen.has(p.id))
 choices.sort((a,b)=>Math.abs(a.Y-y)-Math.abs(b.Y-y))
 return choices[0]
}
$('go').onclick=()=>{pause();orbit=angle((y>=80?PI:0)-yaw);pitch=.154;pathTo(0,y>=80?-66:87)}
function updateTrail(ms){
 $('go').textContent=y>=80?'走回午门':'穿过午门'
 cam.updateMatrixWorld()
 let hits=[],reserved=[],w=innerWidth,h=innerHeight
 const project=(X,Y,Z)=>{ground.set(X,Z,-Y).project(cam);return [(ground.x*.5+.5)*w,(.5-ground.y*.5)*h,ground.z]}
 let closest=spots.slice().sort((a,b)=>hypot(x-a.X,y-a.Y)-hypot(x-b.X,y-b.Y))
 if(visitPinned>=0&&hypot(x-pinX,y-pinY)>1)visitPinned=-1
 if(visitPinned>=0)closest.unshift(closest.splice(closest.findIndex(q=>q.id===visitPinned),1)[0])
 focusSpot=null
 for(let p of closest){
  let d=hypot(x-p.X,y-p.Y)
  if(p.peek&&p.peek.visible)p.peek.material.rotation=.13*sin(ms*.0045+2*p.id)+.045*sin(ms*.012)
  if(p.sprite){p.sprite.scale.y=.97+.013*sin(ms*.003+p.id);p.sprite.material.rotation=.027*sin(ms*.0022+p.id)}
  let [u,v,z]=project(p.X,p.Y,p.h+floorAt(p.Y))
  let nearEnough=d<=(p.id===12?78:p.id===19?47:p.id===22?43:p.kind==='lamp'?17:p.id===16?14:p.id===14?15:22)
  let visible=!(readyCat&&seen.has(p.id)&&d>6)&&nearEnough&&z>-1&&z<1&&u>-15&&u<w+15&&v>0&&v<h+10&&!window.manual
  if(!visible){p.el.hidden=true;continue}
  let scale=h/(Math.max(1,cam.position.distanceTo(new T.Vector3(p.X,p.h+floorAt(p.Y),-p.Y)))*2*Math.tan(cam.fov*PI/360))
  let boxW=p.kind==='lion'?1.47:p.kind==='high'?1.52:p.kind==='door'?.7:p.kind==='lamp'?.32:p.kind==='rail'?1.1:.74
  let low=p.kind==='lion'?2.26:p.kind==='high'?1.4:p.kind==='door'?2:p.kind==='lamp'?.55:p.kind==='rail'?1:.84
  hits.push({p,u,v,rx:cl(scale*boxW,23,w*.16),ry:cl(scale*low,24,h*.37)})
  if(p.kind==='corner'){let [a,b]=project(p.X,p.Y,3.51);hits.push({p,u:a,v:b,rx:26,ry:Math.max(24,scale*.52)})}
  let tx=cl(u,64,w-64),ty=cl(v-13,h<510?92:122,h-54)
  if(p.kind==='lion'){let shift=cl(scale*1.47,49,133);tx=cl(u+(u>w*.69?-1:1)*shift,60,w-60);ty=cl(v-6,110,h-54)}
  if(abs(tx-w*.5)<71&&ty>h*.68)tx=cl(tx+93,64,w-62)
  if(reserved.some(([a,b])=>abs(tx-a)<112&&abs(ty-b)<55)){
   let y0=ty
   for(let n of [62,-62,124])if(y0+n>110&&y0+n<h-84&&!reserved.some(([a,b])=>abs(tx-a)<112&&abs(y0+n-b)<55)){ty=y0+n;break}
   if(ty===y0){p.el.hidden=true;continue}
  }
  reserved.push([tx,ty]);p.el.hidden=false;p.el.style.transform='translate('+tx+'px,'+ty+'px) translate(-50%,-100%)'
  if(visitPinned===p.id||!focusSpot&&!seen.has(p.id)&&p.id<12)focusSpot=p
 }
 rayHits=hits
 let foot=ground.set(x,floorAt(y),-y).project(cam)
 $('hint').classList.toggle('asideHint',(.5-foot.y*.5)*h>h-49&&w>650)
 let desired=spots[target]
 if(desired&&!dest){
  target=-1;yaw=0;orbit=0;pitch=.154
  if(hypot(x-desired.X,y-desired.Y)<8){inspectSpot(desired);return}
 }
 let next=nextSpot()
 if(!focusSpot&&hits.length)focusSpot=(hits.find(a=>!seen.has(a.p.id))||hits[0]).p
 let action=readyCat?'轻唤小猫　E':target>=0?'停下　·　前往'+spots[target].name:focusSpot&&(!seen.has(focusSpot.id)||visitPinned===focusSpot.id)?'调查 '+focusSpot.name+'　E':next?'循迹前往　·　'+Math.round(hypot(x-next.X,y-next.Y))+' 米':'翻开猫猫图鉴'
 $('hint').textContent=action
}
function clickWorld(u,v){
 if(catTap(u,v))return true
 if(y>78){let q=new T.Raycaster();q.setFromCamera({x:2*u/innerWidth-1,y:1-2*v/innerHeight},cam);for(let k of [0,1])if(q.intersectObject(catsculpt[k],true).length){inspectSpot(spots[17+k]);return true}}

 if(spriteClick(u,v))return true
 let hit=rayHits.find(h=>abs(u-h.u)<=h.rx&&v>=h.v-h.ry*.66&&v<=h.v+h.ry)
 if(hit){inspectSpot(hit.p);return true}return false
}
$('hint').onclick=()=>{if(high){roofInfo();return}
 if(readyCat){investigateCat(readyCat);return}
 if(target>=0){pause();return}
 if(focusSpot&&(!seen.has(focusSpot.id)||visitPinned===focusSpot.id)){inspectSpot(focusSpot);return}
 let q=nextSpot();if(q)walkTo(q);else album()
}
$('map').onclick=atlas;$('album').onclick=album
book.onclick=e=>{
 let item=e.target.closest('[data-act]')
 if(!item){if(e.target===book)book.close();return}
 let [a,n]=item.dataset.act.split(':')
 if(a==='read')readEntry(+n);if(a==='visit')visit(+n);if(a==='journal')journal();if(a==='roof')roofInfo(+n);if(a==='down')perch(false);if(a==='exit')book.close()
 if(a==='album')album()
 if(a==='map')atlas()
 if(a==='card')card(+n)
 if(a==='region')region(+n)
 if(a==='zone')jump(+n)
 if(a==='search')investigateArea(+n)
 if(a==='guide')guide(+n)
}
book.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}})
book.addEventListener('close',()=>{last=performance.now();paint=-1000;window.walkState={x,y,yaw,mode,found:[...found]}})
onkeydown=e=>{
 if(book.open)return
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)perch(!high);return}
 if(!high&&e.code==='KeyJ'){journal();return}
 if(high&&!['Escape','KeyE'].includes(e.code))return; if(high&&e.code==='Escape'){perch(false);return}
 if(e.code==='KeyM'){atlas();return}
 if(e.code==='KeyC'){album();return}
 if(e.code==='KeyE'&&!e.repeat){$('hint').click();return}
 if(['KeyW','KeyA','KeyS','KeyD'].includes(e.code))target=-1
 keys[e.code]=1
}


let last=0,paint=-1
function loop(ms){
if(book.open){last=ms;requestAnimationFrame(loop);return}
let dt=min(.052,(ms-last)/1000);last=ms
if(high){skywalk(ms,dt);return}
let a=joy[0]+(keys.KeyD||0)-(keys.KeyA||0),b=joy[1]+(keys.KeyW||0)-(keys.KeyS||0)
let dx=a*cos(yaw)+b*sin(yaw),dy=b*cos(yaw)-a*sin(yaw)
if(a||b)dest=null
if(dest){dx=dest[0]-x;dy=dest[1]-y;if(hypot(dx,dy)<.15){dest=via.shift();dx=dy=0}}
let l=hypot(dx,dy),X=x,Y=y,turnRatio=1
if(!window.manual||window.drill){
 let goal=l?Math.atan2(dx,dy):head
 steer(goal,dt)
 turnRatio=cl((cos(goal-head)+.16)/1.16,0,1)
 let limit=(keys.ShiftLeft||keys.ShiftRight)?7:3.9
 drive+=cl((l?limit*turnRatio:0)-drive,-dt*40,dt*26)
 let distance=dt*drive*turnRatio
 if(dest)distance=min(distance,l)
 if(l){
 let u=goal
 if(valid(x+sin(u)*distance,y))x+=sin(u)*distance
 if(valid(x,y+cos(u)*distance))y+=cos(u)*distance
 }
 if(orbit){let inc=cl(orbit,-dt*5,dt*5);yaw+=inc;orbit-=inc}
}
let dist=hypot(x-X,y-Y)
if(!window.manual||window.drill){
 let active=dist>1e-5
 let target=active?cl(drive/3.55,0,1):l?.34:0
 gait+=(target-gait)*(1-Math.exp(-dt*(active?16:20)))
 if(!active&&!l){drive=0;if(gait<.012)gait=0}
 steps+=dist/(1.86+.091*drive)+(active?0:gait*dt*1.24)
 if(!active&&l&&drive>1&&turnRatio>.8&&dest)dest=null
}




let len=cam.aspect<1?4.65:3.82
for(let j=.12;j<len;j+=.085){let u=abs(x-j*sin(yaw)),v=y-j*cos(yaw);if(v>-.27&&v<30.27&&min(u,abs(u-14.5)+.4)>2.48){len=max(.1,j-.23);break}}
let h=floorAt(y),cy=y-len*cos(yaw),P=pitch-.042*(1.-smooth(y,-66,-44))-.107*smooth(y,-29,-3)+.037*smooth(y,30,50)
function smooth(x,a,b){let u=cl((x-a)/(b-a),0,1);return u*u*(3-2*u)}
let bridge=smooth(y,48,60)*(1-smooth(y,74,87))
let rise=bridge*(.13+1.98*sin(yaw)**2)
let close=Math.abs(x-len*sin(yaw)-14.5*Math.round(x/14.5))
rise+=bridge*smooth(close,2.5,4.5)*1.05
let drop=Math.atan2(.78+rise,len)-Math.atan2(.78,len)
cam.position.set(x-len*sin(yaw),1.04+h+rise,-cy);cam.rotation.set(Math.min(P,.103+Math.max(0,pitch-.154))-drop+.082*bridge*sin(yaw)**2-max(0,Math.atan2(.78,len)-.21),-yaw,0,'YXZ')
clockU.value=ms*.001;flock(ms*.001);sky.position.copy(cam.position);sky.material.uniforms.late.value=mode===2?1:0
hero.position.set(x,h-.003,-y);shadow.position.set(x,h+.009,-y);shadow.rotation.x=-PI/2+Math.atan((floorAt(y+.1)-floorAt(y-.1))*5);cast.position.copy(shadow.position);cast.rotation.set(shadow.rotation.x,.67,0,'YXZ');cast.material.opacity=(1-smooth(y,-.55,1)+smooth(y,29,31))*.21*(1.-.74*bridge*sin(yaw)**2);hero.material.color.setScalar(1.-.53*(smooth(y,0,6)-smooth(y,24,30)));hero.visible=cast.visible=shadow.visible=len>.65
watchCats(ms,dt);updateTrail(ms);if(ms-paint>28||dist||orbit||gait>.01){paintCat(ms/1000,!!dist||!!window.manual,head-yaw);paint=ms}


$('place').textContent=y<0?'午门区　·　门外广场':y<30?'午门　／　城台下':y<54?'午门内　／　内金水河':y<80?'内金水桥　／　北行':'太和门前　／　广场'
window.walkState={x,y,yaw,mode,found:[...found]};reflect(ms);r.render(scene,cam);$('load').style.display='none';if(!window.manual)requestAnimationFrame(loop)}
window.trial=(commands,t)=>{window.drill=true;keys=commands;last=t-1000/24;loop(t);return view.toDataURL('image/jpeg',.935)}
window.take=(Y,X,A,H,t)=>{y=Y;x=X;yaw=A;head=0;pitch=H;steps=(y+46)/2.17;paint=-1e4;loop(t);return view.toDataURL('image/jpeg',.94)}
requestAnimationFrame(loop)}
main().catch(e=>{
 let item=$('load')
 item.textContent='这个浏览器没能打开三维故宫。'
 let a=document.createElement('a');a.href='/quick/';a.style.cssText='display:block;color:#ffda85;font-size:16px';a.textContent='先玩轻量版 →'
 item.appendChild(a)
})
