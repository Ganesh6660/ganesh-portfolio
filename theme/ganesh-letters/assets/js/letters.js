/**
 * The letters.
 * One WebGL field of letters that rearranges into a drawing for each screen.
 * - Scenes are drawn in `ART` on a 1000-wide canvas (square, or wider for names in ASP); a panel picks one with data-art="name".
 * - Each panel's data-layout says where its text sits (CSS); the drawing is fitted into the space the text leaves (boxes()).
 * - Panels with data-dark are the night. The first one without it is where the sun rises.
 * - Photo, colours and closing word come from data attributes on #stage (see front-page.php).
 */
(()=>{
const $=s=>document.querySelector(s),stage=$('#stage');if(!stage)return;
const cv=$('#gl'),img=$('#face'),sun=$('#sun'),root=document.documentElement;
const panels=[...document.querySelectorAll('.p')],links=[...document.querySelectorAll('#stage nav a[data-i],#sheet a[data-i]')];
const LAST=panels.length-1,DAWN=Math.max(1,panels.findIndex(p=>!('dark' in p.dataset)));/* index of the first bright screen */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),NIGHT=stage.dataset.night,OR=rgb(stage.dataset.orange),YE=rgb(stage.dataset.yellow),WORD=stage.dataset.word||'नमस्ते';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(matchMedia('(hover:none)').matches)$('#hint').textContent=$('#hint').dataset.touch;
const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});
let cur=-1,W,H,D,box,bx=[];
function panel(i){if(i===cur)return;const was=cur;cur=i;root.classList.toggle('past',i!==0);panels.forEach((p,k)=>p.classList.toggle('on',k===i));links.forEach(a=>+a.dataset.i===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));if(panels[i]){reveal(panels[i].querySelector('h1,h2'));glide(was,i)}}
/* Layout glide: the new heading starts where the old one was, at its size, and springs to its own place. */
function glide(a,b){if(still||!panels[a]||!panels[b])return;const A=panels[a].querySelector('h1 .lt,h2 .lt'),B=panels[b].querySelector('h1 .lt,h2 .lt');if(!A||!B)return;
 B.style.transition='none';B.style.transform='';const p=A.getBoundingClientRect(),q=B.getBoundingClientRect();if(!q.height||!p.height)return;
 B.style.transformOrigin='0 0';B.style.transform=`translate(${p.left-q.left}px,${p.top-q.top}px) scale(${p.height/q.height})`;void B.offsetWidth;
 B.style.transition='transform .85s cubic-bezier(.2,1.15,.3,1)';B.style.transform=''}

/* Text craft. Headings and links are split into letters that flicker through the field's scripts before settling.
   The real text stays readable to screen readers (.sr), the letters are aria-hidden. Reduced motion: none of this moves. */
const GLY=[...'अआकखगचजतनपमरलसहಅಕಗಚಜತನಪಮರಲಸஅகசதநপমসఅకగమస'],any=()=>GLY[Math.random()*GLY.length|0];
function split(el){if(!el||el.dataset.split)return;el.dataset.split=1;const t=el.textContent.replace(/\s+/g,' ').trim(),sr=document.createElement('span'),vis=document.createElement('span');
 sr.className='sr';sr.textContent=t;vis.setAttribute('aria-hidden','true');vis.className='lt';
 t.split(' ').forEach((w,n)=>{if(n)vis.append(' ');const ws=document.createElement('span');ws.className='w';[...w].forEach(c=>{const ch=document.createElement('span');ch.className='ch';ch.textContent=c;ws.append(ch)});vis.append(ws)});
 el.textContent='';el.append(sr,vis)}
const job=new WeakMap();
/* Letters resolve one after another: each shows a few script letters, then its own. */
function run(el,step,hold){const cs=[...el.querySelectorAll('.ch')];if(!cs.length)return;const id={};job.set(el,id);const fin=cs.map(c=>c.dataset.c||(c.dataset.c=c.textContent));
 cs.forEach(c=>{c.style.width='';const w=c.getBoundingClientRect().width;if(w)c.style.width=w+'px'});const t0=performance.now();
 const tick=now=>{if(job.get(el)!==id)return;let left=0;cs.forEach((c,k)=>{const d=now-t0-k*step;if(d>=hold){if(c.textContent!==fin[k]){c.textContent=fin[k];c.style.width=''}}else{left++;if(d>=0&&(c.dataset.n|0)!==(d/60|0)){c.dataset.n=d/60|0;c.textContent=fin[k]===' '?' ':any()}}});
  if(left)requestAnimationFrame(tick);else el.classList.remove('busy')};el.classList.add('busy');requestAnimationFrame(tick)}
function reveal(el){if(!el)return;el.classList.add('rv');if(still){el.classList.add('in');return}el.classList.remove('in');void el.offsetWidth;
 el.querySelectorAll('.ch').forEach((c,k)=>c.style.setProperty('--d',k*40+'ms'));el.classList.add('in');run(el,40,170)}
const scramble=el=>{if(!still&&!el.classList.contains('busy'))run(el,Math.max(12,300/Math.max(1,el.querySelectorAll('.ch').length)),110)};
document.querySelectorAll('.p h1,.p h2,#stage nav a,#sheet a,.act a,.act button').forEach(split);
panels.forEach(p=>{const h=p.querySelector('h1,h2');if(h)h.classList.add('rv')});
document.querySelectorAll('#stage nav a,#sheet a,.act a,.act button').forEach(a=>{a.addEventListener('pointerenter',()=>scramble(a));a.addEventListener('focus',()=>scramble(a))});
if(!still){root.classList.add('intro');setTimeout(()=>{root.classList.remove('intro');const h=$('.p h1');if(h&&cur<1)h.classList.add('in')},3200)}
const _reveal=reveal;reveal=el=>{_reveal(el);if(el&&el.tagName==='H1')setTimeout(()=>root.classList.remove('intro'),450)};

/* Phone menu: the word Menu opens every section full screen. */
const mb=$('#menu'),sheet=$('#sheet'),phone=matchMedia('(max-width:760px),(max-aspect-ratio:1/1)');
function menu(open){if(!mb||open===!sheet.hidden)return;sheet.hidden=!open;mb.setAttribute('aria-expanded',open);mb.textContent=open?mb.dataset.close:mb.dataset.open;root.style.overflow=open?'hidden':'';
 if(open){const day=root.classList.contains('day');sheet.style.background=day?getComputedStyle(sun).backgroundColor:NIGHT;sheet.style.color=day?'#000':'';
  const as=[...sheet.querySelectorAll('a')];as.forEach((a,k)=>{a.classList.add('rv');a.classList.remove('in');setTimeout(()=>reveal(a),still?0:60*k)});as[0]&&as[0].focus({preventScroll:true})}
 else if(sheet.contains(document.activeElement)||document.activeElement===mb)mb.focus({preventScroll:true})}
if(mb){mb.onclick=()=>menu(sheet.hidden);sheet.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
 addEventListener('keydown',e=>{if(sheet.hidden)return;if(e.key==='Escape'){e.preventDefault();menu(false)}else if(e.key==='Tab'){const f=[mb,...sheet.querySelectorAll('a')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
 phone.addEventListener('change',()=>{if(!phone.matches)menu(false)})}
const bar=$('#bar');
let sx=0,sy=0,sr=0;
function sky(p){const k=Math.max(0,Math.min(1,(p-(DAWN-1)-.16)/.34)),e=k*k*(3-2*k);sx=box.x+box.s/2;sy=H*(1.1-.6*e);sr=e*(Math.hypot(W,H)+10);
 sun.style.clipPath=`circle(${sr}px at ${sx}px ${sy}px)`;const q=Math.pow(Math.max(0,Math.min(1,(p-DAWN)/Math.max(1,LAST-DAWN))),.9),c=OR.map((v,n)=>Math.round(v+(YE[n]-v)*q));
 sun.style.background=`rgb(${c})`;root.style.background=k===1?`rgb(${c})`:NIGHT;root.classList.toggle('day',p>DAWN-.6);if(bar)bar.style.transform=`scaleX(${p/LAST})`}
/* Text leaves before the sun reaches it and returns once the ground is fully lit. */
const pick=p=>{const q=p-(DAWN-1);return q>.12&&q<.46?-2:q>=.46&&q<.5?DAWN:Math.round(p)};
const prog=()=>Math.max(0,Math.min(LAST,-stage.parentNode.getBoundingClientRect().top/stage.offsetHeight));
function size(){W=stage.clientWidth;H=stage.clientHeight;D=Math.min(devicePixelRatio||1,2);
 const tall=W<=760||W<=H;
 const end=Math.min(H*.6,panels[0].offsetTop+6);/* portrait always ends above the name */
 const s=tall?Math.min(W*1.02,end-50):Math.min(H*.93,W*.56);
 box=tall?{x:(W-s)/2,y:Math.max(50,end-s),s,tall}:{x:W-s-W*.015,y:H-s,s,tall};
 img.style.cssText+=`;width:${s}px;height:${s}px;transform:translate(${box.x}px,${box.y}px)`;boxes()}
/* Every other drawing gets its own box, fitted into the space its panel's text leaves free. */
/* Pictures made of letters like the portrait (a panel's data-photo; data-art names its framing here). Same origin, so their pixels can be read.
   crop = [x, y, w, h] of the image to use, as fractions; lift < 1 brightens dark objects; wave = [x, y] where a voice streams out to the right,
   ext = extra width for that wave; marks = where each label points, [x, y, side], as fractions of the image.
   lift > 1 does the opposite: it keeps only bright edges of a soft, glowing picture.
   inv = read dark parts as ink: on the bright screens letters are dark, so glowing pictures would otherwise turn into a negative. */
const PHOTO={
 call:{crop:[.03,.04,.7,.92],ext:.5,lift:.5,wave:[.665,.235],marks:[[.6,.13,'r'],[.47,.72,'r']]},
 apps:{crop:[.17,.02,.75,.9],lift:1,inv:1},
 laptop:{crop:[.02,.12,.96,.76],lift:.85,inv:1},
 code:{crop:[.08,.08,.86,.66],lift:1},
 desk:{crop:[.06,.12,.92,.8],lift:.42,marks:[[.38,.36,'r'],[.27,.18,'r']]}};
const ASP={hands:3.2},cfg=panels.map(p=>p.dataset.photo&&PHOTO[p.dataset.art]||null);
const asp=panels.map((p,i)=>cfg[i]?cfg[i].crop[2]/cfg[i].crop[3]*(1+(cfg[i].ext||0)):ASP[p.dataset.art]||1);
const pics=cfg.map((c,i)=>{if(!c)return null;const im=new Image();im.decoding='async';im.src=panels[i].dataset.photo;return im});
function boxes(){const sb=stage.getBoundingClientRect(),r=el=>{const q=el.getBoundingClientRect();return{l:q.left-sb.left,t:q.top-sb.top,r:q.right-sb.left,b:q.bottom-sb.top}};
 const bar=box.tall?$('#menu'):$('#stage nav'),nb=bar?Math.max(40,r(bar).b):60,pad=Math.max(16,r(panels[0]).l),g=Math.max(16,Math.min(W,H)*.03);
 bx=panels.map((p,i)=>{if(!i)return{x:box.x,y:box.y,w:box.s,h:box.s};const a=asp[i],t=r(p),L=p.dataset.layout||'side';let w,h,x,y;
  if(box.tall){const y1=t.t-g,av=Math.max(60,y1-nb-8);
   if(L==='big'){w=Math.min(W*1.3,av*a);x=W*.04}
   else if(L==='left'){w=Math.min(W*1.12,av*a);x=W*.96-w}
   else if(L==='wall'||L==='statement'){w=Math.min(W*.8,av*a);x=W-w-pad}
   else if(L==='voice'){w=Math.min(W*1.3,av*a);x=-(w-W)*.3}
   else{w=Math.min(a>1?W*1.7:W*.96,av*a);x=(W-w)/2}/* wide drawings may run off both edges */
   h=w/a;y=y1-h}
  else if(L==='voice'){const x1=t.l-g;h=Math.min(H*.94,(x1+W*.03)/a);w=h*a;x=x1-w;y=H-h}/* the face fills the left, its voice runs up to the text */
  else if(L==='left'){h=Math.min(H*.93,W*.6/a,(t.l-g+W*.06)/a);w=h*a;x=Math.min(W*.015,t.l-g-w);y=H-h}
  else if(L==='big'){h=H*1.25/Math.max(1,a*.8);w=h*a;x=t.r+g-w*.02;y=nb+g*.5}/* runs off the right and bottom, never under the menu bar */
  else if(L==='wall'){const hd=r(p.querySelector('h2 .lt')||p.querySelector('h2')||p),dl=p.querySelector('dl'),d=dl?r(dl):t,x1=W-pad,y1=d.t-g;h=Math.max(80,Math.min((x1-hd.r-g*2)/a,y1-nb-g));w=h*a;x=x1-w;y=y1-h}
  else if(L==='statement'){const x1=W-pad;w=h=Math.max(80,Math.min(x1-t.r-g*2,H-pad-nb-g)*.6);x=x1-w;y=nb+g}
  else if(L==='centre'){const y1=t.t-g;h=Math.max(60,Math.min(y1-nb-g*.5,W*1.08/a));w=h*a;x=(W-w)/2;y=y1-h}
  else{h=Math.min(H*.93,W*.56/a);w=h*a;x=W-w-W*.015;y=H-h}
  return{x,y,w,h}});marks(r)}
/* Labels point at parts of a picture: each sits beside its point, with a thin line to it. */
function marks(r){panels.forEach((p,i)=>{const c=cfg[i],ls=p.querySelectorAll('.marks li');if(!c||!c.marks||!ls.length)return;const B=bx[i],[cx,cy,cw,ch]=c.crop,pw=B.w/(1+(c.ext||0)),t=r(p);
 ls.forEach((li,k)=>{const m=c.marks[k];if(!m){li.hidden=true;return}li.style.left=(B.x+(m[0]-cx)/cw*pw-t.l)+'px';li.style.top=(B.y+(m[1]-cy)/ch*B.h-t.t)+'px';li.className=m[2]==='l'?'to-l':''})})}
if(!gl){size();img.style.opacity=1;const f=()=>{const p=prog();panel(pick(p));sky(p);img.style.opacity=p<.5?1:0};addEventListener('scroll',f,{passive:true});addEventListener('resize',size);f();return}

const VS=`attribute vec4 a,b,r;uniform vec2 res;uniform vec3 ptr;uniform vec3 sn;uniform vec3 lo,hi;uniform float m,nz,t,dpr,fa;varying float o;varying vec2 g;varying vec3 cl;
void main(){float k=smoothstep(r.x*.45,r.x*.45+.55,m);vec2 p=mix(a.xy,b.xy,k);float s=mix(a.z,b.z,k);float wa=step(1.5,a.w),wb=step(1.5,b.w),wv=mix(wa,wb,k);o=mix(a.w-2.*wa,b.w-2.*wb,k);
float sw=sin(k*3.14159);float an=r.y*6.283;p+=vec2(cos(an),sin(an))*sw*res.y*.09;
float n=smoothstep(r.x*.5,r.x*.5+.5,nz);vec2 q=vec2(r.y,r.w)*res;p=mix(p,q,n);s=mix(s,res.y*.013,n);o=mix(o,.5,n);
p+=vec2(sin(t*.9+an),cos(t*.8+an*1.7))*.7;
p.y+=sin(t*2.6-p.x*.028+r.y)*res.y*.008*wv*(1.-n);
vec2 d=p-ptr.xy;float l=length(d)+.001;float f=ptr.z;
float gl=fa*exp(-l*l/(f*f+1.))*(1.-n)*step(1.,f);p+=d/l*(1.-fa)*(1.-smoothstep(0.,f+.01,l))*f*.42;s*=1.+.42*gl;o=min(1.,o*(1.+.75*gl));
float lit=1.-smoothstep(sn.z-1.,sn.z+1.,distance(p,sn.xy));cl=mix(mix(lo,hi,smoothstep(.3,.95,o))+vec3(0.,.10,.10)*gl*smoothstep(.4,1.,o),vec3(0.),lit);o=o<.01?0.:mix(min(1.,.2+o*1.15),min(1.,.22+o),lit);
g=vec2(mod(r.z,8.),floor(r.z/8.));gl_Position=vec4(p/res*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);gl_PointSize=s*dpr;}`;
const FS=`precision mediump float;uniform sampler2D tx;varying float o;varying vec2 g;varying vec3 cl;void main(){float v=texture2D(tx,(g+gl_PointCoord)/8.).a*o;gl_FragColor=vec4(cl*v,v);}`;
const sh=(y,s)=>{const x=gl.createShader(y);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
const U=n=>gl.getUniformLocation(pr,n),u={};['res','ptr','m','nz','t','dpr','fa','sn','lo','hi'].forEach(n=>u[n]=U(n));
const L={a:gl.getAttribLocation(pr,'a'),b:gl.getAttribLocation(pr,'b'),r:gl.getAttribLocation(pr,'r')};
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const FF="'Anek Latin','Anek Devanagari','Anek Kannada','Anek Tamil','Anek Bangla','Anek Telugu',sans-serif";
const BIG="600 SIZEpx 'Noto Devanagari','Anek Latin',sans-serif",big=n=>BIG.replace('SIZE',n);/* large words */
const CH=[...'अआइकखगचजतनपमरलशसहಅಆಕಗಚಜತನಪಮರಲಸಹஅஆகசதநபமரলঅকগমসఅకగమసAGRSEKMaegknst'].slice(0,64);
function atlas(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#fff';x.textAlign='left';x.textBaseline='alphabetic';
 for(let i=0;i<64;i++){const ch=CH[i%CH.length];x.font=`700 100px ${FF}`;const q=x.measureText(ch),w=q.actualBoundingBoxLeft+q.actualBoundingBoxRight,h=q.actualBoundingBoxAscent+q.actualBoundingBoxDescent,z=Math.min(112/w,112/h);
  x.save();x.translate((i%8)*128+64,(i>>3)*128+64);x.scale(z,z);x.fillText(ch,q.actualBoundingBoxLeft-w/2,q.actualBoundingBoxAscent-h/2);x.restore()}
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}

/* Each scene is a small greyscale drawing on a 1000-unit square. One letter sits in every lit cell. */
const R=(x,a,X,Y,w,h,r=0)=>{x.fillStyle=`rgba(255,255,255,${a})`;x.beginPath();x.roundRect(X,Y,w,h,r);x.fill()};
const cut=(x,f)=>{x.globalCompositeOperation='destination-out';f();x.globalCompositeOperation='source-over'};
const ART={
 /* any photo shape: fitted into the square, standing on its bottom edge */
 portrait:x=>{const w=img.naturalWidth,h=img.naturalHeight,z=1000/Math.max(w,h);x.drawImage(img,(1000-w*z)/2,1000-h*z,w*z,h*z)},
 browser:x=>{R(x,.42,20,150,960,680,26);cut(x,()=>R(x,1,44,226,912,580,8));[66,104,142].forEach(X=>{cut(x,()=>R(x,1,X-3,175,28,28,14));R(x,1,X,178,22,22,11)});
   R(x,1,84,272,390,62);R(x,1,84,354,300,62);R(x,.45,84,446,340,16);R(x,.45,84,478,290,16);R(x,.95,84,526,150,48);
   R(x,.6,530,272,386,302);cut(x,()=>{x.beginPath();x.moveTo(530,574);x.lineTo(680,400);x.lineTo(770,500);x.lineTo(830,440);x.lineTo(916,540);x.lineTo(916,574);x.fill()});R(x,1,800,304,70,70,35);
   [84,372,660].forEach((X,i)=>R(x,[.8,.5,.3][i],X,626,256,150))},
 phone:x=>{R(x,.95,270,30,460,940,66);cut(x,()=>R(x,1,294,54,412,892,46));R(x,1,430,74,140,26,13);
   R(x,1,326,140,210,40);R(x,.45,326,196,150,16);R(x,.75,326,244,348,200,26);cut(x,()=>R(x,1,356,382,150,30));
   [0,1,2].forEach(i=>{R(x,1,326,480+i*92,62,62,31);R(x,.8,410,490+i*92,[200,160,230][i],18);R(x,.35,410,520+i*92,[140,190,110][i],14)});
   R(x,.3,326,790,348,2);[350,470,590].forEach((X,i)=>R(x,i?.4:1,X,838,60,60,18))},
 chat:x=>{const tail=(X,d,Y,a)=>{x.fillStyle=`rgba(255,255,255,${a})`;x.beginPath();x.moveTo(X,Y);x.lineTo(X+d*90,Y);x.lineTo(X,Y+74);x.fill()};
   R(x,.42,330,110,630,250,56);tail(890,-1,358,.42);cut(x,()=>{R(x,1,390,176,470,34,10);R(x,1,390,252,330,34,10)});
   R(x,1,40,480,760,330,64);tail(120,1,808,1);
   cut(x,()=>[50,110,180,90,220,150,240,120,190,80,140,60].forEach((h,i)=>R(x,1,104+i*54,645-h/2,30,h,10)))},
 type:x=>{x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';const a='A',b='अ';x.font=big(620);const wb=x.measureText(b).width;x.font=`700 620px ${FF}`;const wa=x.measureText(a).width,z=Math.min(1,980/(wa+wb+20));x.translate(500,700);x.scale(z,z);x.textAlign='left';x.fillText(a,-(wa+wb+20)/2,0);x.font=big(620);x.globalAlpha=.8;x.fillText(b,-(wa+wb+20)/2+wa+20,0)},
 tools:x=>{/* a pencil and a cursor: design and build */x.save();x.translate(300,420);x.rotate(.5);R(x,.5,-70,-330,140,96,22);R(x,1,-70,-214,140,400);cut(x,()=>{R(x,1,-28,-214,12,400);R(x,1,16,-214,12,400)});
   x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.moveTo(-70,204);x.lineTo(70,204);x.lineTo(26,310);x.lineTo(-26,310);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(-22,322);x.lineTo(22,322);x.lineTo(0,372);x.fill();x.restore();
   x.fillStyle='#fff';x.beginPath();[[560,190],[560,680],[672,580],[744,742],[826,706],[754,548],[900,540]].forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill()},
 glasses:x=>{/* his glasses */const w='rgba(255,255,255,';x.lineJoin='round';x.lineCap='round';
   const lens=m=>{x.save();if(m){x.translate(1000,0);x.scale(-1,1)}x.beginPath();x.moveTo(92,372);x.quadraticCurveTo(250,318,428,358);x.quadraticCurveTo(462,368,456,420);x.quadraticCurveTo(440,600,330,640);x.quadraticCurveTo(210,668,130,610);x.quadraticCurveTo(70,540,68,420);x.quadraticCurveTo(68,384,92,372);x.closePath();x.fillStyle=w+'.3)';x.fill();x.strokeStyle='#fff';x.lineWidth=42;x.stroke();x.restore()};
   lens(0);lens(1);x.strokeStyle='#fff';x.lineWidth=30;x.beginPath();x.moveTo(420,362);x.lineTo(580,362);x.moveTo(456,440);x.quadraticCurveTo(500,404,544,440);x.stroke();
   x.lineWidth=40;x.beginPath();x.moveTo(72,392);x.lineTo(22,366);x.moveTo(928,392);x.lineTo(978,366);x.stroke();
   x.strokeStyle=w+'.85)';x.lineWidth=24;[150,690].forEach(X=>{x.beginPath();x.moveTo(X,540);x.lineTo(X+100,430);x.stroke()})},
 wave:x=>{/* a voice: rounded bars that swell in the middle */for(let i=0;i<15;i++){const c=Math.exp(-(((i-7)/4.2)**2)),h=70+600*c*(.55+.45*Math.abs(Math.sin(i*1.9+.4)));R(x,.4+.6*c,62+i*60,500-h/2,36,h,18)}},
 hands:x=>{/* two hands reaching toward each other, on a 1000 x 312 canvas: a person (left, softer, his striped cuff) and AI (right, brighter). Fingertips nearly meet. */
  const one=(a,cuff)=>{x.fillStyle=`rgba(255,255,255,${a*.72})`;x.beginPath();x.moveTo(-90,118);x.lineTo(262,112);x.lineTo(262,206);x.lineTo(-90,222);x.fill();
   R(x,a,236,98,140,120,52);x.save();x.translate(360,124);x.rotate(-.05);R(x,a,-14,-15,134,31,15);x.restore();
   [[350,160,70],[344,186,62],[334,210,52]].forEach(([X,Y,L])=>R(x,a*.88,X,Y-12,L,25,12));
   x.save();x.translate(304,104);x.rotate(-.62);R(x,a,-12,-15,96,30,15);x.restore();
   if(cuff)cut(x,()=>{R(x,1,176,100,12,130);R(x,1,206,100,12,130)})};
  one(.6,1);x.save();x.translate(1000,22);x.scale(-1,1);one(1,0);x.restore()},
 hand:x=>{/* a friend's open hand, tilted to greet, with his striped sleeve */x.save();x.translate(500,560);x.rotate(-.21);
   R(x,.62,-185,-120,370,330,120);R(x,.62,-115,170,230,80);R(x,.9,-180,235,360,170,14);cut(x,()=>{R(x,1,-180,282,360,24);R(x,1,-180,338,360,24)});
   [[-138,320,-.13],[-46,375,-.04],[46,345,.05],[138,265,.16]].forEach(([X,l,a])=>{x.save();x.translate(X,-60);x.rotate(a);R(x,1,-37,-l,74,l+50,37);x.restore()});
   x.save();x.translate(-165,95);x.rotate(-.95);R(x,1,-40,-240,80,260,40);x.restore();
   cut(x,()=>{x.strokeStyle='#fff';x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(-150,10);x.quadraticCurveTo(-10,-30,150,0);x.moveTo(-135,90);x.quadraticCurveTo(10,50,125,105);x.moveTo(-55,195);x.quadraticCurveTo(-115,95,-70,-5);x.stroke()});x.restore()},
 word:x=>{x.fillStyle='#fff';x.font=big(400);x.textAlign='center';const z=Math.min(2.4,980/x.measureText(WORD).width);x.translate(500,500+110*z);x.scale(z,z);x.fillText(WORD,0,0)}
};
const art=panels.map(p=>ART[p.dataset.art]||ART.word);
/* A picture scene, read like the portrait: brightness per cell (lifted for dark objects), nothing on black, local contrast,
   then an optional voice wave as its own letters (flag 1: the shader sways them). */
function photo(i,n,m){const C=cfg[i],[cx,cy,cw,ch]=C.crop,ext=C.ext||0,H0=1000/asp[i],PW=1000/(1+ext),S=n*4,T=m*4,im=pics[i],o=[],c=document.createElement('canvas');c.width=S;c.height=T;
 const x=c.getContext('2d',{willReadFrequently:true}),z=S/1000;x.setTransform(z,0,0,z,0,0);
 if(im.naturalWidth){const nw=im.naturalWidth,nh=im.naturalHeight;x.drawImage(im,cx*nw,cy*nh,cw*nw,ch*nh,0,0,PW,H0)}let d;try{d=x.getImageData(0,0,S,T).data}catch(e){return o}
 const lum=new Float32Array(n*m).fill(-1),lift=C.lift||1,inv=!!C.inv;
 for(let v=0;v<m;v++)for(let w=0;w<n;w++){let L=0;for(let j=0;j<4;j++)for(let k=0;k<4;k++){const q=((v*4+j)*S+w*4+k)*4;L+=(d[q]*.3+d[q+1]*.59+d[q+2]*.11)/255*d[q+3]/255}L/=16;if(L>=.035){L=Math.pow(L,lift);lum[v*n+w]=inv?1-L*.92:L}}
 for(let v=0;v<m;v++)for(let w=0;w<n;w++){const L0=lum[v*n+w];if(L0<0)continue;let q=0,k=0;for(let y=-5;y<6;y++)for(let X=-5;X<6;X++){const V=v+y,U=w+X;if(V<0||U<0||V>=m||U>=n)continue;const zz=lum[V*n+U];if(zz>=0){q+=zz;k++}}
  const l=L0+.95*(L0-q/k),fade=box.tall?Math.pow(Math.max(0,Math.min(1,(m-1-v)/(m*.24))),1.5):1;o.push([w,v,fade*(.05+.95*Math.pow(Math.max(0,Math.min(1,(l-.1)/.68)),1.15)),0])}
 if(C.wave){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,S,T);x.setTransform(z,0,0,z,0,0);const X0=(C.wave[0]-cx)/cw*PW,Y0=(C.wave[1]-cy)/ch*H0;x.lineCap='round';x.lineJoin='round';
  [[70,.052,0,1,11],[46,.052,.45,.7,8],[24,.052,.9,.45,6]].forEach(([A,f,ph,al,lw])=>{x.strokeStyle=`rgba(255,255,255,${al})`;x.lineWidth=lw;x.beginPath();
   for(let X=X0;X<=990;X+=4){const u=(X-X0)/(990-X0),Y=Y0+A*Math.pow(Math.sin(Math.PI*u),.6)*Math.sin((X-X0)*f+ph);X===X0?x.moveTo(X,Y):x.lineTo(X,Y)}x.stroke()});
  d=x.getImageData(0,0,S,T).data;for(let v=0;v<m;v++)for(let w=0;w<n;w++){if(lum[v*n+w]>=0)continue;let A=0;for(let j=0;j<4;j++)for(let k=0;k<4;k++)A+=d[((v*4+j)*S+w*4+k)*4+3]/255;A/=16;if(A>.18)o.push([w,v,A,1])}}
 return o}
let flat=false;/* true when the browser may not read the photo (it sits on another domain): show it as it is */
let N=0,bufs=[],rb=gl.createBuffer();
function build(){const base=box.tall?72:86,list=[],pc=box.s/Math.round(base*1.62)*(box.tall?1.12:1),grid=i=>pics[i]?Math.min(230,Math.round(bx[i].w/pc)):i?Math.max(26,Math.min(Math.round(base*(asp[i]>1?asp[i]*.6:1)),Math.round(bx[i].w/(box.tall?5.5:8.5)))):Math.round(base*1.62),rows=i=>i?Math.round(grid(i)/asp[i]):grid(i);
 art.forEach((f,i)=>{if(pics[i]){list.push(photo(i,grid(i),rows(i)));return}const n=grid(i),m=rows(i),lum=new Float32Array(n*m).fill(-1);const c=document.createElement('canvas');const S=n*4,T=m*4;c.width=S;c.height=T;const x=c.getContext('2d',{willReadFrequently:true});x.scale(S/1000,S/1000);f(x);const o=[];let d;try{d=x.getImageData(0,0,S,T).data}catch(e){flat=true;list.push(o);return}
  for(let v=0;v<m;v++)for(let w=0;w<n;w++){let A=0,Lm=0;for(let j=0;j<4;j++)for(let k=0;k<4;k++){const q=((v*4+j)*S+w*4+k)*4,al=d[q+3]/255;A+=al;Lm+=al*(i?1:(d[q]*.62+d[q+1]*.33+d[q+2]*.05)/255)}A/=16;Lm/=16;
   if(A<.16)continue;if(i)o.push([w,v,Lm]);else lum[v*n+w]=A<.97?Math.min(.16,Lm/A):Lm/A}
  if(!i)for(let v=0;v<n;v++)for(let w=0;w<n;w++){let L0=lum[v*n+w];if(L0<0)continue;if(v<n*.33)for(let y=-3;y<4;y++)for(let x=-3;x<4;x++)if(!(lum[(v+y)*n+w+x]>=0))L0=Math.min(L0,.16);let q=0,k=0;for(let y=-5;y<6;y++)for(let x=-5;x<6;x++){const V=v+y,X=w+x;if(V<0||X<0||V>=n||X>=n)continue;const z=lum[V*n+X];if(z>=0){q+=z;k++}}
   const l=L0+.95*(L0-q/k);const fade=box.tall?Math.max(0,Math.min(1,(n-1-v)/(n*.16))):1;/* phones: the portrait melts into the field at its bottom edge */
   o.push([w,v,fade*(L0<=.16?.09:.05+.95*Math.pow(Math.max(0,Math.min(1,(l-.14)/.74)),1.7))])}
  list.push(o)});
 N=Math.max(...list.map(o=>o.length));
 const shuf=o=>{for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}return o};
 bufs.forEach(b=>gl.deleteBuffer(b));
 bufs=list.map((o,i)=>{shuf(o);const B=bx[i],cell=B.w/grid(i);const F=new Float32Array(N*4);
  for(let k=0;k<N;k++){const e=o[k];if(e){const l=Math.min(1,e[2]);const ph=!i||pics[i];F.set([B.x+(e[0]+.5)*cell,B.y+(e[1]+.5)*cell,cell*(e[3]?.8+.5*l:ph?.5+.82*l:.72+.5*l),e[3]?2.4+.6*l:ph?.16+.84*l:.25+.75*l],k*4)}
   else F.set([Math.random()*W,Math.random()*H,cell*.9,0],k*4)}
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,F,gl.STATIC_DRAW);return b});
 seed()}
function seed(){const F=new Float32Array(N*4);for(let k=0;k<N;k++)F.set([Math.random(),Math.random(),Math.random()*64|0,Math.random()],k*4);gl.bindBuffer(gl.ARRAY_BUFFER,rb);gl.bufferData(gl.ARRAY_BUFFER,F,gl.STATIC_DRAW)}
const at=(l,b)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,0,0)};

let ps=0,pv=0,t0=performance.now(),gen=t0,ptr=null,px=0,py=0,pr2=0,ready=false;
function layout(){size();cv.width=W*D;cv.height=H*D;gl.viewport(0,0,cv.width,cv.height);build();px=box.x+box.s*.48;py=box.y+box.s*.4}
function frame(now){requestAnimationFrame(frame);if(!ready||document.hidden)return;
 const p=prog();/* the drawings follow the scroll on a spring: they carry speed and settle with a small overshoot */
 if(still)ps=p;else{pv=(pv+(p-ps)*.045)*.76;ps=Math.max(0,p-.25,Math.min(p+.25,ps+pv))}const i=Math.min(LAST-1,Math.floor(ps)),f=ps-i,e=Math.max(0,Math.min(1,(f-.16)/.68));panel(pick(p));sky(p);
 const m=still?(f<.5?0:1):e,t=(now-t0)/1000,nz=still?0:Math.max(0,1-(now-gen)/2600);
 /* Portrait: the pointer is a light (drifts by itself when idle). Every other scene: the pointer parts the letters. */
 const fa=i===0?1-Math.min(1,m*3):0;
 const idle=!ptr||now-ptr.t>2600,tx=idle?box.x+box.s*(.5+(still?0:.22*Math.sin(t*.5))):ptr.x,ty=idle?box.y+box.s*(.4+(still?0:.1*Math.sin(t*.77))):ptr.y;
 px+=(tx-px)*.1;py+=(ty-py)*.1;
 const want=fa>.5?(nz>.02?0:box.s*.2):(idle?0:box.s*.11);pr2+=(want-pr2)*.09;
 if(flat)img.style.opacity=p<.5?1-nz:0;
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);at(L.a,bufs[i]);at(L.b,bufs[i+1]);at(L.r,rb);
 gl.uniform2f(u.res,W,H);gl.uniform3f(u.ptr,px,py,pr2);gl.uniform1f(u.m,m);gl.uniform1f(u.nz,nz);gl.uniform1f(u.t,still?0:t);gl.uniform1f(u.dpr,D);gl.uniform1f(u.fa,fa);gl.uniform3f(u.sn,sx,sy,sr);gl.uniform3f(u.lo,...OR.map(v=>v/255));gl.uniform3f(u.hi,...OR.map((v,n)=>(v+(YE[n]-v)*.85)/255));
 gl.drawArrays(gl.POINTS,0,N)}
const mv=e=>{const b=stage.getBoundingClientRect();ptr={x:e.clientX-b.left,y:e.clientY-b.top,t:performance.now()}};
addEventListener('pointermove',mv,{passive:true});addEventListener('pointerdown',mv,{passive:true});
addEventListener('touchmove',e=>mv(e.touches[0]),{passive:true});
$('#re').onclick=()=>{seed();gen=performance.now();pr2=0;ptr=null};
let rt,lw=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(stage.clientWidth===lw&&Math.abs(stage.clientHeight-H)<2)return;lw=stage.clientWidth;layout()},120)});
const fonts=Promise.all([['Latin','A'],['Devanagari','अ'],['Kannada','ಅ'],['Tamil','அ'],['Bangla','অ'],['Telugu','అ']].map(([n,s])=>document.fonts.load(`700 40px 'Anek ${n}'`,s)).concat(document.fonts.load(big(40),'अ'))).catch(()=>{});
Promise.all([img.decode().catch(()=>{}),...pics.filter(Boolean).map(im=>im.decode().catch(()=>{})),Promise.race([fonts,new Promise(r=>setTimeout(r,2500))])]).then(()=>{atlas();layout();lw=W;gen=performance.now();ready=true});
requestAnimationFrame(frame);
})();
