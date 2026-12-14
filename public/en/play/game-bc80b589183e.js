
const D=window.Gugong={"id": "gugong.wumen", "axes": "meters [x east,y north], Three.js (x,height,-y)", "spawn": [0, -66, 0], "roads": [[[-14.5, -42], [-14.5, -2], [-14.5, 31], [-14.5, 52], [-14.5, 82], [-14.5, 98]], [[0, -42], [0, -2], [0, 31], [0, 52], [0, 82], [0, 98]], [[14.5, -42], [14.5, -2], [14.5, 31], [14.5, 52], [14.5, 82], [14.5, 98]], [[-29, 52], [-29, 82]], [[29, 52], [29, 82]]], "walkable": [[-48, -78, 48, -0.65], [-68, 30.65, 68, 53.35], [-68, 80.65, 68, 104], [-2.21, -2, 2.21, 32], [-16.35, -2, -12.65, 32], [12.65, -2, 16.35, 32], [-3.38, 52, 3.38, 82], [11.91, 52, 17.09, 82], [-17.09, 52, -11.91, 82], [26.41, 52, 31.59, 82], [-31.59, 52, -26.41, 82]], "blocks": [], "investigate": [["stud", "Gilded studs", 1.7, 1, "A white whisker hangs from a door stud."], ["light", "Wall lamp", -1.7, 26.9, "Paw prints under the lamp lead north."], ["bridge", "Golden Water Bridge", 0, 67, "Ripples spread across the water. A meow comes from the far end of the bridge."]], "light": [["Morning", "08:00", 18, 13, 17, 16767691, 3.78], ["Afternoon", "14:00", -9, 24, 13, 16773090, 3.46], ["Dusk", "17:00", -22, 9, 8, 16750400, 3.02]]},T=THREE,$=id=>document.getElementById(id),{sin,cos,PI,abs,hypot,min,max}=Math,cl=(a,b,c)=>max(b,min(a,c)),scene=new T.Scene(),V=T.Vector3,cam=new T.PerspectiveCamera(56,1,.055,380)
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
  if(!resp.ok)throw new Error('The scene failed to load. Refresh to try again.')
  if(!window.DecompressionStream)throw new Error('Please use a recent browser for the 3D game.')
  return new Response(resp.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 }
 const archLoad=stream('/play/assets/palace-0036ca271b53.bin'),catLoad=stream('/play/assets/lions-e6287535fd19.bin')
 let maps=await Promise.all((["/play/assets/map0-9243dee4cc38.jpg", "/play/assets/map1-7fb1c17e5a9e.jpg", "/play/assets/map2-2e0fc5e01fc0.jpg", "/play/assets/map3-31c239c198b8.jpg", null, "/play/assets/map5-60967aea4b8d.jpg"]).map(async (s,i)=>{if(!s)return null;let t=await new T.TextureLoader().loadAsync(s);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(i===3||i===5)t.colorSpace=T.SRGBColorSpace;return t}))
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
 {name:'Sesame',kind:'Tuxedo cat',zone:'South Plaza',tag:'All ears',bg:'#b7d1c0',fur:'#39393c',eye:'#dbc35c',ribbon:'#b44530',story:'Two white paws tucked under a chin. As Lizi draws closer, half a face peeks out of the leaves.',clue:'Loves the crunch of dry leaves. One white paw always sticks out during naps.'},
 {name:'Cloud',kind:'White longhair',zone:'Gate Passage',tag:'The tiniest meow',bg:'#abc8d3',fur:'#fff8e7',eye:'#5cacc0',ribbon:'#19665c',story:'Three meows ring through the passage. Cloud only meowed once. The other two were echoes.',clue:'Hides from the sun. Try the last lamp inside the passage.'},
 {name:'Persimmon',kind:'Calico',zone:'Golden Water Bridges',tag:'Champion fish watcher',bg:'#efc483',fur:'#fff3de',eye:'#839747',ribbon:'#a84622',story:'Even the tip of that tail is still. Persimmon looks up when Lizi’s reflection appears in the water.',clue:'Loves running water. Try the west rail of the middle bridge.'},
 {name:'Inkbean',kind:'Golden-eyed black cat',zone:'Taihe Square',tag:'Keeper of the ball',bg:'#e6c18b',fur:'#383847',eye:'#f7bc49',ribbon:'#d04d34',story:'The bronze lion rests a paw on a silk ball. Inkbean puts a tiny paw on Lizi’s foot and holds the pose.',clue:'Two giants guard the gate. One has a cub, the other has a toy. This cat likes the one with the toy.',tips:['Inspect the bronze lion with the ball first. Look for black fur on its stone base.','Face the gate and head to the lion on the right. Walk between its base and the bronze vessel. Come close to the right edge and call softly.']},
 {name:'Ginkgo',kind:'Silver tabby',zone:'Gate Passage',tag:'One step behind',bg:'#bbd3cd',fur:'#c1bfbc',eye:'#87bc9e',ribbon:'#326f68',story:'With every step Lizi takes, a softer step follows. Lizi waits. A little silver paw slips out of the shadows in the west passage.',clue:'Someone is counting your steps. Walk through the west passage and listen past your own echo.',tips:['Head north from the West Passage entry in the journal. Which lamp is closest to the exit?','Stand still for two seconds beneath the last lamp in the west passage. Look along the right wall.']},
 {name:'Longan',kind:'Cream colorpoint',zone:'Golden Water Bridges',tag:'Collector of sunsets',bg:'#e5b3a0',fur:'#f9e3c5',eye:'#85bbd9',ribbon:'#815392',story:'Longan wakes as the last sunlight touches the rail. A brown tail hangs over the water like a brush just dipped in ink.',clue:'Loves the Golden Water River at sunset. Try the bridge beside the Imperial Bridge.',tips:['Cross the bridge just west of the central one. Near the north bank, look along the west rail.','Tap the clock at the bottom right to switch to Dusk (17:00). Walk toward the Gate of Supreme Harmony. Look left at the far end of the bridge.']}
]
const recordLight={'\u6668\u5149':'Morning','\u5348\u540e':'Afternoon','\u66ae\u8272':'Dusk'}
const number=i=>'0'+(i+1)
function portrait(i,locked=false,plain=false){
 let q=cats[i],dark='#332924',fur=locked?'#938b76':q.fur,paw=i===0||i===3||i===4?'#fffbeb':fur,ink=locked?'#938b76':dark
 const catHead='M45 76 Q41 51 46 26 Q49 17 76 39 Q102 30 127 40 Q153 16 156 28 Q161 46 155 75 C175 132 30 132 45 76Z'
 const tail=['M133 158 C176 174 167 134 177 129','M125 160 C177 169 174 139 149 145 Q129 151 158 161','M130 159 Q172 169 169 134 Q167 111 181 104','M136 153 Q180 175 170 118 Q167 100 178 96','M134 155 Q155 169 171 149 Q185 136 163 131','M137 163 Q176 172 174 144 Q177 117 161 125'][i]
 const face=i===1?'<path d="M62 78q10 -14 20 0M118 78q10 -14 20 0" stroke-width="4" fill="none"/>':[-1,1].map(s=>'<g transform="translate('+(100+s*27)+' 74)"><ellipse rx="12" ry="14" fill="'+q.eye+'"/><ellipse cy="-1" rx="6" ry="10" fill="'+dark+'"/><circle cx="-3" cy="-6" r="3.4" fill="white" stroke="none"/></g>').join('')
 return `<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${locked?'Mystery cat':q.name}">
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
 book.innerHTML='<article><button class="close" data-act="exit" aria-label="Close">×</button>'+html+'</article>'
 if(!book.open)book.showModal()
 book.querySelector('article').scrollTop=0
 book.querySelector('.close').focus({preventScroll:true})
}
function btn(a,label,main=false){return '<button data-act="'+a+'" class="'+(main?'main':'')+'">'+label+'</button>'}
function actions(...a){return '<div class="actions">'+a.join('')+'</div>'}
function headerText(text,title,amount){return '<div class="head"><div><span class="tiny">'+text+'</span><h1>'+title+'</h1></div><strong>'+amount+'</strong></div>'}
const nick=['In the leaves','By the lamp','By the water','By the lion','In the echoes','At dusk']
const profiles=[
 ['Leaping out of leaf piles','Two snowy front paws','The rustle of leaves'],
 ['Napping in a quiet corner','Tiny pink ears','Sun-warmed paving stones'],
 ['Counting fish','Orange and black forehead patches','Rings on the water'],
 ['Posing like the bronze lion','A white crescent on the chest','Chasing a little ball'],
 ['Following shadows','Three silver stripes on the brow','A breeze through the gate'],
 ['Watching the last rays of sun','Blue eyes and a cocoa nose','Bridge rails at dusk']
]
const marks=['Explore','Listen','Look','Inspect','Wait','Timing']
const completePart=n=>[0,1,2].every(i=>found.has(i+n))
function album(){
 let deck=cats.map((q,i)=>{
  let ok=found.has(i)
  return '<button class="kit '+(ok?'collected':'pending')+'" data-act="card:'+i+'" style="--sheet:'+(ok?q.bg:'#e4ddcf')+'">'+
   '<div class="paint">'+portrait(i,!ok)+'<span class="plateId">'+number(i)+'</span>'+(ok?'<span class="seal">✓</span>':'')+'</div>'+
   '<div class="kitBody"><small>'+q.zone+'</small><h2>'+(ok?q.name:nick[i])+'</h2><span>'+(ok?q.kind:marks[i]+'  ·  See clue')+'</span></div></button>'
 }).join('')
 let count=found.size
 let seal=(ok,t)=>'<span class="imprint '+(ok?'stamped':'')+'">'+t+'</span>'
 panel('<div class="foldHead"><div><span class="tiny">Palace Cats  / Vol. 1</span><h1>Cat Album</h1></div><div class="seals">'+seal(completePart(0),'Gate<br>Seal')+seal(completePart(3),'Trail<br>Seal')+'</div></div>'+
 '<div class="ribbon"><span>Found <b>'+count+'</b> / '+cats.length+'</span><div>'+cats.map((q,i)=>'<i class="'+(found.has(i)?'known':'')+'"></i>').join('')+'</div><small>'+(count===cats.length?'All six cats and both seals!':completePart(0)?'Cats still hiding • 3'.replace('3',['0','1','2','3'][6-count]):'Tap a silhouette for a clue')+'</small></div>'+
 '<div class="catDeck">'+deck+'</div><div class="albumFoot"><small>'+(memory?'Saved in this browser':'Storage is off. Progress lasts for this visit only.')+'</small>'+btn('exit','Keep exploring',true)+'</div>')
 book.classList.add('albumView')
 const nav=document.createElement('a');nav.href='/en/';nav.style.cssText='color:#7e4e28;font:12px var(--font);white-space:nowrap';nav.textContent='Home & share'
 let bar=book.querySelector('.albumFoot')
 bar.insertBefore(nav,bar.lastElementChild)
 if(innerWidth<510)bar.querySelector('small').textContent=memory?'Saved here':'This visit only'

}
function card(i,newly=false){
 let q=cats[i],ok=found.has(i),p=lair(i),pr=profiles[i],note=records.cats[i]
 let media='<div class="portraitPanel" style="--sheet:'+(ok?q.bg:'#dad3c2')+'"><span class="plateId">Palace Cats / '+number(i)+'</span>'+portrait(i,!ok)+'<b>'+q.zone+' · '+marks[i]+'</b></div>'
 let title=ok?q.name:nick[i]
 let award=ok&&newly?(found.size===cats.length?'All six cats and both seals!':i<3&&completePart(0)?'Meridian seal earned':i>=3&&completePart(3)?'Trail seal earned':'New friend · Added to your album'):''
 let detail=ok?'<span class="tiny">'+(award||q.tag)+'</span><h1>'+title+'<small>'+q.kind+'</small></h1><p>'+q.story+'</p><dl>'+
 [['Look for',pr[1]],['Loves',pr[2]],['Habit',pr[0]],['Found at',p.name]].map(([key,val])=>'<div><dt>'+key+'</dt><dd>'+val+'</dd></div>').join('')+'</dl>'+
 '<div class="metDate">First met '+note.date+' · '+(recordLight[note.light]||note.light)+'</div>'+learn(i<3?p.id:p.fact):
 '<span class="tiny">Still hiding · '+(i>=3?'Secret trail':'Clue')+'</span><h1>'+title+'</h1><p>'+q.clue+'</p>'+
 (q.tips||[]).map((hint,j)=>'<details class="fieldNote"><summary>'+(j?'Show me the exact steps':'Another hint')+'</summary><p>'+hint+'</p></details>').join('')+
 '<div class="metDate">'+(i>=3?'Watch the top of the screen for signs of a cat.':'Tap a marker or press E to inspect.')+'</div>'
 panel('<div class="catSpread">'+media+'<div class="catStory">'+detail+
 actions(btn('album','Cat Album'),ok?btn('exit','Keep exploring',true):btn('search:'+i,'Search nearby',true))+'</div></div>')
 book.classList.add('encounter')
}
const areas=[
 ['Meridian Gate',270,552,'Start at Meridian Gate. Cross the Golden Water Bridges to the Gate of Supreme Harmony.'],
 ['Gate of Supreme Harmony',270,469,'This gate faces south across the Inner Golden Water River toward Meridian Gate.'],
 ['Hall of Supreme Harmony',270,397,'The first of the three great halls of the Outer Court.'],
 ['Hall of Central Harmony',270,347,'A square hall between the halls of Supreme Harmony and Preserving Harmony.'],
 ['Hall of Preserving Harmony',270,297,'The northernmost of the three great halls.'],
 ['Gate of Heavenly Purity',270,245,'Pass through this gate to enter the Inner Court.'],
 ['Palace of Heavenly Purity',270,197,'The southernmost of the three main palaces in the Inner Court.'],
 ['Hall of Union',270,151,'Between the palaces of Heavenly Purity and Earthly Tranquility.'],
 ['Palace of Earthly Tranquility',270,108,'The Imperial Garden lies just to the north.'],
 ['Imperial Garden',270,65,'The garden at the northern end of the palace.'],
 ['Gate of Divine Prowess',270,21,'The north gate of the Forbidden City.'],
 ['Six Western Palaces',153,124,'Six courtyards west of the central palaces.'],
 ['Hall of Mental Cultivation',153,200,'A residence south of the Six Western Palaces.'],
 ['Palace of Compassion and Tranquility',88,261,'A palace in the western Inner Court.'],
 ['Palace of Longevity and Good Health',81,193,'A courtyard west of the Palace of Compassion and Tranquility.'],
 ['Hall of Martial Valor',131,452,'Built beside the river in the western Outer Court.'],
 ['West Glorious Gate',47,377,'The west gate of the Forbidden City.'],
 ['Six Eastern Palaces',379,115,'Six courtyards east of the central palaces.'],
 ['Cangzhen Gate',460,174,'A passage from East Alley to the Six Eastern Palaces.'],
 ['Palace of Tranquil Longevity',469,111,'On the far eastern side of the Forbidden City.'],
 ['Nine-Dragon Screen',460,233,'A glazed screen at the south end of the Palace of Tranquil Longevity.'],
 ['Hall of Ancestral Worship',389,291,'A hall on the eastern side of the Inner Court.'],
 ['Hall of Literary Brilliance',407,451,'This eastern hall faces its western counterpart, the Hall of Martial Valor.'],
 ['East Glorious Gate',493,377,'The east gate of the Forbidden City.'],
 ['Corner Tower',467,555,'Towers mark the corners of the palace walls. This one stands in the southeast.'],
 ['Palace of Prolonging Happiness',378,174,'One of the Six Eastern Palaces.']
]
function chart(){
 let a='<svg id="atlas" viewBox="0 0 540 606" xmlns="http://www.w3.org/2000/svg" aria-label="Map of the Forbidden City, north at the top">'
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
 for(let [n,x,y] of areas.slice(1,11))a+=palace(x,y-8,n==='Hall of Supreme Harmony'?130:102,23)
 for(let x of [38,502])for(let y of [39,565])a+=palace(x,y-6,35,17)
 a+=path('M35 297 Q96 324 94 452 Q97 505 178 497 T338 499 T504 453','#c7b58c',16)
 a+=path('M35 297 Q96 324 94 452 Q97 505 178 497 T338 499 T504 453','#9bb9b4',12)
 for(let x of [230,250,270,290,310])a+=rect(x-4,x<270?481:483,8,27,'#fff7dd','#ae9777')
 a+=path('M198 561v-31h144v31','#ad5837',10)+path('M198 561v-31h144v31','#e6a547',3)
 a+='<text x="64" y="100" fill="#76694e" font-size="16" text-anchor="middle">N</text>'+path('M64 51L55 81L64 74L73 81Z','#83633d',1,'#83633d')
 for(let [i,[n,x,y]] of areas.entries()){
 const labels=['Meridian Gate','Taihe Gate','Taihe Hall','Zhonghe','Baohe','Qianqing Gate','Qianqing','Jiaotai','Kunning','Garden','Shenwu','West Six','Yangxin','Cining','Shoukang','Wuying','West','East Six','Cangzhen','Ningshou','Nine Dragons','Fengxian','Wenhua','East','Tower','Yanxi']
 let tag=labels[i],w=i?Math.max(60,tag.length*7.1+24):133
 if(i===14)x=58
 if(i===19)x=475
 if(i===18)x=465
 a+=`<g role="button" data-act="region:${i}" aria-label="${n}, ${i?'Locked':'Open'}" tabindex="0" transform="translate(${x} ${y})">`+rect(-w/2,-14,w,28,i?'#efe7d3':'#a63524',i?'#b5a382':'#edb653',6)
 if(i)a+=path('M'+(-w/2+8)+' -1v-3a3.3 3.3 0 0 1 6.6 0v3','#8c816b',1.6)+rect(-w/2+6,-1,10.5,8,'#998b6e','none',1)
 a+=`<text x="${i?7:0}" y="5.4" fill="${i?'#625b4b':'#fff7db'}" font-family="Microsoft YaHei" font-weight="${i?400:700}" text-anchor="middle" font-size="${i?12:15}">${i?tag:'✦ Meridian Gate'}</text></g>`
 }
 return a+'</svg>'
}
function atlas(){
 panel(headerText('The Forbidden City','Palace Map','Open 1 / '+areas.length)+'<div class="layout">'+chart()+'<div class="aside"><section id="region"></section><hr><h3>Travel from Meridian Gate</h3><p>Pick a stop to travel there.</p><div class="zones">'+[...cats.slice(0,3),{zone:"Taihe Square"}].map((q,i)=>'<button data-act="zone:'+i+'">'+q.zone+'<small>'+(['South Plaza','Gate Passage','Golden Water Bridges','Taihe Square'].map((n,j)=>{let a=cats.map((_,k)=>k).filter(k=>[0,1,2,3,1,2][k]===j);return 'Cats '+a.filter(k=>found.has(k)).length+' / '+a.length})[i])+'</small></button>').join('')+'</div><div class="mini">North is up · Schematic map<br>Red marks the open area. Gray areas are still locked.</div></div></div>')
 region(0)
}
function region(i){
 const [n,u,v,desc]=areas[i]
 book.querySelectorAll('#atlas [role=button]').forEach((g,j)=>g.classList.toggle('chosen',i===j))
 $('region').innerHTML='<span class="tiny">'+(i?'Locked · Coming soon':'Open · Current area')+'</span><h2>'+n+'</h2><p>'+desc+'</p>'+(i?btn('region:0','Back to Meridian Gate',true):btn('exit','Resume · Found '+found.size+' / '+cats.length,true))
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
 wrap.appendChild(canvas);canvas.style.touchAction='none';canvas.setAttribute('aria-label','Drag or use the arrow keys to rotate the lion');canvas.tabIndex=0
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
 $('mag').onclick=()=>{zoom=zoom===1?.665:1;$('mag').textContent=zoom===1?'Zoom in':'Zoom out';paint()}
 const ro=new ResizeObserver(()=>{if(!wrap.isConnected)ro.disconnect();else paint()});ro.observe(wrap)
 paint()
}


const plates={"gate": "/play/assets/gate-f660ad4d2e8b.jpg", "arch": "/play/assets/arch-ce579260aa59.jpg", "bridge": "/play/assets/bridge-14d4be329be3.jpg", "tile": "/play/assets/tile-9fbedb6dfbab.jpg", "tai": "/play/assets/tai-e1b0b49180b8.jpg", "stud": "/play/assets/stud-9aad30c66e32.jpg", "color": "/play/assets/color-5c9d1b7db856.jpg", "approach": "/play/assets/approach-3047c3197cc7.jpg", "path": "/play/assets/path-619e1f1c8e1d.jpg"}
const facts=[["The Imperial Way", "Where do the paving stones lead?", "Follow a seam in the paving with your eyes, then look up at the central arch. Both point the same way.", "A line through the palace", "Stand in the middle. The tower of Meridian Gate, the Imperial Bridge and the Gate of Supreme Harmony line up on a single axis. Matching buildings on either side frame the route.", "Who walked where?", "During the Ming and Qing dynasties, court rules assigned different entrances to the emperor, officials and the imperial family. The road under your feet gave visitors a clue about where to go.", "0", "gate"], ["A pile of leaves", "Three doors or five?", "Follow the scattered leaves out toward the wings of Meridian Gate. Two more passages are hiding from view.", "Hidden in plain sight", "There are three openings in the central wall and a side passage in each wing. From the south, the wings block your view. Walk through and turn around to see all five exits.", "Doors for special occasions", "The side passages usually stayed closed. They opened for large ceremonies. An old saying sums up the trick of perspective as “three in sight, five in all.”", "0", "gate"], ["Joints in the paving", "How do you lay a level path?", "One straight seam can tell you more about a mason’s skill than a whole slab of stone.", "Setting the edges", "Masons marked the edges and height of the path, then dressed the face and sides of each stone. Even a slightly raised corner would leave a step at the joint.", "Grain or seam?", "Natural veins twist and branch. The cut edges must meet in a straight line. This game models traditional paving techniques, with simulated veins and wear.", "8", "path"], ["Gilded door studs", "Where does the gold come from?", "The gold is only on the surface. The rounded head underneath is usually copper or a copper alloy.", "Casting a dome", "A craftsperson made a mold in the shape of the stud and poured molten metal inside. Once it cooled, they trimmed the seams and rough edges and smoothed the surface.", "A skin of gold", "Traditional gilding used a mixture of gold and mercury to leave gold on the metal. Polishing brought out a bright shine on the curve. Mercury is toxic. Conservators today follow specialized safety procedures.", "3", "stud"], ["The west lamp", "Where does the arch begin?", "Follow the light up the wall. Can you see where the straight sides of the passage start to curve?", "The springing line", "Builders call the level where an arch begins to rise its springing line. The arch carries weight down and outward. The thick walls on either side resist that outward push.", "Layers of time", "Meridian Gate was completed in 1420 during the Ming dynasty. The six-sided lamp in this game helps you see the arch. Its design is an illustration, so it tells us little about lighting in 1420.", "0", "arch"], ["Beneath the last lamp", "Why is the gate so deep?", "The distance you walk through this passage gives you a feel for the depth of the massive platform above.", "Stone below, timber above", "A heavy masonry platform carries the wooden gate tower. The route through the gate runs right through the foot of that platform.", "Look up", "Brick and stone resist compression well. Each brick in the curved arch presses on its neighbors, carrying the load down to either side. The base of each wall bears much of that weight.", "0", "arch"], ["The bridge post", "Which parts make up a railing?", "Start at the end of the bridge. The upright stone posts are called wangzhu. A carved panel fills the space between each pair.", "Built in pieces", "Masons worked out the size of every post and panel before carving the decoration. The posts set the spacing, and the panels closed the gaps along both sides of the bridge.", "Look at the top", "The top of each post is a finial. Compare the finials on the middle bridge with those on the neighboring bridges. Can you spot two different patterns?", "1", "bridge"], ["The west rail", "How does a pattern rise from stone?", "Look along the railing in slanting light. An edge only a few millimeters deep can cast a sharp shadow.", "Carving in relief", "A mason traced the design and cut away the stone around it. The pattern now stands proud of the background, still joined to the same piece of stone.", "Carving right through", "If you can see the river through the gaps in a design, you are looking at openwork. The narrowest parts can snap, so the carver must plan where the stone needs to stay connected.", "1", "bridge"], ["The north bank", "Why build five bridges side by side?", "Turn back toward the river. Notice how the arches, gates and open square guide people through the palace.", "Five bridges, one river", "These five white marble arches are the Inner Golden Water Bridges. They carry traffic north and south across a river that curves like a bow in front of the gate.", "The bridge in the middle", "The Imperial Bridge lies on the central axis. Look at its width and the decoration on its posts. Even a visitor unfamiliar with court rules could tell which route held special importance.", "1", "bridge"], ["The middle lamp", "What held up a half-built arch?", "Until the arch closed at the top, its bricks needed temporary support.", "A wooden curve", "Builders set up a wooden frame that followed the underside of the finished arch. This support is called centering. They laid bricks from both sides to keep the pressure balanced.", "Closing the arch", "After the final gap closed and the mortar gained strength, builders gradually took the frame away. This is a general principle of arch construction. The lamp marks a good spot to look up.", "0", "arch"], ["Studs on the west door", "Why are the studs in a grid?", "Choose one door leaf. Count the rows across it, then count down the columns.", "From fastener to ornament", "Nails held wooden planks to the crosspieces behind them. Over time the exposed heads became decoration, arranged in carefully spaced rows.", "Count one leaf at a time", "Nine rows of nine make 81 studs on this leaf. Nine had a special place in imperial ritual. Other gates can have different numbers, so keep counting as you explore.", "3", "stud"], ["The east rail", "Which posts were fit for an emperor?", "Look toward the next bridge. Can you find a stone finial shaped like a curling flame?", "Clouds on the Imperial Bridge", "Dragons and phoenixes emerge from clouds on the central bridge posts. The carver had to wrap each design around a curved surface and keep it legible from several angles.", "Spirals on the other four", "Each finial on the side bridges has 24 twisting grooves. They give the stone a flame-like outline. A change in the direction of the cuts changes how the same marble catches light.", "1", "bridge"], ["The Meridian Gate plaque", "Why the name Five Phoenix Tower?", "Start with the tallest tower. Follow the walls on both sides to find four smaller pavilions.", "A pair of wings", "Nine bays span the front of the central tower. The two wings project south, with square pavilions at their ends. The four pavilions and the central tower give the skyline its rhythm.", "A bird in flight", "The arrangement called to mind the Vermilion Bird spreading its wings, earning the complex its poetic nickname. The plaque beneath the eaves marks the center of the main tower.", "0", "approach"], ["The west passage", "Who could use the central arch?", "For a few people, the chance to leave by the middle gate came just once in a lifetime.", "Three routes", "The emperor usually used the central opening. Civil and military officials took the east passage, imperial princes the west. At an imperial wedding the empress could enter through the middle in her sedan chair.", "An exceptional exit", "After the palace examination results were announced, the three highest-ranking candidates could leave through the central passage. The direction mattered. One honor was an entrance, the other an exit.", "0", "approach"], ["The calendar ceremony", "Pick up next year’s calendar", "Imagine waiting for an imperial announcement to learn which day the new year would begin.", "The first day of the month", "On the first day of the tenth lunar month, the Ming and Qing courts held a ceremony at Meridian Gate to issue the calendar for the coming year. It was called banshuo.", "Why a ceremony?", "The calendar set out lunar months and seasonal markers. It gave officials and households across the empire a shared timetable for work, festivals and everyday life.", "0", "gate"], ["The north arch", "What happened at Meridian Gate?", "A famous line in traditional opera sends a prisoner out through Meridian Gate for execution. Stage drama can give a misleading picture of this place.", "What the records say", "Ming records describe officials being punished by beating at the gate. That punishment, called court flogging, is distinct from the execution scene familiar from opera.", "A ceremonial gateway", "Victorious armies sometimes presented captives here. The calendar ceremony and court rituals also drew crowds. The gate was a stage for many kinds of imperial business.", "0", "arch"], ["The Duanhong stone lion", "A scratch behind the ear?", "One paw touches the cheek, the other rests on the belly. Rotate the lion. Can you see through the space beneath the elbow?", "Finding a pose in a block", "A carver chose the stone, marked guide lines and roughed out the pose with hammer and chisel. Enough stone had to remain for the head, shoulders and elbows before the gaps could be opened up. A figure you can study from all sides is carved in the round.", "Giving stone a smile", "The forehead and nose project above deep eye sockets. A sliver of shadow suggests a smile. Look below the lion for lotus petals and a ring of carved beads. Together they form the top of a bridge post.", "2", "stone"], ["The east bronze lion", "How can you tell which lion is male?", "Face the Gate of Supreme Harmony. The male lion on your right rests his right front paw on a ball wrapped in patterned bands.", "Casting curls in bronze", "The lions date to the Ming dynasty. Founders shaped a model and made a hollow mold. Molten bronze took the form of the mold as it cooled. They then cleaned and finished the surface. Exactly how the parts were cast requires closer study.", "Look for the little bell", "Light picks out the bands on the ball, the bell under the collar and the loops of the mane. The lions are ungilded, so you can see both the bronze and the green patina that formed on its surface.", "4", "bronze"], ["The west bronze lion", "Who is under that enormous paw?", "Turn the model to face you. Follow the lioness’s left front leg down. A tiny face peeps out from the curls.", "Meet the cub", "A cub nestles under the paw of the western lioness. Across the steps, the male lion has a ball. The bases mirror one another, but each sculpture tells its own story.", "Bronze and stone", "Casting gives a bronze lion its shape inside a mold. A stone carver removes material from a solid block. Rotate the sculpture to see the gaps between cub, claws and bell.", "4", "bronze"], ["Gate of Supreme Harmony", "Why hold court at a gate?", "This gate was known as Fengtian and later Huangji during the Ming dynasty. Some of the most important business of the empire took place here.", "A porch becomes a court", "Ming emperors received officials, heard reports and gave orders at the gate. The square gave officials room to stand in rows according to rank.", "An amnesty in 1644", "In 1644, after the Qing court made Beijing its capital, the Shunzhi Emperor proclaimed a general amnesty here. Even the changing name of the gate tells a story about the change of dynasty.", "5", "tai"], ["The bronze ding", "What is that vessel by the steps?", "Look down from the lions toward the covered bronze vessels beside the steps.", "From cooking to ceremony", "A ding was originally used to cook food. It later took on ceremonial roles. The four bronze vessels on display here, like the lions, were cast in the Ming dynasty.", "Read the silhouette", "Look for the lid, the curved belly and the supports below. Casting allowed raised designs to follow the curve of the body. The game simplifies the decoration and the feet.", "5", "tai"], ["The steps of Taihe Gate", "How did fire change this gateway?", "Compare the gate with the bronze lions in front of it. They belong to different chapters in the history of this courtyard.", "Fire from the west", "In the fourteenth year of the Guangxu reign, a fire at Zhendu Gate to the west spread to the Gate of Supreme Harmony and Zhaode Gate. All three were rebuilt the next year.", "Which came first?", "The present gate is a Qing reconstruction. The two lions in front of it were cast under the Ming. Neighbors in one courtyard can be centuries apart in age.", "5", "tai"], ["Painted beams", "Why do the gold lines stand out?", "Look for gold against the blue and green. From the side you may spot a fine shadow along the edge of a line.", "Reading a painted beam", "In the imperial style known as hexi, a long central panel is flanked by two side fields and bands near the ends of the beam. Sweeping curves divide the sections so the pattern reads from afar.", "Raising a line", "Painters squeezed a thick paste along the outlines of a design. Once the raised lines dried, they could apply gold leaf. The blue and green ground makes the gold especially vivid.", "5", "color"], ["Yellow glazed tiles", "Why fire a roof tile twice?", "A thin glaze gives each tile its yellow color. Think of it as a piece of pottery that keeps the palace dry.", "Shaping and first firing", "Workers crushed and sifted the raw material, then kneaded it with water. They could shape simple tiles on a wheel and press intricate end patterns into molds. After drying, the first firing hardened the clay into a porous ceramic body called biscuit.", "The glaze firing", "Workers coated that body with glaze and fired it again at a lower temperature. The glaze melted, then cooled into a thin glassy skin. Follow the streaks of light across the roof to see how each curve reflects the sky.", "6", "tile"], ["End caps and drip tiles", "Why do circles alternate with points?", "Look down the roof. Rows of channels lead water to the eaves. From below you can see a pattern of round caps and pointed tips.", "Two tiles share the work", "Curved pan tiles lie hollow side up and overlap to make a channel. A semicircular cover tile sits over the joint between two channels to keep rain out.", "At the edge", "The round cap seals the end of a cover tile and carries a stamped design. The pan tile projects farther out. Its pointed drip sends water clear of the timber below.", "6", "tile"]]
const authority=[
 ['Palace Museum · Meridian Gate','https://www.dpm.org.cn/explore/building/236454.html'],
 ['Palace Museum · Bridges','https://www.dpm.org.cn/architectural_art/246281.html'],
 ['Palace Museum · Duanhong Bridge','https://www.dpm.org.cn/explore/building/236575.html'],
 ['Conservation · Gilding','https://www.cactch.org.cn/webfile/upload/2021/02-10/23-47-370109683160402.pdf'],
 ['Palace Museum · Bronze lions','https://www.dpm.org.cn/Uploads/pdf/1602/T00093_00.pdf'],
 ['Palace Museum · Taihe Gate','https://www.dpm.org.cn/explore/building/236439.html'],
 ['Palace Museum · Glazed tiles','https://img.dpm.org.cn/Uploads/File/2020/02/20/u5e4df572eaf6a.pdf'],
 ['Visit Beijing · Glazing','https://www.visitbeijing.com.cn/article/47QsmcDCVDD'],
 ['Visit Beijing · Stone carving','https://www.visitbeijing.com.cn/article/47QkJ1YgC1L'],
 ['Palace Museum · Archaeology','https://www.dpm.org.cn/Uploads/File/2020/05/18/u5ec243f489c6f.pdf#page=7'],
 ['Palace Museum · Fengtian Gate','https://www.dpm.org.cn/Uploads/File/2020/10/23/u5f9254d1598ec.pdf'],
 ['Beijing Parks · Lion pedestals','https://yllhj.beijing.gov.cn/ztxx/lhysh/sh/202412/t20241207_3959265.shtml'],
 ['Palace Museum Journal · Carved rails','https://www.dpm.org.cn/Uploads/File/pdf/67/ae/92/67ae92f4b593b10e8175cef2bdfabfde.pdf']
]
const vicinity=i=>i===16?'Duanhong Bridge · Comparison':i>22?'North eaves':(i>=17?'Taihe Square':i===15?'North side of Meridian Gate':i>=12||i<3?'South Plaza':i<6||i===9||i===10?'Gate Passage':'Golden Water Bridges')
function learn(i){return '<button class="moreFact" data-act="read:'+i+'">Craft Journal · '+facts[i][1]+' ↗</button>'}
function roofInfo(i=23){readEntry(i)}
const extraNotes={
 16:['The bridge has a secret too','Duanhong Bridge lies east of the Hall of Martial Valor. The single-arch bridge is about 18.7 metres long. Scholars still debate whether it dates to the Yuan or early Ming. The bridge got its current name much later, so the name alone cannot tell us the age of this lion.'],
 17:['Look at the pedestal','A bronze plinth with hanging ornaments rests on a stone base. Lotus petals frame a narrow waist, a form known as a Sumeru pedestal. The game simplifies the ribbons and dragons.'],
 18:['Try another angle','Turn the lion sideways. Shadows between the curls and paws give the bronze depth. Which catches more light, the edge of the metal plinth or the stone lotus petals below?'],
 23:['How hot did the kilns get?','In one Beijing tradition, the first firing reached about 1,100 to 1,200°C. The glaze firing reached about 660 to 990°C. The first firing hardened the clay. The second melted the glaze. Temperatures varied with each kiln and recipe.'],
 24:['Follow a raindrop?','Pick a channel between two rows of rounded tiles. Water runs down the curved pan tiles to a pointed drip at the edge. The round end caps beside it leave room for a design.'],
 19:['When did the gate get its name?','It opened in 1420 as Fengtian Gate. It became Huangji Gate in 1562 and took its current name in 1645, a year after the Shunzhi Emperor proclaimed an amnesty here.'],
 12:['How do you count nine bays?','Each space between two adjacent columns is a bay. Start with the middle one and count four on each side.'],
 20:['Which was cast first?','The Palace Museum dates both lions and all four bronze vessels to the Ming dynasty. A green or brown surface alone cannot tell us which was cast first.']
}
function moreInBook(i){
 let pair=extraNotes[i]
 return pair?'<details class="fieldNote"><summary>'+pair[0]+'</summary><p>'+pair[1]+'</p></details>':''
}
function readEntry(i,actual=false){
 let [topic,q,lead,h1,p1,h2,p2,ref,asset]=facts[i],j=[17,18,16].indexOf(i)
 let src=[+ref,...({16:[9,8],23:[7],24:[7],17:[5,11],18:[5,11],8:[10],11:[12],6:[12]})[i]||[]]
 let cat=i<12&&spots[i].cat!=null
 let note=i===16?'The original stands on Duanhong Bridge, east of the Hall of Martial Valor. Compare it with the posts here.':i<12&&actual&&!cat?'No cat here · '+spots[i].text:cat&&found.has(spots[i].cat)?'First sighting · '+cats[spots[i].cat].name:''
 if(i===17&&actual&&!found.has(3))note='Clue · Black fur clings to the far edge of the stone base. Go around to the right, past the ball.'
 if(i===13&&actual&&!found.has(4))note='Clue · Footsteps by the lamp at the north end. Walk over and stand still.'
 if(i===11&&actual&&!found.has(5))note='Clue · Paw prints on the next bridge west. Come back at dusk.'
 let next={16:17,17:18,18:16,23:24,24:23,7:16,6:16,8:16,11:16,19:21,21:22,22:19,3:10,10:3,12:14,14:13,13:15,15:12}[i]
 let foot=i>22?btn('read:'+next,next===24?'How rain drains':'How tiles are fired'):next!=null?btn('read:'+next,facts[next][0]+' →'):btn('journal','All notes')
 let main=actual||i>22||high?btn('exit',high?'Back to the roof':'Keep exploring',true):btn('visit:'+i,i===16?'Visit the bridge':'Go there',true)
 let media=j<0?'<img src="'+plates[asset]+'"><span class="caption">Reconstruction / '+({gate:'Meridian Gate tower',path:'Imperial Way',color:'Painted beams',approach:'South Plaza',bridge:'Golden Water Bridges',arch:'Gate passage',stud:'Door studs',tile:'Eave tiles',tai:'Gate of Supreme Harmony',bronze:'Taihe Square'})[asset]+'</span>':'<div id="turntable"></div><button id="mag">Zoom in</button><span class="caption">Drag to rotate · Reconstruction</span>'
 panel('<div class="exhibit"><div class="plate '+(j>=0?'sculpt':asset)+'">'+media+'<span class="plateno">Note / '+String(i+1).padStart(2,'0')+'</span></div><div class="reading"><div class="paper"><span class="tiny">'+vicinity(i)+'</span><h1>'+topic+'</h1>'+(note?'<div class="memo">'+note+'</div>':'')+'<h2>'+q+'</h2><p>'+lead+'</p><h3>'+h1+'</h3><p>'+p1+'</p><h3>'+h2+'</h3><p>'+p2+'</p>'+moreInBook(i)+'<div class="cite">'+src.map(k=>'<a rel="noopener" target="_blank" href="'+authority[k][1]+'">'+authority[k][0]+' ↗</a>').join('')+'</div></div>'+actions(foot,main)+'</div></div>')
 book.classList.add('exhibitMode')
 let sub=book.querySelector('.fieldNote')
 if(sub)sub.ontoggle=()=>{if(sub.open){let pane=innerWidth<=720?book.querySelector('article'):book.querySelector('.paper');pane.scrollTo({top:pane.scrollHeight,behavior:'smooth'})}}
 if(j>=0)displaySculpture(j)
}
function journal(){
 let rows=[['Gates & ritual',[12,14,13,15,0,1,2]],['Stone & metal',[3,10,4,5,9]],['Bridges & carving',[16,6,7,8,11]],['Taihe Square',[17,18,19,20,21,22]],['Yellow glazed tiles',[23,24]]]
 panel(headerText('Meridian Gate area / Palace crafts & history','Craft Journal','Inspected '+seen.size+' / '+spots.length)+'<p>Pick a landmark to read its story or visit it. To add a cat to your album, find it in the palace.</p>'+rows.map(([title,ids])=>'<section class="chapter"><h3>'+title+'</h3><div>'+ids.map(i=>'<button data-act="read:'+i+'">'+(seen.has(i)?'✓ ':'')+facts[i][0]+'</button>').join('')+'</div></section>').join('')+actions(btn('exit','Back to game',true)))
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
viewDetail.id='viewDetail';viewDetail.textContent='See the tiles';document.body.appendChild(viewDetail)
let nearTiles=false
viewDetail.onclick=()=>{if(!nearTiles)flight=1;nearTiles=!nearTiles;viewDetail.textContent=nearTiles?'View the gate':'See the tiles'}
let high=false,flight=0,tiles=new T.Group()
scene.add(tiles);
let glint=new T.DirectionalLight(0xffefd9,1.65)
glint.position.set(-7,6,2);tiles.add(glint);glint.intensity=1.57
tiles.visible=false
function perch(on){
 if(book.open)book.close()
 nearTiles=false;viewDetail.textContent="See the tiles";pause();high=on;tiles.visible=on;flight=0;drag=null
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
 $('place').textContent='Meridian Gate · North eaves';$('hint').textContent=u<1?'Lizi leaps onto the roof…':'Tap a tile to explore the glaze'
 if(nearTiles){
 cam.position.set(-2.44+X,22.29,-32.34);cam.lookAt(X+(cam.aspect<1?-.24:.2),21.42,-30.21)
 $('place').textContent='North eaves · Tile ends';$('hint').textContent='Tap a tile to read its story'
}
r.render(scene,cam);requestAnimationFrame(loop)
}

const spots=[
 ['Imperial Way',-2.15,-58,.04,0,'leaf','Black and white hairs cling to the stone.'],
 ['Leaf pile',3.32,-50,.08,0,'leaf','Two bright eyes peek through the yellow leaves.',0],
 ['Stone joint',-1.83,-39,.06,0,'leaf','A yellow leaf is stuck in the gap. Look back at the leaf pile to the east.'],
 ['Gilded studs',2.54,1.25,1.8,1,'door','Lizi sees a face in the polished stud. A purr echoes from deep inside the passage.'],
 ['West lamp',-2.57,6.2,3.51,1,'lamp','Warm light, nothing more. A tuft of white fur lies below the lamp at the far end.'],
 ['Lamp corner',2.52,27.4,.26,1,'corner','A ball of white fur curls up below the last lamp.',1],
 ['Bridge post',3.91,54,1.24,2,'post','Damp paw prints lead to the other side of the bridge.'],
 ['West rail',-3.86,66,.87,2,'rail','A patchy tail sways with the river just inside the rail.',2],
 ['North bank',2.92,84,.07,2,'leaf','A single fish scale. Go back onto the bridge and look west.'],
 ['Middle lamp',2.57,16.8,3.51,1,'lamp','A little dust on the shade. Head north to the corner under the last lamp.'],
 ['West studs',-2.54,1.25,1.8,1,'door','No cat behind the door. Something white stirs at the far end.'],
 ['East rail',3.86,66,.87,2,'rail','The stone feels warm. A tail twitches by the opposite rail.']
,
 ['Gate plaque',0,1.2,23.6,0,'high',''],
 ['West passage',-14.5,0,3.6,0,'site',''],
 ['Calendar rite',5.8,-26,.36,0,'site',''],
 ['North arch',0,30,5,1,'site',''],
 ['Stone lion',-4.25,79,1.29,2,'site',''],
 ['East lion',12.2,105.5,3.31,3,'lion',''],
 ['West lion',-12.2,105.5,3.31,3,'lion',''],
 ['Gate of Supreme Harmony',0,122.8,11.8,3,'high',''],
 ['Bronze vessel',3.6,104.8,1.29,3,'site',''],
 ['Gate steps',0,105.7,.65,3,'site',''],
 ['Painted beams',10,123.8,10.33,3,'high','']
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
 let b=document.createElement('button');b.dataset.spot=p.id;b.hidden=true;b.setAttribute('aria-label','Inspect'+p.name);b.onclick=()=>{b.blur();inspectSpot(p)};clueLayer.append(b);p.el=b
 if(found.has(p.cat))friend(p)
}
r.shadowMap.needsUpdate=true
const secret=[
 {cat:3,X:14.1,Y:104.1,name:'East lion · Edge of the base',base:[12.2,97],pos:[14.18,103.42],fact:17},
 {cat:4,X:-12.40,Y:26.34,name:'West passage · North lamp',base:[-14.5,12],pos:[-13.2,26.65],fact:13},
 {cat:5,X:-16.45,Y:77.38,name:'West of the Imperial Bridge · North rail',base:[-14.5,63],pos:[-15.97,77.21],fact:11}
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
 records.cats[i]={date:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),light:['\u6668\u5149','\u5348\u540e','\u66ae\u8272'][mode]}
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
   if(!seen.has(17))label='Black fur! Inspect the lion with the ball first.'
   else if(x<14.95||d>4.5)label=d<7?(x<14.95?'Take two more steps to the right, past the ball.':'Almost there. A little closer…'):'A tiny bell rings near the lion.'
   else live=true
  }
  if(i===4){
   if(y<9||y>31||x< -17||x> -12)continue
   if(d>4.15)label='Footsteps, half a beat behind Lizi.'
   else if(drive>.1||dest){waiting=0;label='Shy paws. Stand still for a moment.'}
   else{waiting+=dt;live=waiting>1.55;if(!live)label=waiting<.65?'Shh… stay still…':waiting<1.15?'An ear just twitched…':'A little closer…'}
  }
  if(i===5){
   if(abs(x+14.5)>2.75||y>82)continue
   if(mode!==2)label='Paw prints by the rail. Come back at dusk.'
   else if(d>4.4)label='A tail peeks out by the west rail ahead.'
   else live=true
  }
  if(live){
   show=p;label='A little face peeks out!'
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
 $('trail').textContent=(found.size===cats.length?'All found 6/6':'Cats '+found.size+' / '+cats.length)+' · Sites '+seen.size+' / '+spots.length
 for(let p of spots){let ok=found.has(p.cat);p.el.className=seen.has(p.id)?'checked':'';p.el.innerHTML='<em>'+(ok?cats[p.cat].name:seen.has(p.id)?'Seen · '+(p.id===19?'Taihe Gate':p.name):(p.id===19?'Taihe Gate':p.name))+'</em><b></b>'}
}
sync()
function inspectSpot(p){visitPinned=-1;
 if(book.open)return
 seen.add(p.id)
 const yes=p.cat!=null,first=yes&&!found.has(p.cat)
 if(yes){
  if(first){
   records.cats[p.cat]={date:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),light:['\u6668\u5149','\u5348\u540e','\u66ae\u8272'][mode]}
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
 $('go').textContent=y>=80?'Return to gate':'Go through'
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
  const half=Math.max(66,p.el.offsetWidth*.5+4)
  let tx=cl(u,half,w-half),ty=cl(v-13,h<510?99:133,h-54)
  if(p.kind==='lion'){let shift=cl(scale*1.47,49,133);tx=cl(u+(u>w*.69?-1:1)*shift,half,w-half);ty=cl(v-6,133,h-54)}
  if(ty<155 && tx<236 && w>640)ty=155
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
 const eKey=matchMedia('(pointer: coarse)').matches?'':' (E)'
 let action=readyCat?'Call softly'+eKey:target>=0?'Stop · '+spots[target].name:focusSpot&&(!seen.has(focusSpot.id)||visitPinned===focusSpot.id)?'Inspect '+(focusSpot.id===19?"Taihe Gate":focusSpot.name)+eKey:next?'Follow trail · '+Math.round(hypot(x-next.X,y-next.Y))+' m':'Open Cat Album'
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


$('place').textContent=y<0?'Meridian Gate · South Plaza':y<30?'Meridian Gate · Passage':y<54?'Inner Golden Water River':y<80?'Golden Water Bridges · Northbound':'Taihe Square'
window.walkState={x,y,yaw,mode,found:[...found]};reflect(ms);r.render(scene,cam);$('load').style.display='none';if(!window.manual)requestAnimationFrame(loop)}
window.trial=(commands,t)=>{window.drill=true;keys=commands;last=t-1000/24;loop(t);return view.toDataURL('image/jpeg',.935)}
window.take=(Y,X,A,H,t)=>{y=Y;x=X;yaw=A;head=0;pitch=H;steps=(y+46)/2.17;paint=-1e4;loop(t);return view.toDataURL('image/jpeg',.94)}
requestAnimationFrame(loop)}
main().catch(e=>{
 let item=$('load')
 item.textContent='This browser could not open the 3D game.'
 let a=document.createElement('a');a.href='/en/quick/';a.style.cssText='display:block;color:#ffda85;font-size:16px';a.textContent='Play the mini game →'
 item.appendChild(a)
})
