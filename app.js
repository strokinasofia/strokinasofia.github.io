import * as THREE from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
const cv=document.getElementById('gl'),stage=document.getElementById('stage'),root=document.documentElement,q=new URLSearchParams(location.search);
const coarse=matchMedia('(pointer:coarse)').matches;
// phones and tablets get a lighter copy of the head (same shape, picture and eyes, a fifth of the triangles)
const LITE=(coarse||Math.min(screen.width,screen.height)<=600)&&!q.get('full');
const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:!!q.get('shot')});r.setPixelRatio(Math.min(devicePixelRatio,coarse?2:2));
const s=new THREE.Scene(),c=new THREE.OrthographicCamera(-1,1,1,-1,.01,100);c.position.set(0,0,5);
let drawn=0;const P=new THREE.Group(),H=new THREE.Group();s.add(P);P.add(H);
const ld=new GLTFLoader();ld.setMeshoptDecoder(MeshoptDecoder);
const [g,tex,ltex,g2,ptex,emask,itex]=await Promise.all([ld.loadAsync(LITE?'doll-m.glb':'doll.glb'),new THREE.TextureLoader().loadAsync(LITE?'tex-m.webp':'tex.webp'),LITE&&!q.get('lash')?new THREE.Texture():new THREE.TextureLoader().loadAsync('lash.webp'),ld.loadAsync('lashcards.glb'),new THREE.TextureLoader().loadAsync('lashcards.webp'),new THREE.TextureLoader().loadAsync('eyemask.webp'),new THREE.TextureLoader().loadAsync('iris.webp')]);emask.flipY=false;itex.flipY=false;itex.colorSpace=THREE.SRGBColorSpace;itex.anisotropy=8;ltex.flipY=false;ltex.colorSpace=THREE.SRGBColorSpace;ltex.anisotropy=8;
tex.flipY=false;tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
const o=g.scene;H.add(o);let fur;o.updateWorldMatrix(true,true);const oInv=new THREE.Matrix4().copy(o.matrixWorld).invert();
// v65 eyes: the eyeballs are drawn in the face shader. Each fragment knows where it is on the original picture (front projection of doll space), so the iris is a sprite placed on an imaginary eyeball and turned by the gaze; highlights are computed from the light, so they move when the head moves.
const EU={gz:{value:new THREE.Vector3(0,0,1)},hr:{value:new THREE.Matrix3()},Lv:{value:new THREE.Vector3(.39,.06,.9)},emask:{value:emask},iris:{value:itex},lp:{value:new THREE.Vector2()},dollW:{value:o.matrixWorld},sw:{value:[new THREE.Vector2(),new THREE.Vector2(),new THREE.Vector2(),new THREE.Vector2()]}};
o.traverse(m=>{if(m.isLineSegments||m.isLine){m.material=new THREE.LineBasicMaterial({color:0x050505,transparent:true,opacity:.75});m.renderOrder=2}});o.traverse(m=>{if(m.isMesh){if(m.material.name==='lash'){m.material=new THREE.ShaderMaterial({uniforms:{map:{value:ltex}},side:THREE.DoubleSide,transparent:true,depthWrite:false,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D map;varying vec2 u;void main(){vec4 c=texture2D(map,u);float a=c.a;if(a<.02)discard;gl_FragColor=vec4(c.rgb,a);
 #include <colorspace_fragment>
 }`});m.renderOrder=1;m.visible=!!q.get('lash')}else if(m.material.name==='fur')fur=m;else{m.geometry.computeVertexNormals();{const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,N=p.count,M=new Map(),id=new Int32Array(N),acc=[];for(let i=0;i<N;i++){const k=Math.round(p.getX(i)*2e4)+','+Math.round(p.getY(i)*2e4)+','+Math.round(p.getZ(i)*2e4);let j=M.get(k);if(j===undefined){j=acc.length/3;M.set(k,j);acc.push(0,0,0)}id[i]=j;acc[3*j]+=n.getX(i);acc[3*j+1]+=n.getY(i);acc[3*j+2]+=n.getZ(i)}for(let i=0;i<N;i++){const j=3*id[i],x=acc[j],y=acc[j+1],z=acc[j+2],l=Math.hypot(x,y,z)||1;n.setXYZ(i,x/l,y/l,z/l)}n.needsUpdate=true}m.material=new THREE.ShaderMaterial({uniforms:{map:{value:tex},toDoll:{value:new THREE.Matrix4().multiplyMatrices(oInv,m.matrixWorld)},...EU},
 vertexShader:`attribute vec4 color;uniform mat4 toDoll,dollW;uniform vec2 sw[4];varying vec2 u;varying vec3 n;varying vec3 dp;
 // v66 fidgeting: the doll is one mesh, so braids and ear flaps swing here. v67: braid vertices are marked in the model (vertex colour red = 1), so only the braid itself moves, never the chest. Each is a region of doll space with a pivot; a point turns about the pivot by the part's angle times how far down the part it is, like a rope. sw[i] = (front/back, sideways) of braid left, braid right, flap left, flap right.
 vec3 swing(vec3 p,vec3 piv,vec2 a,float w){vec3 q=p-piv;float c=cos(a.y*w),s=sin(a.y*w);q.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c);c=cos(a.x*w);s=sin(a.x*w);q.yz=vec2(q.y*c-q.z*s,q.y*s+q.z*c);return q+piv;}
 void main(){u=uv;n=normalize(normalMatrix*normal);dp=(toDoll*vec4(position,1.)).xyz;vec3 p=dp;float sx=sign(p.x),ax=abs(p.x);
  if(color.r>.5){float w=pow(smoothstep(-.3,-.92,p.y),1.15);
   vec2 a=sw[sx<0.?0:1];a.x=min(a.x,.1);if(w>0.)p=swing(p,vec3(sx*.35,-.3,-.06),a,w);}
  if(p.y<.3&&ax>.4){float w=smoothstep(mix(.47,.42,smoothstep(-.3,-.15,p.y)),mix(.53,.5,smoothstep(-.3,-.15,p.y)),ax)*mix(1.,smoothstep(-.24,-.06,p.z),smoothstep(-.2,-.05,p.y))*pow(smoothstep(.3,-.45,p.y),1.1);
   if(w>0.)p=swing(p,vec3(sx*.56,.3,.05),sw[sx<0.?2:3],w);}
  gl_Position=projectionMatrix*viewMatrix*dollW*vec4(p,1.);}`,
 fragmentShader:`uniform sampler2D map,emask,iris;uniform vec3 gz,Lv;uniform vec2 lp;uniform mat3 hr;varying vec2 u;varying vec3 n;varying vec3 dp;
 void main(){vec3 c=texture2D(map,u).rgb;float eye=0.;vec3 ex=vec3(0.);
 vec2 pic=vec2(2048.*(.5+dp.x*.51422597-.00166667),2048.*(.5-dp.y*.51422597+.02283333));vec2 mu=(pic-vec2(600.,735.))/vec2(850.,250.);
 if(dp.z>.25&&mu.x>0.&&mu.x<1.&&mu.y>0.&&mu.y<1.){vec4 m=texture2D(emask,mu);if(m.r>.004){bool L=pic.x<1026.;vec2 C=L?vec2(809.5,867.75):vec2(1243.02,871.5);float hf=L?66.:63.25;const float Rb=118.;
  vec3 d=vec3((pic.x-C.x)/Rb,-(pic.y-C.y)/Rb,0.);float rr=dot(d.xy,d.xy);d.z=sqrt(max(1.-rr,0.));vec3 g=normalize(gz);vec3 e1=normalize(cross(vec3(0.,1.,0.),g));vec3 e2=cross(g,e1);
  vec2 q=vec2(dot(d,e1),dot(d,e2))*Rb/hf;vec4 ic=texture2D(iris,vec2((clamp(q.x*.5+.5,.004,.996)+(L?0.:1.))*.5,clamp(.5-q.y*.5,.004,.996)));
  float ia=ic.a*step(max(abs(q.x),abs(q.y)),1.)*step(0.,dot(d,g))*step(rr,.999);c=mix(c,ic.rgb*m.g,ia*m.r);
  vec3 nv=normalize(hr*normalize(d+g*.3*ia));vec3 h1=normalize(Lv+vec3(0.,0.,1.));float sp=smoothstep(.9978,.9991,dot(nv,h1));vec3 h2=normalize(vec3(-Lv.x*.9,-Lv.y*1.6-.1,Lv.z)+vec3(0.,0.,1.));float sp2=smoothstep(.9992,.9998,dot(nv,h2));float glow=smoothstep(.992,.9995,dot(nv,h1));
  vec3 rf=reflect(vec3(0.,0.,-1.),nv);float win=smoothstep(.35,.8,rf.y)*smoothstep(.75,.15,abs(rf.x-Lv.x*.6))*.10;float rim=pow(1.-max(nv.z,0.),2.5)*.10;
  eye=m.r;ex=vec3(1.,.99,.97)*(sp*.95+sp2*.35+glow*glow*.07)*m.g+vec3(.8,.86,1.)*(win+rim)*m.g;}}vec3 N=normalize(n);vec3 Lk=normalize(vec3(-.45,.55,.7));float d=max(dot(N,Lk),0.);
 vec3 H=normalize(Lk+vec3(0.,0.,1.));float s=pow(max(dot(N,H),0.),48.);float rim=pow(1.-max(N.z,0.),3.);
 float lum=dot(c,vec3(.3,.6,.1));c=c*(1.+.06*(d-.55))+s*.05*smoothstep(.02,.25,lum)*(1.-eye)+ex*eye;
 // v65 chrome logo on the hat: live reflections of a studio (soft box above, dark horizon, two strip lights) that slide over the metal when the head or the cursor moves
 if(dp.z>.5&&dp.y>.44&&dp.y<.79&&abs(dp.x+.016)<.31){float k=smoothstep(.035,.14,lum)*smoothstep(.5,.54,dp.z);if(k>0.){vec3 rf=reflect(vec3(0.,0.,-1.),N);rf.xy+=lp*vec2(-.22,-.16);
  float e=mix(.05,.95,smoothstep(-.05,.55,rf.y))*(1.-.75*smoothstep(.3,.0,abs(rf.y+.08)))+.35*smoothstep(-.2,-.75,rf.y);
  e+=.8*smoothstep(.2,.0,abs(rf.x-.42)-.05)*smoothstep(-.3,.1,rf.y)+.5*smoothstep(.16,.0,abs(rf.x+.55)-.03)*smoothstep(-.4,.0,rf.y);
  float sp3=pow(max(dot(N,normalize(vec3(-.3+lp.x*.3,.45+lp.y*.2,.84))),0.),90.);float fr=pow(1.-max(N.z,0.),2.2);float sp4=pow(max(dot(N,normalize(vec3(.35-lp.x*.3,.2+lp.y*.2,.9))),0.),40.);
  // v74: stronger, glowing chrome like the first pictures: deeper darks, brighter whites, a bright edge and two soft hot spots that bloom past white
  c=mix(c,c*.3+vec3(.95,.97,1.)*(pow(e,1.4)*.95+fr*.2),k*.85)+(sp3*1.1+sp4*.35+pow(sp3,.35)*.12)*k;}}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})}}});
if(fur){const NS=+q.get('ns')||(coarse?12:22),par=fur.parent;fur.visible=false;
 for(let k=1;k<=NS;k++){const t=k/NS,m=new THREE.ShaderMaterial({uniforms:{t:{value:t},len:{value:.017}},
 vertexShader:`uniform float t,len;varying vec3 p0;varying vec3 nv;void main(){p0=position;nv=normalize(normalMatrix*normal);float l=len*uv.x;vec3 p=position+normal*l*t+vec3(0.,-l*.9*t*t,0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform float t;varying vec3 p0;varying vec3 nv;
 float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){float n=vn(p0*vec3(520.,260.,520.));if(n<t*.6+.06)discard;vec3 Nf=normalize(nv);float df=max(dot(Nf,normalize(vec3(-.3,.8,.5))),0.);float sp=pow(max(dot(Nf,normalize(vec3(-.25,.55,.8))),0.),9.);vec3 c=vec3(.004,.004,.0045)*(.3+2.2*df*df*df)+vec3(.085,.085,.095)*sp*(.3+t)*(.6+.8*vn(p0*vec3(300.,60.,300.)+3.));float n2=vn(p0*148.+7.);gl_FragColor=vec4((c*.8+vec3(.002))*(.55+.6*t)*(.5+.9*n2)+vec3(.006)*t*t,1.);
 #include <colorspace_fragment>
 }`});const s2=new THREE.Mesh(fur.geometry,m);s2.matrix.copy(fur.matrix);s2.matrixAutoUpdate=false;par.add(s2)}}
ptex.flipY=false;ptex.anisotropy=8;const lo=g2.scene;lo.traverse(m=>{if(m.isMesh){m.material=new THREE.ShaderMaterial({uniforms:{map:{value:ptex}},side:THREE.DoubleSide,transparent:true,depthWrite:false,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D map;varying vec2 u;void main(){float a=texture2D(map,u).a;if(a<.02)discard;gl_FragColor=vec4(.035,.03,.028,a);}`});m.renderOrder=1}});lo.visible=q.get('lash3d')!=='0';H.add(lo);
const b=new THREE.Box3().setFromObject(o),ctr=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3());H.position.sub(ctr);
// v73 stickers of the selected works: they fly in when the page opens and slam onto the face. Each sticker is a small grid that is flat while it flies and takes the shape of the face when it lands, keeping its true size (each grid point is walked out from the sticker's centre along the skin) (the face shape is read once from the model, as a height map seen from the front). A click on a landed sticker opens that project's room (the page listens for the 'sticker' event; name, colour, say and link are below). To change a sticker: swap its picture, or its place (x, y in doll space), width w and tilt r below.
const STK=[{f:'dropset-1-red-balloon-logo.webp',n:'Dropset',color:'#c8161d',say:'Open the case study',link:'https://claude.ai/artifact/JSRgEbapEyw31nWpF9guba',x:-.305,y:-.05,w:.21,ar:151/512,r:-13},{f:'typeg-4-press-kit-label.webp',n:'Type G',color:'#101012',x:.27,y:-.052,w:.207,ar:325/512,r:10},{f:'burnamuseum-3-flamingo.webp',n:'Burna Museum',color:'#d8477f',x:-.2,y:-.2,w:.15,ar:490/512,r:9},{f:'burnamag-4-grillz.webp',n:'Burna Magazine',color:'#e0301a',x:-.155,y:-.072,w:.115,ar:410/512,r:-8},{f:'toni-5-TN-chrome.webp',n:'Toni Novielli',t:'Web design',b:0,color:'#101012',say:'Open the website',link:'https://strokinasofia.github.io/toni-novielli-v2/',x:0,y:-.283,w:.07,ar:512/396,r:-4},{f:'dormant-4-capsule.webp',n:'Dormant',color:'#7a2a3c',x:.2,y:-.195,w:.135,ar:.7949,r:-8}];
let stick=()=>0;const R0=Math.PI/180;
{let body;o.traverse(m=>{if(m.isMesh&&m.material.uniforms&&m.material.uniforms.toDoll)body=m});
 const cl=THREE.MathUtils.clamp,GW=220,GH=176,X0=-.5,Y0=-.5,CS=1/GW,zm=new Float32Array(GW*GH).fill(-9),bp=body.geometry.attributes.position,tm=body.material.uniforms.toDoll.value,v=new THREE.Vector3();
 for(let i=0;i<bp.count;i++){v.fromBufferAttribute(bp,i).applyMatrix4(tm);if(v.z<.1)continue;const gx=Math.floor((v.x-X0)/CS),gy=Math.floor((v.y-Y0)/CS);if(gx<0||gy<0||gx>=GW||gy>=GH)continue;const k=gy*GW+gx;if(v.z>zm[k])zm[k]=v.z}
 // the lighter head has fewer points than this map has squares, so there the triangles themselves are drawn into it
 if(LITE&&body.geometry.index){const ix=body.geometry.index,N3=bp.count,T=new Float32Array(N3*3);for(let i=0;i<N3;i++){v.fromBufferAttribute(bp,i).applyMatrix4(tm);T[3*i]=(v.x-X0)/CS-.5;T[3*i+1]=(v.y-Y0)/CS-.5;T[3*i+2]=v.z}
  for(let i=0;i<ix.count;i+=3){const a=3*ix.getX(i),b=3*ix.getX(i+1),c=3*ix.getX(i+2);if(T[a+2]<.1||T[b+2]<.1||T[c+2]<.1)continue;const ax=T[a],ay=T[a+1],bx=T[b],by=T[b+1],cx=T[c],cy=T[c+1],D=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(D)<1e-9)continue;
   const x1=Math.min(GW-1,Math.floor(Math.max(ax,bx,cx))),y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(GH-1,Math.floor(Math.max(ay,by,cy)));
   for(let y=y0;y<=y1;y++)for(let x=Math.max(0,Math.ceil(Math.min(ax,bx,cx)));x<=x1;x++){const p=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/D,q=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/D,r=1-p-q;if(p<-1e-4||q<-1e-4||r<-1e-4)continue;const z=p*T[a+2]+q*T[b+2]+r*T[c+2],k=y*GW+x;if(z>zm[k])zm[k]=z}}}
 for(let pass=0;pass<5;pass++){const z2=zm.slice();for(let y=1;y<GH-1;y++)for(let x=1;x<GW-1;x++){const k=y*GW+x;if(pass<3){if(zm[k]>-8)continue;let m=-9;for(const d of[-1,1,-GW,GW])m=Math.max(m,zm[k+d]);z2[k]=m}else{let a=0,n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const z=zm[k+dy*GW+dx];if(z>-8&&Math.abs(z-zm[k])<.03){a+=z;n++}}if(n)z2[k]=a/n}}zm.set(z2)}
 const zat=(x,y)=>{const fx=cl((x-X0)/CS-.5,0,GW-1.001),fy=cl((y-Y0)/CS-.5,0,GH-1.001),ix=fx|0,iy=fy|0,ax=fx-ix,ay=fy-iy,k=iy*GW+ix;return (zm[k]*(1-ax)+zm[k+1]*ax)*(1-ay)+(zm[k+GW]*(1-ax)+zm[k+GW+1]*ax)*ay};
 window.__zat=zat;
 const N=14,tl=new THREE.TextureLoader(),live=!q.get('shot')&&q.get('intro')==='1'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;let t0=0,done=!live;
 STK.forEach((d,i)=>{const h=d.w*d.ar,cs=Math.cos(d.r*R0),sn=Math.sin(d.r*R0),zc=zat(d.x,d.y)+.004,pos=[],fl=[],uv=[],ix=[];
  for(let j=0;j<=N;j++)for(let k=0;k<=N;k++){const a=(k/N-.5)*d.w,b=(j/N-.5)*h,lx=a*cs-b*sn,ly=a*sn+b*cs;{const L=Math.hypot(lx,ly)||1e-6,ux=lx/L,uy=ly/L,ds=L/12;let px=d.x,py=d.y;for(let q2=0;q2<12;q2++){const g=(zat(px+ux*.006,py+uy*.006)-zat(px-ux*.006,py-uy*.006))/.012,st=ds/Math.sqrt(1+g*g);px+=ux*st;py+=uy*st}pos.push(px-d.x,py-d.y,zat(px,py)+.004-zc)}fl.push(lx,ly,0);uv.push(k/N,j/N)}
  // v80: so the artwork is not distorted, the sticker stays close to a flat, stiff piece: a plane is fitted to the wrapped shape and the sticker is laid on it at true size; only a small share (BEND) of the face's curve is kept, and no point may sink into the skin
  {const BEND=d.b??.22,n=pos.length/3;let sx=0,sy=0,sz=0,sxx=0,sxy=0,syy=0,sxz=0,syz=0;for(let q2=0;q2<n;q2++){const x=pos[3*q2],y=pos[3*q2+1],z=pos[3*q2+2];sx+=x;sy+=y;sz+=z;sxx+=x*x;sxy+=x*y;syy+=y*y;sxz+=x*z;syz+=y*z}
   const mx=sx/n,my=sy/n,mz=sz/n,cxx=sxx/n-mx*mx,cxy=sxy/n-mx*my,cyy=syy/n-my*my,cxz=sxz/n-mx*mz,cyz=syz/n-my*mz,det=cxx*cyy-cxy*cxy||1e-9,pa=(cxz*cyy-cyz*cxy)/det,pb=(cyz*cxx-cxz*cxy)/det;
   const nn=new THREE.Vector3(-pa,-pb,1).normalize(),e1=new THREE.Vector3(cs,sn,pa*cs+pb*sn).normalize();const e2=new THREE.Vector3().crossVectors(nn,e1);let lift=0;
   for(let j=0,q2=0;j<=N;j++)for(let k=0;k<=N;k++,q2++){const a=(k/N-.5)*d.w,b=(j/N-.5)*h,fx=e1.x*a+e2.x*b,fy=e1.y*a+e2.y*b,fz=e1.z*a+e2.z*b+mz-pa*mx-pb*my;
    pos[3*q2]=fx+(pos[3*q2]-fx)*BEND;pos[3*q2+1]=fy+(pos[3*q2+1]-fy)*BEND;pos[3*q2+2]=fz+(pos[3*q2+2]-fz)*BEND;lift=Math.max(lift,zat(d.x+pos[3*q2],d.y+pos[3*q2+1])+.003-zc-pos[3*q2+2])}
   for(let q2=0;q2<n;q2++)pos[3*q2+2]+=lift}
  for(let j=0;j<N;j++)for(let k=0;k<N;k++){const a=j*(N+1)+k;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));ge.setAttribute('fl0',new THREE.Float32BufferAttribute(fl,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));ge.setIndex(ix);ge.computeVertexNormals();
  const tx=tl.load(d.f,()=>{dirty=1});tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
  const m=new THREE.Mesh(ge,new THREE.ShaderMaterial({uniforms:{map:{value:tx},wrap:{value:1}},transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
   vertexShader:`attribute vec3 fl0;uniform float wrap;varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(normalMatrix*mix(vec3(0.,0.,1.),normal,wrap));gl_Position=projectionMatrix*modelViewMatrix*vec4(mix(fl0,position,wrap),1.);}`,
   fragmentShader:`uniform sampler2D map;varying vec2 u;varying vec3 n;void main(){vec4 c=texture2D(map,u);if(c.a<.03)discard;vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 L=normalize(vec3(-.45,.55,.7));float d=max(dot(N,L),0.);float s=pow(max(dot(N,normalize(L+vec3(0.,0.,1.))),0.),40.);gl_FragColor=vec4(c.rgb*(.9+.14*d)+s*.1,c.a);
   #include <colorspace_fragment>
   }`}));
  m.frustumCulled=false;m.renderOrder=3;m.visible=!live;const c0=new THREE.Vector3(d.x,d.y,zc);m.position.copy(c0);o.add(m);
  const an=(i*2.399+.7),dir=new THREE.Vector3(Math.cos(an)*2.3+Math.sign(d.x||1)*.6,Math.sin(an)*2.3+.4,1.3);d.m=m;d.c0=c0;d.dir=dir;d.rot=new THREE.Vector3(2.2+i*.7,-3.1+i*.9,(i%2?1:-1)*(2.6+i*.5));d.hit=!live});
 // v76: back to the straight fly-in of v73, landing gently (it slows just before it touches; small nod, small jolt)
 const DEL=.55,GAP=.22,DUR=.8,eu=new THREE.Euler();
 const pose=t=>{let busy=0;STK.forEach((d,i)=>{const u=(t-DEL-i*GAP)/DUR,m=d.m;if(u<0){m.visible=false;busy=1;return}m.visible=true;const uc=Math.min(u,1),e=uc<.7?.82*Math.pow(uc/.7,2.4):.82+.18*(1-Math.pow(1-(uc-.7)/.3,2)),k=1-e;m.position.copy(d.c0).addScaledVector(d.dir,k);eu.set(d.rot.x*k,d.rot.y*k,d.rot.z*k);m.quaternion.setFromEuler(eu);
   const ta=Math.max(0,(u-1)*DUR),sq=u<1?1+3.2*k:1+.06*Math.exp(-ta*9)*Math.cos(ta*22);m.scale.setScalar(sq);m.material.uniforms.wrap.value=cl((uc-.72)/.28,0,1);
   if(u>=1&&!d.hit){d.hit=1;pit+=.012;yaw-=Math.sign(d.x||.3)*.018;for(const p of PARTS){p.v.x+=.4;p.v.y+=Math.sign(d.x||.3)*-.25}}if(u<1||ta<.6)busy=1});return busy};
 stick=now=>{if(done)return 0;if(!t0)t0=now;const b=pose((now-t0)/1e3);if(!b)done=1;return 1};
 window.__st=t=>{done=1;STK.forEach(d=>d.hit=1);pose(t);r.render(s,c)};}
let W=0,Hh=0;function size(){W=stage.clientWidth;Hh=stage.clientHeight;r.setSize(W,Hh,false);const ar=W/Hh,fit=Math.min(1,ar*1.22),h=sz.y*.57/fit;c.left=-h*ar;c.right=h*ar;c.top=h;c.bottom=-h;c.updateProjectionMatrix();dirty=1}
let dirty=1,yaw=0,pit=0,ty=0,tp=0,spin=0,vel=0,drag=null,gx=0,gy=0,tgx=0,tgy=0,last=performance.now(),idle=0,lx=0,ly=0,wx=0,wy=0,wt=0,moved=performance.now();const gz=EU.gz.value,cl=THREE.MathUtils.clamp;
function look(ry){const a=Math.atan2(Math.sin(ry),Math.cos(ry)),f=Math.min(1,Math.max(0,Math.cos(a))*2.5);gz.set(cl((gx+wx-Math.sin(a)*.85)*f,-.4,.4),cl(gy+wy+Math.sin(pit)*.6,-.14,.2),1).normalize();EU.hr.value.setFromMatrix4(P.matrixWorld);EU.Lv.value.set(.39+lx*.22,.06+ly*.16,.9).normalize();EU.lp.value.set(lx,ly)}
addEventListener('resize',size);size();
const R=Math.PI/180;
// v66: parts that can be grabbed. Each has a line of points down its middle (doll space) for the hit test, a spring that brings it back, and it lags behind when the head turns.
const PARTS=[{s:-1,b:1},{s:1,b:1},{s:-1,b:0},{s:1,b:0}].map((d,i)=>({i,a:EU.sw.value[i],v:new THREE.Vector2(),t:null,max:d.b?.42:.26,k:d.b?46:70,c:d.b?2.6:4.2,rad:d.b?.115:.15,
 pts:(d.b?[[.36,-.42,.0],[.37,-.55,.07],[.375,-.68,.15],[.39,-.8,.2],[.41,-.9,.25]]:[[.6,.05,.05],[.63,-.12,0],[.65,-.28,-.05],[.64,-.4,-.1]]).map(q=>new THREE.Vector3(q[0]*d.s,q[1],q[2]))}));
const tv=new THREE.Vector3();let grab=null,pry2=0,ppi2=0;
function hit(x,y){const rc=stage.getBoundingClientRect();let best=null,bz=-1e9;const pxw=Hh/(c.top-c.bottom);for(const p of PARTS)for(const q of p.pts){tv.copy(q).applyMatrix4(o.matrixWorld);const z=tv.z;tv.project(c);const sx=(tv.x*.5+.5)*W+rc.left,sy=(-tv.y*.5+.5)*Hh+rc.top;if(Math.hypot(sx-x,sy-y)<p.rad*pxw&&z>bz&&z>-.25){bz=z;best=p}}return best}
// v77: which sticker is under the pointer (only stickers that have landed and face the viewer)
function shit(x,y){const rc=stage.getBoundingClientRect(),pxw=Hh/(c.top-c.bottom);let best=null,bd=1e9;for(const d of STK){if(!d.hit||!d.m.visible||d.m.material.uniforms.wrap.value<1)continue;tv.copy(d.c0).applyMatrix4(o.matrixWorld);if(tv.z<.12)continue;tv.project(c);const sx=(tv.x*.5+.5)*W+rc.left,sy=(-tv.y*.5+.5)*Hh+rc.top,dd=Math.hypot(sx-x,sy-y);if(dd<Math.max(d.w,d.w*d.ar)*.5*pxw&&dd<bd){bd=dd;best=d}}return best}
const tipEl=document.getElementById('tip');let tap=null;function tip(d,x,y){if(!tipEl)return;if(!d){tipEl.classList.remove('on');return}tipEl.textContent=d.t||d.n;tipEl.classList.add('on');tipEl.style.transform=`translate(${Math.min(x+14,innerWidth-tipEl.offsetWidth-8)}px,${Math.max(8,y-44)}px)`}
function parts(dt,ry){const wy=(ry-pry2)/Math.max(dt,1e-3),wp=(pit-ppi2)/Math.max(dt,1e-3);pry2=ry;ppi2=pit;let mv=0;for(const p of PARTS){const s=p.pts[0].x<0?-1:1;
  if(p.t){p.a.x+=(p.t.x-p.a.x)*Math.min(1,dt*18);p.a.y+=(p.t.y-p.a.y)*Math.min(1,dt*18);p.v.set(0,0)}
  else{p.v.x+=(-p.k*p.a.x-p.c*p.v.x+cl(wy,-9,9)*s*-1.6+cl(wp,-6,6)*2.2)*dt;p.v.y+=(-p.k*p.a.y-p.c*p.v.y+cl(wy,-9,9)*-.9)*dt;p.a.x=cl(p.a.x+p.v.x*dt,-p.max,p.max);p.a.y=cl(p.a.y+p.v.y*dt,-p.max,p.max)}
  mv+=Math.abs(p.v.x)+Math.abs(p.v.y)+(p.t?1:0)+(Math.abs(p.a.x)+Math.abs(p.a.y)>2e-4?1e-3:0)}return mv}
function aim(x,y){const nx=(x/W-.5)*2,ny=-(y/Hh-.5)*2;ty=THREE.MathUtils.clamp(nx,-1,1)*32*R;tp=THREE.MathUtils.clamp(-ny,-1,1)*9*R;tgx=THREE.MathUtils.clamp(nx*.55,-.42,.42);tgy=THREE.MathUtils.clamp(ny*.3,-.16,.22);lx=cl(nx,-1,1);ly=cl(ny,-1,1);moved=performance.now()}
stage.addEventListener('pointerdown',e=>{const sd=shit(e.clientX,e.clientY);tap=sd?{d:sd,x:e.clientX,y:e.clientY}:null;tip();const p=sd?null:hit(e.clientX,e.clientY);stage.setPointerCapture(e.pointerId);stage.classList.add('spin');if(p){grab={p,x:e.clientX,y:e.clientY,ax:p.a.x,ay:p.a.y};p.t=new THREE.Vector2(p.a.x,p.a.y);dirty=1;return}drag={x:e.clientX,m:0}});
stage.addEventListener('pointermove',e=>{if(grab){const p=grab.p,L=(p.max>.4?.5:.6)*Hh/(c.top-c.bottom),dx=(e.clientX-grab.x)/L,dy=(e.clientY-grab.y)/L,ry=P.rotation.y,cs=Math.cos(ry),sn=Math.sin(ry);p.t.set(cl(grab.ax+dx*sn*1.2-dy*.5,-p.max,p.max),cl(grab.ay+dx*cs*1.2,-p.max,p.max));moved=performance.now();dirty=1;return}if(!drag&&e.pointerType==='mouse'){const sd=shit(e.clientX,e.clientY);tip(sd,e.clientX,e.clientY);stage.style.cursor=sd||hit(e.clientX,e.clientY)?'pointer':''}if(drag){const dx=e.clientX-drag.x;drag.x=e.clientX;drag.m+=Math.abs(dx);spin+=dx/W*4.2;vel=dx/W*4.2;dirty=1;moved=performance.now()}else if(e.pointerType==='mouse')aim(e.clientX,e.clientY)});
const up=e=>{stage.classList.remove('spin');if(tap){const t=tap;tap=null;if(e.type==='pointerup'&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<7){drag=null;vel=0;tip();dispatchEvent(new CustomEvent('sticker',{detail:{name:t.d.n,color:t.d.color,say:t.d.say,link:t.d.link,x:e.clientX,y:e.clientY}}));return}}if(grab){const p=grab.p;p.v.set((p.t.x-p.a.x)*14,(p.t.y-p.a.y)*14);p.t=null;grab=null;dirty=1;return}if(!drag)return;drag=null};stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
let pry=0,ppi=0,plx=0,ply=0;function frame(now){if(root.classList.contains('atwork')||window.__reelon===2||(LITE&&/^#(information|contact)/.test(location.hash))){last=now;requestAnimationFrame(frame);return}const dt=Math.min(.05,(now-last)/1e3);last=now;
 if(!drag){if(Math.abs(vel)>1e-4){spin+=vel;vel*=Math.pow(.04,dt)}else{const t=Math.round(spin/(2*Math.PI))*2*Math.PI;spin+=(t-spin)*Math.min(1,dt*3.2)}}
 const k=Math.min(1,dt*7);yaw+=(ty-yaw)*k;pit+=(tp-pit)*k;gx+=(tgx-gx)*Math.min(1,dt*12);gy+=(tgy-gy)*Math.min(1,dt*12);
 // v71: when the cursor rests the eyes no longer jump to random spots; they drift very slowly and very little (fades in over 3 s after 2.5 s of rest)
 {const id=cl((now-moved-2500)/3000,0,1),ts=now/1e3;wx=id*(.02*Math.sin(ts*.31)+.008*Math.sin(ts*.73+1.3));wy=id*.008*Math.sin(ts*.23+.6)}
 const cm=window.__calm||0,ry=spin+yaw-cm*(spin-Math.round(spin/(2*Math.PI))*2*Math.PI+yaw),pq=pit*(1-cm),ox=gz.x,oy=gz.y;P.rotation.set(pq,ry,0);P.updateMatrixWorld();look(ry);if(stick(now))dirty=1;const pm=parts(dt,ry);const sig=pm+Math.abs(ry-pry)+Math.abs(pq-ppi)+Math.abs(gz.x-ox)+Math.abs(gz.y-oy)+Math.abs(lx-plx)+Math.abs(ly-ply);
 // a phone at rest: the eyes only drift very slowly, so that is drawn 15 times a second; anything that really moves is drawn every time
 if(dirty||(sig>1e-5&&(!LITE||sig>.0012||now-drawn>64))){drawn=now;pry=ry;ppi=pq;plx=lx;ply=ly;r.render(s,c);dirty=0}
 requestAnimationFrame(frame)}
document.getElementById('load').remove();requestAnimationFrame(frame);
document.getElementById('light').onclick=()=>{root.classList.toggle('dark');try{localStorage.setItem('dollDark',root.classList.contains('dark')?1:0)}catch(e){}};
stage.addEventListener('pointerleave',()=>tip());window.__proj=(x,y,z)=>{tv.set(x,y,z).applyMatrix4(o.matrixWorld).project(c);const rc=stage.getBoundingClientRect();return [(tv.x*.5+.5)*W+rc.left,(-tv.y*.5+.5)*Hh+rc.top]};window.__stk=()=>STK.map(d=>{tv.copy(d.c0).applyMatrix4(o.matrixWorld).project(c);const rc=stage.getBoundingClientRect();return [(tv.x*.5+.5)*W+rc.left,(-tv.y*.5+.5)*Hh+rc.top]});window.__sw=(i,x,y)=>{PARTS[i].a.set(x,y)};window.__hit=(x,y)=>{const p=hit(x,y);return p?p.i:-1};window.__set=(a,p,x,y,l,m)=>{spin=a*R;vel=0;ty=0;tp=p*R;yaw=0;pit=tp;tgx=gx=x;tgy=gy=y;lx=l||0;ly=m||0;moved=1e18;wx=wy=0;P.rotation.set(pit,spin,0);P.updateMatrixWorld();look(spin);if(q.get('rawgaze'))gz.set(x,y,1).normalize();r.render(s,c)};window.ready=1;window.__sz=sz.toArray();
