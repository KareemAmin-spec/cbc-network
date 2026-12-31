const $=s=>document.querySelector(s),params=new URLSearchParams(location.search),pathParts=location.pathname.split('/').filter(Boolean),type=document.body.dataset.pageType||params.get('type')||pathParts[0]||'programs';
const db=window.supabase.createClient(window.CBC_SUPABASE_URL,window.CBC_SUPABASE_PUBLISHABLE_KEY);
$('#menu')?.addEventListener('click',()=>$('#nav')?.classList.toggle('open'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav')?.classList.remove('open')));
const configs={channels:{table:'channels',title:'قنوات CBC',desc:'تعرّف على قنوات الشبكة ومحتوى كل شاشة.',en:'CBC Channels',fields:['name_ar','name_en','description_ar','slug'],image:'logo_url',meta:'قناة تلفزيونية'},programs:{table:'programs',title:'برامج CBC',desc:'اكتشف البرامج الحوارية والترفيهية والرياضية وبرامج الأسرة.',en:'CBC Shows',fields:['title_ar','title_en','description_ar','category','slug'],image:'cover_url',altImage:'poster_url',meta:'برنامج'},series:{table:'series',title:'مسلسلات CBC',desc:'أعمال درامية من مكتبة قنوات CBC.',en:'CBC Series',fields:['title_ar','title_en','description_ar','genre','slug'],image:'poster_url',altImage:'cover_url',meta:'مسلسل'},presenters:{table:'presenters',title:'مذيعو CBC',desc:'تعرّف على الوجوه الإعلامية وبرامجهم.',en:'CBC Presenters',fields:['name_ar','name_en','bio_ar','slug'],image:'photo_url',meta:'إعلامي'},news:{table:'news',title:'أخبار CBC',desc:'آخر الأخبار والتحديثات من عالم الشبكة.',en:'CBC News',fields:['title_ar','title_en','excerpt_ar','slug'],image:'image_url',meta:'خبر'}};
const cfg=configs[type]||configs.programs;$('#browseTitle').textContent=cfg.title;$('#browseDescription').textContent=cfg.desc;$('#browseEyebrow').textContent=`CBC NETWORK / ${type.toUpperCase()}`;document.title=cfg.title+' | CBC Network';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let records=[];
const initialQuery=params.get('q')||'';if($('#browseSearch'))$('#browseSearch').value=initialQuery;
const programPosters=[
 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85'
];
const seriesPosters=[
 'https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=85',
 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=85'
];
function stablePoster(title, pool){
 const key=String(title||'CBC').toLocaleLowerCase();
 let hash=0;for(let i=0;i<key.length;i++)hash=(hash*31+key.charCodeAt(i))>>>0;
 return pool[hash%pool.length];
}
function browseArtwork(r){
 const title=r.title_ar||r.title_en||r.name_ar||r.name_en||'CBC';
 return stablePoster(title,type==='series'?seriesPosters:programPosters);
}
const artworkStyle=document.createElement('style');
artworkStyle.textContent=`
.browse-card-media{position:relative;isolation:isolate;overflow:hidden;background:transparent!important;background-image:none!important}
.browse-card-media .browse-thumb{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:0;transition:transform .55s ease}
.browse-card:hover .browse-card-media .browse-thumb{transform:scale(1.06)}
.browse-card-media:before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#080b10e8 0%,#080b1040 55%,#080b1008 100%);z-index:1;pointer-events:none}
.browse-card-media .browse-card-kicker,.browse-card-media b,.browse-card-media i{position:relative;z-index:2}
.browse-card-media{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:8px}
.browse-watch-link{display:inline-flex;align-items:center;gap:8px;margin-top:12px;padding:10px 14px;border:1px solid #ffffff66;border-radius:7px;color:#fff!important;background:#171a24cc;font-size:12px;font-weight:700;text-decoration:none;position:relative;z-index:3;transition:background .2s,transform .2s}
.browse-watch-link:hover{background:#c92b56;transform:translateY(-2px)}
`;
document.head.appendChild(artworkStyle);
function render(){
 const q=$('#browseSearch').value.trim().toLocaleLowerCase();
 const rows=records.filter(r=>cfg.fields.some(k=>String(r[k]??'').toLocaleLowerCase().includes(q)));
 $('#browseCount').textContent=`${rows.length} عنصر`;
 $('#browseGrid').innerHTML=rows.length?rows.map(r=>{
  const title=r.title_ar||r.name_ar||r.title_en||r.name_en||'CBC';
  const desc=r.description_ar||r.excerpt_ar||r.bio_ar||r.category||r.genre||'';
  const img=r[cfg.image]||r[cfg.altImage]||browseArtwork(r);
  const url=`/${encodeURIComponent(type)}/${encodeURIComponent(r.slug||'')}`;
  return `<article class="browse-card"><a class="browse-card-media has-artwork" href="${url}"><img class="browse-thumb" src="${esc(img)}" alt="صورة ${esc(title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"><span class="browse-card-kicker">${esc(cfg.meta)}</span><b>${esc(title)}</b><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a><div class="browse-card-body"><small>${esc(r.category||r.genre||cfg.meta)}</small><h2>${esc(title)}</h2><p>${esc(desc)}</p><a href="${url}">عرض التفاصيل ↗</a>${r.youtube_url?`<a class="browse-watch-link" href="${esc(r.youtube_url.trim())}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-youtube"></i> شاهد على YouTube</a>`:""}</div></article>`;
 }).join(''):'<div class="browse-empty">لا توجد نتائج منشورة مطابقة حتى الآن.</div>';
}
(async()=>{const order=type==='news'?'published_at':'created_at';const {data,error}=await db.from(cfg.table).select('*').eq('is_published',true).order(order,{ascending:false,nullsFirst:false}).limit(250);if(error){console.error('Browse load error',error);$('#browseGrid').innerHTML='<div class="browse-empty">تعذر تحميل المحتوى حاليًا. حاول تحديث الصفحة.</div>';return;}records=data||[];render();})();
$('#browseSearch').addEventListener('input',render);
