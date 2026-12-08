
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const cards=[...document.querySelectorAll('.cat')];const search=document.getElementById('search');search.addEventListener('input',()=>{let n=0;cards.forEach(c=>{c.hidden=!norm(c.dataset.search).includes(norm(search.value.trim()));if(!c.hidden)n++;});document.getElementById('empty').hidden=n!==0;});const items=document.getElementById('items');cards.forEach(c=>c.querySelector('button').addEventListener('click',()=>{const line='Departamento: '+c.dataset.name;if(!items.value.includes(line))items.value+=(items.value.trim()?'\n':'')+line+'\n';document.getElementById('orcamento').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});items.focus({preventScroll:true});}));document.getElementById('quoteform').addEventListener('submit',e=>{e.preventDefault();const msg='Olá, Ribeiro Construções! Gostaria de consultar um orçamento.\n\n'+items.value.trim()+(document.getElementById('bairro').value.trim()?'\n\nBairro/região: '+document.getElementById('bairro').value.trim():'');const link='https://wa.me/5519995758798?text='+encodeURIComponent(msg);window.open(link,'_blank','noopener,noreferrer');});const dlg=document.getElementById('strategyDialog');document.getElementById('strategy').addEventListener('click',()=>dlg.showModal());document.getElementById('closeDialog').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
document.querySelectorAll('.cat-gallery-link').forEach(link=>link.addEventListener('click',()=>{const group=document.getElementById(link.hash.slice(1));if(group)group.open=true;}));
function openGalleryHash(){const group=document.getElementById(location.hash.slice(1));if(group&&group.classList.contains('gallery-group'))group.open=true;}
window.addEventListener('hashchange',openGalleryHash);openGalleryHash();

// V0.4: expose enhanced controls only after their handlers are installed.
document.documentElement.classList.add('commerce-ready');
document.querySelector('.search').hidden = false;
const status = document.querySelector('.search-status');
search.addEventListener('input', () => {
  const visible = cards.filter(card => !card.hidden);
  status.textContent = `${visible.length} departamento${visible.length === 1 ? '' : 's'} encontrado${visible.length === 1 ? '' : 's'}.`;
  document.querySelectorAll('.department-index a').forEach((link, index) => { link.hidden = cards[index].hidden; });
});
// Lightbox preserves each original asset link as a no-JavaScript fallback.
const imageDialog = document.getElementById('imageDialog');
const galleryLinks = [...document.querySelectorAll('.gallery-grid a')];
let gallerySet = [], currentImage = 0, opener;
const showImage = index => {
  currentImage = (index + gallerySet.length) % gallerySet.length;
  const link = gallerySet[currentImage];
  const figure = link.closest('figure');
  const source = link.querySelector('img');
  const image = imageDialog.querySelector('img');
  image.src = link.href; image.alt = source.alt;
  document.getElementById('imageTitle').textContent = source.alt;
  document.getElementById('imageCaption').textContent = `${currentImage + 1} / ${gallerySet.length} • ${figure.querySelector('figcaption').textContent}`;
  imageDialog.querySelectorAll('[data-prev],[data-next]').forEach(button => { button.disabled = gallerySet.length === 1; });
};
galleryLinks.forEach(link => link.addEventListener('click', event => {
  event.preventDefault(); opener = link;
  gallerySet = [...link.closest('.gallery-grid').querySelectorAll('a')];
  showImage(gallerySet.indexOf(link)); imageDialog.showModal();
}));
imageDialog.querySelector('.close').addEventListener('click', () => imageDialog.close());
imageDialog.querySelector('[data-prev]').addEventListener('click', () => showImage(currentImage - 1));
imageDialog.querySelector('[data-next]').addEventListener('click', () => showImage(currentImage + 1));
imageDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') { event.preventDefault(); showImage(currentImage + 1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(currentImage - 1); }
});
imageDialog.addEventListener('click', event => { if (event.target === imageDialog) imageDialog.close(); });
imageDialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
