// live clock
function tickClock(){
  const el = document.getElementById('clock');
  if(!el) return;
  const d = new Date();
  const hh = String(d.getUTCHours()).padStart(2,'0');
  const mm = String(d.getUTCMinutes()).padStart(2,'0');
  const ss = String(d.getUTCSeconds()).padStart(2,'0');
  el.textContent = `${hh}:${mm}:${ss} UTC`;
}
tickClock();
setInterval(tickClock, 1000);

// (reveal animation intentionally omitted — memo must be screenshot-able top to bottom)

// smooth scroll for TOC
document.querySelectorAll('.hero__toc a').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if(href && href.startsWith('#')){
      const t = document.querySelector(href);
      if(t){
        e.preventDefault();
        t.scrollIntoView({behavior:'smooth', block:'start'});
      }
    }
  });
});
