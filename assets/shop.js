(function(){
"use strict";

const body = document.body;
const CAT = body.dataset.cat || null;
const isNewIn = body.dataset.newin === '1';
const isAll = body.dataset.all === '1';
const qs = new URLSearchParams(location.search);

const state = {
  category: CAT,
  subcategory: qs.get('sub') || null,
  search: qs.get('q') || '',
  genders: new Set(),
  sizes: new Set(),
  colors: new Set(),
  priceRange: null,
  sort: qs.get('sort') || (isNewIn ? 'newest' : 'featured')
};

const PRICE_RANGES = [
  {label:'Under ₹999', test:p => p.price < 999},
  {label:'₹999 – ₹1999', test:p => p.price >= 999 && p.price <= 1999},
  {label:'₹1999 – ₹2999', test:p => p.price > 1999 && p.price <= 2999},
  {label:'Above ₹2999', test:p => p.price > 2999}
];

function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function pageUrl(cat){ return cat.toLowerCase() + '.html'; }

function pageTitleText(){
  if(state.subcategory) return state.subcategory;
  if(isNewIn) return 'New In';
  if(isAll) return 'All Products';
  if(CAT) return CATEGORIES[CAT].label;
  return 'All Products';
}

document.title = pageTitleText() + ' — MARVIQ';
document.getElementById('pageTitle').textContent = pageTitleText();

/* Breadcrumb */
const crumbs = document.getElementById('crumbs');
let crumbHtml = '<a href="index.html">Home</a><span>/</span>';
if(CAT){
  crumbHtml += `<a href="${pageUrl(CAT)}">${esc(CATEGORIES[CAT].label)}</a>`;
  if(state.subcategory) crumbHtml += `<span>/</span><b>${esc(state.subcategory)}</b>`;
}else{
  crumbHtml += `<b>${esc(pageTitleText())}</b>`;
}
crumbs.innerHTML = crumbHtml;

/* Sub-category chips */
const chipsEl = document.getElementById('subChips');
if(chipsEl && CAT){
  chipsEl.innerHTML = CATEGORIES[CAT].subcats.map(s =>
    `<a class="sub-chip${state.subcategory===s?' active':''}" href="${pageUrl(CAT)}?sub=${encodeURIComponent(s)}">${esc(s)}</a>`
  ).join('');
}

function resetFilterState(){
  state.genders.clear(); state.sizes.clear(); state.colors.clear();
  state.priceRange = null;
}

function renderFilters(){
  const el = document.getElementById('filters');
  if(!el) return;
  let html = '';

  if(!CAT){
    html += `<div class="filter-group"><h4>Category</h4><div class="filter-list">`;
    html += CAT_ORDER.map(key => `<label class="filter-opt"><input type="checkbox" data-f="category" value="${key}" ${state.category===key?'checked':''}> ${CATEGORIES[key].label}</label>`).join('');
    html += `</div></div>`;
  }

  if(CAT){
    html += `<div class="filter-group"><h4>Subcategory</h4><div class="filter-list">`;
    html += CATEGORIES[CAT].subcats.map(s => `<label class="filter-opt"><input type="checkbox" data-f="subcategory" value="${s}" ${state.subcategory===s?'checked':''}> ${s}</label>`).join('');
    html += `</div></div>`;
  }

  html += `<div class="filter-group"><h4>Gender</h4><div class="filter-list">`;
  html += ['Men','Women','Baby','Unisex'].map(g => `<label class="filter-opt"><input type="checkbox" data-f="gender" value="${g}" ${state.genders.has(g)?'checked':''}> ${g}</label>`).join('');
  html += `</div></div>`;

  html += `<div class="filter-group"><h4>Price</h4><div class="filter-list">`;
  html += PRICE_RANGES.map((r,i) => `<label class="filter-opt"><input type="radio" name="priceRange" data-f="price" value="${i}" ${state.priceRange===i?'checked':''}> ${r.label}</label>`).join('');
  html += `</div></div>`;

  const sizeOptions = ['S','M','L','XL','XXL','One Size'];
  html += `<div class="filter-group"><h4>Size</h4><div class="filter-list">`;
  html += sizeOptions.map(s => `<label class="filter-opt"><input type="checkbox" data-f="size" value="${s}" ${state.sizes.has(s)?'checked':''}> ${s}</label>`).join('');
  html += `</div></div>`;

  html += `<div class="filter-group"><h4>Color</h4><div class="filter-list">`;
  html += COLORS.map(c => `<label class="filter-opt"><input type="checkbox" data-f="color" value="${c}" ${state.colors.has(c)?'checked':''}> ${c}</label>`).join('');
  html += `</div></div>`;

  html += `<button class="filter-clear" id="clearFilters" type="button">Clear all filters</button>`;
  el.innerHTML = html;

  el.querySelectorAll('input[data-f]').forEach(inp => inp.addEventListener('change', onFilterChange));
  document.getElementById('clearFilters').addEventListener('click', () => {
    state.subcategory = null;
    if(!CAT) state.category = null;
    state.search = '';
    resetFilterState();
    const si = document.getElementById('shopSearchInput');
    if(si) si.value = '';
    renderFilters();
    applyAndRender();
  });
}

function onFilterChange(e){
  const type = e.target.dataset.f;
  const val = e.target.value;
  if(type === 'category'){
    state.category = e.target.checked ? val : null;
    state.subcategory = null;
    renderFilters();
  } else if(type === 'subcategory'){
    state.subcategory = e.target.checked ? val : null;
    renderFilters();
  } else if(type === 'gender'){
    e.target.checked ? state.genders.add(val) : state.genders.delete(val);
  } else if(type === 'size'){
    e.target.checked ? state.sizes.add(val) : state.sizes.delete(val);
  } else if(type === 'color'){
    e.target.checked ? state.colors.add(val) : state.colors.delete(val);
  } else if(type === 'price'){
    state.priceRange = e.target.checked ? +val : null;
  }
  applyAndRender();
}

function matchesSearch(p, q){
  if(!q) return true;
  q = q.toLowerCase();
  return [p.name, p.category, p.subcategory, p.brand, p.description, p.color, p.fabric, p.gender]
    .some(field => (field||'').toLowerCase().includes(q));
}

function baseProducts(){
  if(isNewIn) return PRODUCTS.filter(p => p.newArrival || p.bestSeller);
  return PRODUCTS;
}

function getFilteredProducts(){
  return baseProducts().filter(p => {
    if(state.category && p.category !== state.category) return false;
    if(state.subcategory && p.subcategory !== state.subcategory) return false;
    if(state.genders.size && !state.genders.has(p.gender)) return false;
    if(state.sizes.size && !p.sizes.some(s => state.sizes.has(s))) return false;
    if(state.colors.size && !state.colors.has(p.color)) return false;
    if(state.priceRange !== null && !PRICE_RANGES[state.priceRange].test(p)) return false;
    if(!matchesSearch(p, state.search)) return false;
    return true;
  });
}

function sortProducts(list){
  const arr = list.slice();
  switch(state.sort){
    case 'price-low': arr.sort((a,b) => a.price - b.price); break;
    case 'price-high': arr.sort((a,b) => b.price - a.price); break;
    case 'newest': arr.sort((a,b) => (b.newArrival - a.newArrival)); break;
    case 'bestselling': arr.sort((a,b) => (b.bestSeller - a.bestSeller) || (b.reviews - a.reviews)); break;
    default: arr.sort((a,b) => (b.featured - a.featured) || (b.bestSeller - a.bestSeller));
  }
  return arr;
}

function renderCard(p){
  const badge = p.discount ? `${p.discount}% OFF` : (p.newArrival ? 'New' : (p.bestSeller ? 'Best Seller' : ''));
  return `
  <div class="card reveal-el in" data-id="${p.id}" data-pid="${p.id}">
    <div class="card-media">
      ${badge ? `<span class="card-tag">${badge}</span>` : ''}
      <button class="card-wish" data-wish="${p.id}" aria-label="Add to wishlist">
        <svg viewBox="0 0 24 24" fill="none" stroke="#222"><path d="M12 20.5c-4-2.8-9-6.6-9-11.4A5.1 5.1 0 0 1 12 6a5.1 5.1 0 0 1 9 3.1c0 4.8-5 8.6-9 11.4Z" stroke-width="1.6"/></svg>
      </button>
      <img src="${p.image}" alt="${p.name}" loading="lazy">
    </div>
    <div class="card-body">
      <a class="card-name" href="product.html?id=${p.id}"><h3>${esc(p.name)}</h3></a>
      <div class="card-price">₹${p.price.toLocaleString('en-IN')} ${p.originalPrice ? `<span class="old">₹${p.originalPrice.toLocaleString('en-IN')}</span>` : ''}</div>
      <div class="card-rating"><span class="stars">★★★★★</span> (${p.reviews})</div>
      <button class="card-add" data-add="${p.id}">
        Add to Cart
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M6 8h12l-1 12H7L6 8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8a3 3 0 0 1 6 0" stroke="currentColor" stroke-width="1.6"/></svg>
      </button>
    </div>
  </div>`;
}

function applyAndRender(){
  const filtered = sortProducts(getFilteredProducts());
  const countText = `${filtered.length} product${filtered.length===1?'':'s'}`;
  const countEl = document.getElementById('count');
  const countEl2 = document.getElementById('count2');
  if(countEl) countEl.textContent = countText;
  if(countEl2) countEl2.textContent = countText;
  const gridEl = document.getElementById('grid');
  const emptyEl = document.getElementById('empty');
  if(!gridEl) return;
  if(filtered.length === 0){
    gridEl.innerHTML = '';
    if(emptyEl) emptyEl.style.display = 'block';
  }else{
    if(emptyEl) emptyEl.style.display = 'none';
    gridEl.innerHTML = filtered.map(renderCard).join('');
  }
}

const sortEl = document.getElementById('sortSelect');
if(sortEl){
  sortEl.value = state.sort;
  sortEl.addEventListener('change', e => {
    state.sort = e.target.value;
    applyAndRender();
  });
}

const searchInput = document.getElementById('shopSearchInput');
if(searchInput){
  searchInput.value = state.search;
  let timer;
  searchInput.addEventListener('input', e => {
    clearTimeout(timer);
    const v = e.target.value;
    timer = setTimeout(() => { state.search = v; applyAndRender(); }, 200);
  });
}

/* Card interactions */
document.addEventListener('click', e => {
  const wish = e.target.closest('[data-wish]');
  const add = e.target.closest('[data-add]');
  if(wish){ e.preventDefault(); toggleWish(wish); return; }
  if(add){ e.preventDefault(); addToCart(add.dataset.add); return; }
  const pid = e.target.closest('[data-pid]');
  if(pid) location.href = 'product.html?id=' + pid.dataset.pid;
});

/* Cart / wishlist */
let cartCount = (function(){
  try{ const c = JSON.parse(localStorage.getItem('mvCart') || '{}'); return (c && c.count) || 0; }catch(e){ return 0; }
})();
let wishCount = 0;
document.getElementById('cartCount').textContent = cartCount;

function toggleWish(btn){
  btn.classList.toggle('active');
  wishCount += btn.classList.contains('active') ? 1 : -1;
  btn.style.transform = 'scale(1.25)';
  setTimeout(() => btn.style.transform = '', 220);
}
function addToCart(id){
  const p = PRODUCTS.find(x => x.id === id);
  cartCount++;
  document.getElementById('cartCount').textContent = cartCount;
  try{ localStorage.setItem('mvCart', JSON.stringify({count: cartCount})); }catch(e){}
  showToast(`${p ? p.name : 'Item'} added to cart`);
}
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

/* Header scroll + drawer */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, {passive:true});
const drawer = document.getElementById('drawer');
const drawerOverlay = document.getElementById('drawerOverlay');
function openDrawer(){ drawer.classList.add('open'); drawerOverlay.classList.add('open'); document.body.style.overflow='hidden'; }
function closeDrawer(){ drawer.classList.remove('open'); drawerOverlay.classList.remove('open'); document.body.style.overflow=''; }
document.getElementById('hamburger').addEventListener('click', openDrawer);
document.getElementById('drawerClose').addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);
drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeDrawer(); });

/* Render */
renderFilters();
applyAndRender();
})();