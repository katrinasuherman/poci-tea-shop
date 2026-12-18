// A small WebGL viewer: builds each part from its cross-sections, wraps the photo round it, and turns on drag.
const Doll3D=(canvas,onReady)=>{
 const gl=canvas.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true});if(!gl||typeof PARTS==='undefined')return null;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec3 p,n;attribute vec2 t;uniform vec4 r;uniform vec4 s;varying vec3 N;varying vec2 T;
 vec3 turn(vec3 v){v=vec3(v.x*r.x+v.z*r.y,v.y,v.z*r.x-v.x*r.y);return vec3(v.x,v.y*r.z-v.z*r.w,v.z*r.z+v.y*r.w);}
 void main(){vec3 q=turn(vec3(p.x-398.,700.-p.y+s.w,p.z));N=turn(n);T=t;float d=1.-q.z/5200.;gl_Position=vec4(q.x*s.x,q.y*s.y+s.z*d,-q.z/1600.*d,d);}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform sampler2D m;varying vec3 N;varying vec2 T;uniform float solid;
 void main(){vec4 c=texture2D(m,T);float a=max(c.a,solid);if(a<.42)discard;vec3 k=c.a>.02?c.rgb/c.a:vec3(.07);vec3 n=normalize(N);float b=1.;if(!gl_FrontFacing){n=-n;b=.5;}
 float l=.70+.34*max(0.,dot(n,normalize(vec3(-.25,.42,.87))));gl_FragColor=vec4(k*l*b,1.)*smoothstep(.42,.75,a);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
 const U=n=>gl.getUniformLocation(pr,n),A=['p','n','t'].map(n=>gl.getAttribLocation(pr,n)),ur=U('r'),us=U('s'),uo=U('solid');A.forEach(a=>gl.enableVertexAttribArray(a));
 const tex={},mesh={};let wait=0;
 const load=f=>{if(tex[f])return tex[f];const t=tex[f]=gl.createTexture(),i=new Image();wait++;gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  i.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);if(!--wait)onReady?.();ask()};
  i.onerror=()=>{wait--;ask()};i.src='3d/'+f+'.webp';return t};
 const place={body:(x,y,z)=>[398+(x-398)*.88,545+(y-545)*.76,z*.88],braid:(x,y,z)=>[x,440+(y-440)*.78,z],head:(x,y,z)=>[x,y,z]};
 const bump=(x,y,a,b,s,h)=>h*Math.exp(-(((x-a)/s)**2)-((y-b)/(s*1.05))**2);
 // the depth of a worn top at height y, so a skirt underneath never pokes through it
 const under=(top,y,d)=>{if(!top)return d;const r=PARTS[top].rows,e=r[r.length-1][0];if(y<r[0][0]||y>e+46)return d;let k=r.findIndex(q=>q[0]>=y);if(k<0)k=r.length-1;const m=Math.min(d,r[k][3]-5),f=Math.max(0,(y-e)/46);return m+(d-m)*f*f*(3-2*f)};
 // how far the body reaches at a point, so straps and waistbands lie on her skin instead of inside it
 const trunkZ=(x,y)=>{const r=PARTS.trunk.rows;if(y<596||y>900)return 0;let k=r.findIndex(q=>q[0]>=y);const q=r[k],u=(x-(q[1]+q[2])/2)/((q[2]-q[1])/2);return Math.abs(u)<1?q[3]*Math.sqrt(1-u*u):0};
 function build(name,flip,top,cut){
  const key=name+(flip?'*':'')+(top?'<'+top:'')+(cut?'|'+cut:'');if(mesh[key])return mesh[key];
  const P=PARTS[name],M=56,pos=[],uv=[],id=[],id2=[],b=P.box,R=cut?P.rows.filter(q=>q[0]<cut):P.rows,to=place[P.space],H=M/2;
  R.forEach(([y,l,r,f,k,zc])=>{const cx=(l+r)/2,h=(r-l)/2;if(top){f=under(top,y,f);k=under(top,y,k)}
   for(let j=0;j<=M+1;j++){const jj=j>H?j-1:j,th=-Math.PI/2+jj/M*2*Math.PI,s=Math.sin(th),c=Math.cos(th),back=j>H;let x=cx+h*s,z=zc+(c>0?f:k)*c;
    if(P.cover){const t=trunkZ(x,y);if(t>0){if(!back)z=Math.max(z,t+3.5);else z=Math.min(z,-t-3.5)}}if(P.shear)z-=Math.abs(x-P.shear[0])*P.shear[1];
    if(P.face&&!back)z+=bump(x,y,403,424,24,30)+bump(x,y,403,482,34,13)+bump(x,y,403,528,44,10)-bump(x,y,303,356,44,9)-bump(x,y,520,360,44,9);
    let u=.65*s+.35*(back?Math.PI-th:th)/(Math.PI/2);u*=P.inset;if(back&&P.heel&&y>P.heel)u=(u>=0?.72:-.72)+.22*u;
    const q=to(x,y,z);if(flip)q[0]=796-q[0];pos.push(...q);
    if(P.hair||back&&P.back==='hairback')uv.push(.5-(.45*s+.55*(back?Math.PI-th:th)/(Math.PI/2))*.49,P.hair?(y-4)/540:(y-R[0][0])/(R[R.length-1][0]-R[0][0]));else uv.push((cx+h*u-b[0])/(b[2]-b[0]),(y-b[1])/(b[3]-b[1]));}});
  const W=M+2;for(let i=0;i<R.length-1;i++)for(let j=0;j<=M;j++){if(j===H)continue;const a=i*W+j,t=[a,a+W,a+1,a+1,a+W,a+W+1];if(flip)t.reverse();(P.back&&j>H?id2:id).push(...t)}
  const nor=new Float32Array(pos.length),add=(a,v)=>{for(let k=0;k<3;k++)nor[a*3+k]+=v[k]};
  for(const L of[id,id2])for(let i=0;i<L.length;i+=3){const g=k=>[pos[L[i+k]*3],-pos[L[i+k]*3+1],pos[L[i+k]*3+2]],[a,c,d]=[g(0),g(1),g(2)],e=c.map((v,k)=>v-a[k]),f=d.map((v,k)=>v-a[k]),n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];for(let k=0;k<3;k++)add(L[i+k],n)}
  for(let i=0;i<R.length;i++)for(const[a,c]of[[i*W+H,i*W+H+1],[i*W,i*W+M+1]])for(let k=0;k<3;k++)nor[a*3+k]=nor[c*3+k]=nor[a*3+k]+nor[c*3+k];
  const buf=(t,d)=>{const o=gl.createBuffer();gl.bindBuffer(t,o);gl.bufferData(t,d,gl.STATIC_DRAW);return o};
  return mesh[key]={p:buf(gl.ARRAY_BUFFER,new Float32Array(pos)),n:buf(gl.ARRAY_BUFFER,nor),t:buf(gl.ARRAY_BUFFER,new Float32Array(uv)),i:buf(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array([...id,...id2])),a:id.length,b:id2.length,tex:load(P.hair?'hairback':name),solid:P.hair?1:0,bs:P.back==='hairback'?1:0,back:P.back&&load(P.back)}}
 let list=[],yaw=0,pitch=.03,vel=0,goal=null,raf=0,drop={c:'',t:0};const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function wear(l,ch){const t=l.top?.[0],bare=t&&W.top.find(g=>g.id===t).bare,o=[];
  const pair=(n,c)=>o.push([build(n),c],[build(n,1),c]);
  o.push([build('head')],[build('hairmass')],[build('earl')],[build('earr')],[build('braidl')],[build('braidr')],[build(bare?'trunkbare':'trunk')]);const toe=l.shoes&&PARTS[l.shoes[0]].rows[0][0]+30;o.push([build('leg',0,'',toe)],[build('leg',1,'',toe)]);if(t!=='own')pair('arm');
  if(l.shoes)pair(l.shoes[0],'shoes');if(l.bottom)o.push([build(l.bottom[0],0,t&&t!=='crop'?t:''),'bottom']);if(t)o.push([build(t),'top']);
  list=o;if(ch&&!calm)drop={c:ch,t:performance.now()};ask()}
 function draw(){raf=0;const now=performance.now(),D=Math.min(2,devicePixelRatio||1),w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;if(canvas.width!==Math.round(w*D)||canvas.height!==Math.round(h*D)){canvas.width=Math.round(w*D);canvas.height=Math.round(h*D)}
  if(goal!==null){const d=goal-yaw;yaw+=d*.09;if(Math.abs(d)<.004){yaw=goal%(2*Math.PI);goal=null}}else if(Math.abs(vel)>.0006&&!held){yaw+=vel;vel*=.94}
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  const k=Math.min(h*.925/1405,w/676),fall=Math.max(0,1-(now-drop.t)/320);
  for(const[m,c]of list){const dy=fall&&(drop.c==='all'||drop.c===c)&&c?30*fall*fall:0;gl.uniform4f(ur,Math.cos(yaw),Math.sin(yaw),Math.cos(pitch),Math.sin(pitch));gl.uniform4f(us,2*k/w,2*k/h,-1+2*(h*.015+705*k)/h,dy);
   [[m.p,3],[m.n,3],[m.t,2]].forEach(([b,s],i)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(A[i],s,gl.FLOAT,false,0,0)});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i);
   gl.uniform1f(uo,m.solid);gl.bindTexture(gl.TEXTURE_2D,m.tex);gl.drawElements(gl.TRIANGLES,m.a,gl.UNSIGNED_SHORT,0);if(m.b){gl.uniform1f(uo,m.bs);gl.bindTexture(gl.TEXTURE_2D,m.back);gl.drawElements(gl.TRIANGLES,m.b,gl.UNSIGNED_SHORT,m.a*2)}}
  if(goal!==null||fall||(!held&&Math.abs(vel)>.0006))ask()}
 const ask=()=>{raf||=requestAnimationFrame(draw)};let held=false,lx=0,ly=0;
 canvas.onpointerdown=e=>{held=true;goal=null;vel=0;lx=e.clientX;ly=e.clientY;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(!held)return;const d=(e.clientX-lx)*.011;yaw+=d;vel=calm?0:d;if(e.pointerType==='mouse')pitch=Math.max(-.12,Math.min(.32,pitch+(e.clientY-ly)*.004));lx=e.clientX;ly=e.clientY;ask()};
 canvas.onpointerup=canvas.onpointercancel=()=>{held=false;ask()};
 const to=g=>{vel=0;if(calm){yaw=g;goal=null}else goal=g;ask()};
 canvas.onkeydown=e=>{const d={ArrowLeft:-.5,ArrowRight:.5}[e.key];if(d){e.preventDefault();to((goal??yaw)+d)}else if(e.key==='Home'){e.preventDefault();to(0)}};
 const ro=new ResizeObserver(ask);ro.observe(canvas);
 return{wear,turn:()=>to((Math.round((goal??yaw)/(Math.PI/2))+1)*Math.PI/2),set:(y,p)=>{yaw=y;if(p!=null)pitch=p;goal=null;vel=0;ask()}}};
