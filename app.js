const cards = document.querySelectorAll('.card');
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbTitle = document.getElementById('lbTitle');
const lbOpen = document.getElementById('lbOpen');

function openLb(src, title){
  lb.setAttribute('aria-hidden','false');
  lbImg.src = src;
  lbTitle.textContent = title || 'Fiche';
  lbOpen.href = src;
  document.body.style.overflow = 'hidden';
}
function closeLb(){
  lb.setAttribute('aria-hidden','true');
  lbImg.src = '';
  document.body.style.overflow = '';
}

cards.forEach(c => {
  const src = c.dataset.src;
  const title = c.querySelector('h2')?.textContent || 'Fiche';
  const thumb = c.querySelector('.thumb');
  if (thumb && src){
    thumb.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,.10), rgba(0,0,0,.78)), url('${src}')`;
  }
  c.addEventListener('click', () => openLb(src, title));
});

lb.addEventListener('click', (e) => {
  if (e.target?.dataset?.close === '1') closeLb();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lb.getAttribute('aria-hidden') === 'false') closeLb();
});

document.getElementById('how')?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('GitHub Pages : mets index.html + assets/ + .nojekyll A LA RACINE du depot (pas dans un sous-dossier). Settings > Pages > Deploy from a branch (main) / root.');
});
