
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>1-Math.pow(1-t,3),lerp=(a,b,t)=>a+(b-a)*t;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* galaxy — three.js streak vortex */
const cv=$('#galaxy');
const ST={fun:0,core:0,x:0,y:1.5,z:3,lx:0,ly:.1,al:1,spin:0};
const TG={...ST};
let GL=null;
try{GL=initGalaxy()}catch(e){console.warn('WebGL galaxy unavailable',e)}
function initGalaxy(){
  const r=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:true,powerPreference:'high-performance'});
  const pr=Math.min(2,devicePixelRatio||1);r.setPixelRatio(pr);r.setClearColor(0x000000,0);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.01,60);
  const small=innerWidth<700,N=small?20000:52000,M=small?12000:30000;
  const U={uTime:{value:0},uSpin:{value:0},uFunnel:{value:0},uScale:{value:2.9},uAlpha:{value:1},uPix:{value:pr}};
  const VS=`attribute float aR,aA,aS,aSide,aY,aB,aT;
  uniform float uTime,uSpin,uFunnel,uScale,uAlpha,uPix;varying float vA;
  void main(){
    float rr=aR;
    float re=rr*(1.0-uFunnel*0.30*exp(-rr*2.5));
    float om=aS*0.55/pow(rr+0.06,1.05);
    float ang=aA+(uTime*0.12+uSpin)*om;
    ang-=aSide*aT*(0.03+0.02*om);
    float y=-uFunnel*1.25*exp(-re*3.2)+aY*(0.012+0.04*re)*(1.0-uFunnel*0.6);
    vec3 p=vec3(cos(ang)*re*uScale,y,sin(ang)*re*uScale);
    vA=aB*(1.0-aSide*0.95)*(1.0-smoothstep(0.65,1.0,rr))*(0.22+1.1*exp(-rr*4.0))*uAlpha;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.0);
    #ifdef IS_POINT
    gl_PointSize=uPix*(0.9+aB*1.3);
    #endif
  }`;
  const FS=`varying float vA;
  void main(){
    #ifdef IS_POINT
    vec2 c=gl_PointCoord-0.5;float d=length(c);if(d>0.5)discard;
    gl_FragColor=vec4(vec3(1.0),vA*smoothstep(0.5,0.1,d));
    #else
    gl_FragColor=vec4(vec3(1.0),vA);
    #endif
  }`;
  const mat=pt=>new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,defines:pt?{IS_POINT:1}:{}});
  function build(n,verts,trail){
    const c=n*verts,g=new THREE.BufferGeometry();
    const A={aR:new Float32Array(c),aA:new Float32Array(c),aS:new Float32Array(c),aSide:new Float32Array(c),aY:new Float32Array(c),aB:new Float32Array(c),aT:new Float32Array(c)};
    for(let i=0;i<n;i++){
      const rr=.03+Math.pow(Math.random(),.8)*.97,an=Math.random()*6.2832,sp=.6+Math.random()*.8,y=Math.random()*2-1,b=.25+Math.random()*.75,t=trail?.25+Math.pow(Math.random(),3)*3.2:0;
      for(let v=0;v<verts;v++){const k=i*verts+v;A.aR[k]=rr;A.aA[k]=an;A.aS[k]=sp;A.aSide[k]=v;A.aY[k]=y;A.aB[k]=b;A.aT[k]=t}
    }
    g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(c*3),3));
    for(const k in A)g.setAttribute(k,new THREE.BufferAttribute(A[k],1));
    return g;
  }
  const lines=new THREE.LineSegments(build(N,2,true),mat(false));lines.frustumCulled=false;scene.add(lines);
  const dots=new THREE.Points(build(M,1,false),mat(true));dots.frustumCulled=false;scene.add(dots);
  const sp=new Float32Array(1800*3);for(let i=0;i<1800;i++){const u=Math.random()*6.283,v=Math.acos(2*Math.random()-1),R=25;sp[i*3]=R*Math.sin(v)*Math.cos(u);sp[i*3+1]=R*Math.cos(v);sp[i*3+2]=R*Math.sin(v)*Math.sin(u)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
  scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:1.3*pr,sizeAttenuation:false,transparent:true,opacity:.55,depthWrite:false})));
  const gc=document.createElement('canvas');gc.width=gc.height=256;const gx=gc.getContext('2d'),gr=gx.createRadialGradient(128,128,0,128,128,128);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.12,'rgba(255,255,255,.85)');gr.addColorStop(.35,'rgba(210,225,255,.28)');gr.addColorStop(1,'rgba(255,255,255,0)');gx.fillStyle=gr;gx.fillRect(0,0,256,256);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(gc),transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,opacity:0}));scene.add(glow);
  const glow2=glow.clone();glow2.material=glow.material.clone();scene.add(glow2);
  function resize(){const w=innerWidth,h=innerHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1?62:45;cam.updateProjectionMatrix()}
  resize();addEventListener('resize',resize);
  let mx=0,my=0,sx=0,sy2=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  return{render(t){
    for(const k in ST)ST[k]+=(TG[k]-ST[k])*(k==='spin'?1:.07);
    sx+=(mx-sx)*.05;sy2+=(my-sy2)*.05;
    U.uTime.value=reduce?0:t*.001;U.uSpin.value=ST.spin;U.uFunnel.value=ST.fun;U.uAlpha.value=ST.al;
    cam.position.set(ST.x+sx*.35,ST.y-sy2*.2,ST.z);cam.lookAt(ST.lx,ST.ly,0);
    const cy=-ST.fun*1.2;glow.position.set(0,cy,0);glow2.position.set(0,cy,0);
    glow.scale.setScalar(.8+ST.core*3.2);glow.material.opacity=Math.min(1,ST.core*1.1);
    glow2.scale.setScalar(.25+ST.core*.9);glow2.material.opacity=Math.min(1,ST.core*1.4);
    r.render(scene,cam);
  }};
}

/* helpers */
const hero=$('.hero'),h1=$('#h1'),lede=$('#lede'),hint=$('#hint');
const words=(()=>{const p=$('#stmt');p.innerHTML=p.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');return $$('#stmt .w')})();
const stmtEl=$('#stmt');
const cards=$$('.case .card'),cases=$$('.case');
const svc=$('#svc'),track=$('#track'),scs=$$('.sc'),sbar=$('#sbar'),svcN=$('#svcN');
const shapes=$$('.card [data-p]');

function frame(t){
  const sy=scrollY,vh=innerHeight,vw=innerWidth;
  $('#prog').style.transform=`scaleX(${sy/(document.documentElement.scrollHeight-vh)})`;

  /* hero */
  const heroEnd=hero.offsetHeight-vh,hp=clamp(sy/heroEnd);
  const a=ease(clamp(hp/.22));
  const z=clamp(hp/.6),zz=z*z*(3-2*z);
  h1.style.transform=`scale(${1+Math.pow(zz,1.6)*14})`;
  h1.style.opacity=1-clamp((z-.45)/.55);
  h1.style.filter=`blur(${clamp((z-.5)/.5)*14}px)`;
  lede.style.opacity=1-clamp(hp/.1);hint.style.opacity=1-clamp(hp/.06);
  /* galaxy state: flat disk -> funnel -> dive into core -> calm backdrop */
  if(GL){
    const f=ease(clamp(hp/.3)),d=ease(clamp((hp-.22)/.32)),c=ease(clamp((sy-heroEnd)/(vh*1.1)));
    const m=(a,b)=>lerp(a,b,c);
    TG.fun=m(f,.5);TG.core=m(d,.2);TG.al=m(1,.8);
    TG.x=m(.15*d,.4);TG.y=m(lerp(1.5,1.7,d),2.5);TG.z=m(lerp(3,1,d),2.4);TG.ly=m(lerp(.1,-1.15,d),-.6);TG.lx=m(0,-1.1+Math.sin(sy*.0007)*.7);
    TG.spin=sy*.0005;
    GL.render(t);
  }

  /* statement words */
  const sr=stmtEl.getBoundingClientRect(),sp=clamp((vh*.85-sr.top)/(sr.height+vh*.3));
  words.forEach((w,i)=>{w.style.opacity=clamp(.14+(sp*1.25*words.length-i)/3*.86,.14,1)});

  /* cases */
  cards.forEach((c,i)=>{
    const nx=cases[i+1];let s=1,b=1;
    if(nx){const r=clamp(nx.getBoundingClientRect().top/vh);s=1-(1-r)*.07;b=1-(1-r)*.55}
    c.style.transform=`scale(${s})`;c.style.filter=`brightness(${b})`;
  });
  shapes.forEach(s=>{const r=s.parentElement.getBoundingClientRect(),k=(r.top+r.height/2-vh/2)/vh;s.style.transform=(s.classList.contains('dev')?'translate(-50%,-50%) ':'')+`translateY(${k*parseFloat(s.dataset.p)*-400}px)`});

  /* services */
  const sp2=clamp(-svc.getBoundingClientRect().top/(svc.offsetHeight-vh));
  const max=track.scrollWidth-vw+vw*.06;
  track.style.transform=`translateX(${-sp2*max}px)`;
  sbar.style.width=sp2*100+'%';
  const idx=Math.round(sp2*(scs.length-1));
  scs.forEach((s,i)=>{s.classList.toggle('on',i===idx);s.classList.toggle('dim',Math.abs(i-idx)>1)});
  svcN.textContent=String(idx+1).padStart(2,'0');
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
$$('.rv,.rule,.team h2,.foot h2').forEach(e=>io.observe(e));
/* counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const n=+e.target.dataset.n,s=e.target.dataset.s||'',t0=performance.now();
  (function up(t){const k=ease(clamp((t-t0)/1800));e.target.textContent=Math.round(n*k)+s;if(k<1)requestAnimationFrame(up)})(t0)}),{threshold:.6});
$$('[data-n]').forEach(e=>cio.observe(e));
/* team */
const cols=['#c6ff3d','#ff5fa2','#6d5bff','#ffb36b','#3dd6a3','#f3f1ea','#8fb8ff','#ff8a8a'],ini='DNPSV';
$('#faces').innerHTML=[...ini].map((c,i)=>`<span class="face rv" style="--c:${cols[i]};--d:${i*.06}s">${c}</span>`).join('')+'<a class="face rv" style="--c:transparent;border:1px dashed var(--dim);color:var(--ink);--d:.5s" href="#contact">+</a>';
$$('#faces .face').forEach(e=>io.observe(e));
/* glare */
$$('.plan').forEach(p=>{p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;p.style.setProperty('--mx',x*100+'%');p.style.setProperty('--my',y*100+'%');p.style.transform=`perspective(900px) rotateY(${(x-.5)*8}deg) rotateX(${(.5-y)*8}deg)`});p.addEventListener('pointerleave',()=>p.style.transform='')});
/* menu */
const bgb=$("#bg"),mn=$("#menu");bgb.onclick=()=>{mn.classList.toggle("open");bgb.classList.toggle("x")};$$("#menu a").forEach(a=>a.onclick=()=>{mn.classList.remove("open");bgb.classList.remove("x")});
/* faq */
$$('.fq button').forEach(b=>b.onclick=()=>{const f=b.parentElement,o=f.classList.contains('open');$$('.fq').forEach(x=>x.classList.remove('open'));if(!o)f.classList.add('open')});
