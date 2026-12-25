
(function(){
  const b=document.getElementById('bgp'),a=document.getElementById('bgm');
  const FALLBACK='/tank.mp3';a.src='https://vzakwdg3hi8fw5ou.private.blob.vercel-storage.com/tank.mp3?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfVnphS3dkZzNoSThGdzVvVSIsIm93bmVySWQiOiJ0ZWFtX1dTWm4wdWQzd054THhuQzhNam5lc3N5OSIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk4MjQ4ODEzMjg1LCJpYXQiOjE3OTgyMDU2MTMzOTV9.bU_m198a6T92w49L-imHHgLzBiPYEmP6NWDCjjGa0tU&vercel-blob-signature=ptBho7oLABzMkJDNQSSA6_R3K72fe6JlD-7IxyA8MQA';
  a.addEventListener('error',()=>{if(a.src!==new URL(FALLBACK,location.href).href){a.src=FALLBACK;a.load();if(!userPaused)a.play().catch(()=>{})}});a.volume=.7;
  let userPaused=false;
  const ui=on=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Pause background music':'Play background music')};
  const start=()=>a.play().then(()=>{ui(true);off()}).catch(()=>{});
  const evs=['pointerdown','keydown','touchstart','wheel','scroll'];
  const arm=e=>{if(userPaused||(e&&b.contains(e.target)))return;start()};
  const off=()=>evs.forEach(n=>removeEventListener(n,arm,true));
  evs.forEach(n=>addEventListener(n,arm,{capture:true,passive:true}));
  start();
  a.addEventListener('pause',()=>{if(!a.ended)ui(false)});
  a.addEventListener('play',()=>ui(true));
  b.addEventListener('click',()=>{
    if(a.paused){userPaused=false;a.play().catch(()=>{})}
    else{userPaused=true;off();a.pause()}
  });
})();
