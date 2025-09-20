/* --- PRELOADER --- */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  preloader.style.opacity = '0';
  setTimeout(() => preloader.style.display = 'none', 700);
});

/* --- TYPEWRITER --- */
(function(){
  const el = document.querySelector('.typewrite');
  if(!el) return;
  const words = ['Hazlo', 'Actúa', 'Transforma'];
  let i = 0, cur = '', isDeleting = false;

  function tick(){
    const word = words[i % words.length];
    cur = isDeleting ? word.substring(0, cur.length - 1) : word.substring(0, cur.length + 1);
    el.textContent = cur;

    let delay = isDeleting ? 80 : 120;
    if(!isDeleting && cur === word){ delay = 1200; isDeleting = true; }
    if(isDeleting && cur === ''){ isDeleting = false; i++; delay = 300; }

    setTimeout(tick, delay);
  }
  tick();
})();

/* --- INTERSECTION OBSERVER PARA ANIMACIONES --- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in-view'); });
},{ threshold:0.12 });
document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

/* --- PARTICULAS SIMPLES (canvas) --- */
(function(){
  const canvas = document.getElementById('particles');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize(){
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const particles = [];
  for(let i=0; i<40; i++){
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      alpha: Math.random() * 0.6 + 0.1,
      dx: (Math.random() - 0.5) * 0.2,
      dy: -Math.random() * 0.15
    });
  }

  function draw(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for(const p of particles){
      p.x += p.dx; p.y += p.dy;
      if(p.y < 0) p.y = canvas.height;
      if(p.x < 0) p.x = canvas.width;
      if(p.x > canvas.width) p.x = 0;
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* --- SMOOTH SCROLL --- */
document.querySelectorAll('a[href^=\"#\"]').forEach(a => {
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({ behavior:'smooth', block:'start' });
    }
  });
});

/* --- LAZY LOADING para imágenes --- */
if('loading' in HTMLImageElement.prototype){
  document.querySelectorAll('img[loading=\"lazy\"]').forEach(i => {
    // soporte nativo, no se requiere código extra
  });
}
