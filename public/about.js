
/* ABOUT ME — edit this block with your own details. Photo: any image URL or a file next to index.html */
(function(){
  const ABOUT={
    name:'Rushabh Khope',
    role:'Senior Software Engineer',
    quote:"Hi, I'm Rushabh. I build scalable products that look right and ship fast.",
    text:'Senior Software Engineer and full-stack developer with 5.2+ years of experience building and maintaining large, high-quality, scalable applications for company clients. Strong in React, TypeScript, Node.js, Nest.js, PostgreSQL and AWS, with end-to-end ownership, code reviews and architecture decisions in Agile/Scrum teams, and hands-on experience with AI-powered, agent-based development using Claude Code and MCP.',
    tag:'Pune, India',
    photo:'https://vzakwdg3hi8fw5ou.private.blob.vercel-storage.com/assets/WhatsApp%20Image%202026-12-25%20at%206.43.55%20PM.jpeg?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfVnphS3dkZzNoSThGdzVvVSIsIm93bmVySWQiOiJ0ZWFtX1dTWm4wdWQzd054THhuQzhNam5lc3N5OSIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk4MjQ4NzI0MTA3LCJpYXQiOjE3OTgyMDU1MjQyMTZ9.Vm_BuzqF9bF73WQl2-wMgPH0u12Kuxp3OQ_MNs5GNvk&vercel-blob-signature=xx9SZV6OTB1rvx0jDsgh_xTMrivY99Hsj6Xl2NSKPqk',
    photoFallback:'/me.jpg'
  };
  const $=s=>document.querySelector(s);
  $('#abQ').textContent=ABOUT.quote;$('#abName').textContent=ABOUT.name;$('#abRole').textContent=ABOUT.role;$('#abTxt').textContent=ABOUT.text;$('#abTag').textContent=ABOUT.tag;
  const cv=$('#abCv'),cx=cv.getContext('2d'),W=cv.width,H=cv.height;
  const CS=20,CW=Math.ceil(W/CS),CH=Math.ceil(H/CS),thr=[];
  for(let y=0;y<CH;y++)for(let x=0;x<CW;x++)thr.push(Math.min(1,(1-x/CW)*.55+Math.random()*.45));
  // offscreen buffers: sharp image + tiny version for pixel blocks
  const sharp=document.createElement('canvas');sharp.width=W;sharp.height=H;
  const tiny=document.createElement('canvas');tiny.width=CW;tiny.height=CH;
  let ready=false,last=-1;
  function placeholder(c){const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#cfcdc6');gr.addColorStop(1,'#8d8b86');g.fillStyle=gr;g.fillRect(0,0,W,H);
    g.fillStyle='#2b2a28';g.beginPath();g.arc(W/2,H*.38,W*.2,0,7);g.fill();g.beginPath();g.ellipse(W/2,H*1.02,W*.42,H*.36,0,Math.PI,0);g.fill();
    g.fillStyle='#111';for(let i=0;i<14;i++){g.beginPath();g.arc(W/2+Math.cos(i/14*6.28)*W*.2,H*.38+Math.sin(i/14*6.28)*W*.2-6,26,0,7);g.fill()}}
  function build(img){const g=sharp.getContext('2d');
    if(img){const r=Math.max(W/img.width,H/img.height),w=img.width*r,h=img.height*r;g.drawImage(img,(W-w)/2,(H-h)*.3,w,h)}else placeholder(sharp);
    tiny.getContext('2d').drawImage(sharp,0,0,CW,CH);ready=true;last=-1;draw(p())}
  if(ABOUT.photo){const im=new Image();im.onload=()=>build(im);im.onerror=()=>{if(ABOUT.photoFallback&&im.src!==new URL(ABOUT.photoFallback,location.href).href){im.src=ABOUT.photoFallback}else build(null)};im.src=ABOUT.photo}else build(null);
  function p(){const r=cv.getBoundingClientRect(),vh=innerHeight;return Math.min(1,Math.max(0,(vh*.9-r.top)/(vh*.62)))}
  function draw(pr){
    if(!ready)return;const q=Math.round(pr*200);if(q===last)return;last=q;
    cx.fillStyle='#e9e7e0';cx.fillRect(0,0,W,H);
    const t=cx.getImageData?0:0;
    const e=pr*1.22-.12; // sweep with soft edge
    cx.imageSmoothingEnabled=false;
    for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){
      const th=thr[y*CW+x],d=e-th;
      if(d>=.1){cx.drawImage(sharp,x*CS,y*CS,CS,CS,x*CS,y*CS,CS,CS)}
      else if(d>0){cx.drawImage(tiny,x,y,1,1,x*CS,y*CS,CS,CS)}
    }
  }
  const loop=()=>{draw(p());requestAnimationFrame(loop)};requestAnimationFrame(loop);
  // hover: re-dissolve the face for a moment
  let hv=0;cv.parentElement.addEventListener('pointerenter',()=>{hv=performance.now()});
})();
