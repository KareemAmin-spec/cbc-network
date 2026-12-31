function makeArtwork(title, kind='CBC ORIGINAL'){
 const safe=String(title||'CBC').replace(/[<>&"']/g,'').slice(0,34);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#20245f"/><stop offset=".55" stop-color="#5552a5"/><stop offset="1" stop-color="#45b7c9"/></linearGradient><radialGradient id="r"><stop stop-color="#ffffff" stop-opacity=".28"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><rect width="900" height="600" fill="url(#g)"/><circle cx="720" cy="110" r="300" fill="url(#r)"/><circle cx="120" cy="550" r="250" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="2"/><path d="M0 430 Q260 260 480 420 T900 330 V600 H0Z" fill="#101329" opacity=".35"/><path d="M0 470 Q260 300 480 460 T900 370" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3"/><text x="64" y="88" fill="#9de8ef" font-family="Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="6">${kind}</text><text x="64" y="390" fill="#fff" font-family="Arial,sans-serif" font-size="62" font-weight="800">${safe}</text><text x="66" y="445" fill="#e2e5ff" font-family="Arial,sans-serif" font-size="20" letter-spacing="4">CBC NETWORK</text><rect x="64" y="485" width="110" height="5" rx="3" fill="#62d0dc"/></svg>`;
 return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
const db=window.supabase.createClient(window.CBC_SUPABASE_URL,window.CBC_SUPABASE_PUBLISHABLE_KEY);
const $=s=>document.querySelector(s);
$('#menu')?.addEventListener('click',()=>$('#nav')?.classList.toggle('open'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav')?.classList.remove('open')));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=v=>{try{const u=new URL(v,location.href);return (['http:','https:'].includes(u.protocol)||String(v).startsWith('data:image/svg+xml,'))?u.href:'#'}catch{return '#'}};
const params=new URLSearchParams(location.search),routeParts=location.pathname.split('/').filter(Boolean),type=params.get('type')||routeParts[0],slug=params.get('slug')||routeParts[1];
const configs={series:{table:'series',title:'title_ar',desc:'description_ar',image:'poster_url',meta:'genre',related:'episodes'},programs:{table:'programs',title:'title_ar',desc:'description_ar',image:'cover_url',meta:'category'},news:{table:'news',title:'title_ar',desc:'body_ar',image:'image_url',meta:'published_at'},channels:{table:'channels',title:'name_ar',desc:'description_ar',image:'logo_url',meta:'name_en'},presenters:{table:'presenters',title:'name_ar',desc:'bio_ar',image:'photo_url',meta:'name_en'}};
function setError(title,desc){$('#detailTitle').textContent=title;$('#detailDescription').textContent=desc;$('#detailMeta').textContent='CBC NETWORK';$('#related').innerHTML='';}
(async()=>{
 const c=configs[type];
 if(!c||!slug){setError('المحتوى غير متاح','الرابط غير صحيح أو أن المحتوى غير محدد.');return;}
 const {data:item,error}=await db.from(c.table).select('*').eq('slug',slug).eq('is_published',true).maybeSingle();
 if(error||!item){console.error('CBC detail load error',error);setError('لم يتم العثور على المحتوى','قد يكون المحتوى غير منشور أو تم نقله.');return;}
 const title=item[c.title]||item.title_en||item.name_en||'CBC Network';
 document.title=title+' | CBC Network';$('#detailTitle').textContent=title;$('#detailDescription').textContent=item[c.desc]||'';$('#detailMeta').textContent=item[c.meta]||'CBC NETWORK';
 const image=item[c.image]||item.cover_url||makeArtwork(title,type==='series'?'CBC DRAMA':type==='programs'?'CBC SHOW':'CBC NETWORK');if(image)$('#detailHero').style.setProperty('--cover',`url("${safeUrl(image).replace(/"/g,'%22')}")`);
 const action=$('#primaryAction');action.hidden=true;
 if(type==='channels'&&item.stream_url){action.hidden=false;action.href=safeUrl(item.stream_url);action.target='_blank';action.rel='noopener';action.textContent='مشاهدة القناة / البث الرسمي ↗';}
 if(type==='series'){
  const {data:eps,error:epError}=await db.from('episodes').select('*').eq('series_id',item.id).eq('is_published',true).order('season_number').order('episode_number');
  if(epError)console.error(epError);$('#listTitle').textContent='حلقات المسلسل';
  $('#related').innerHTML=(eps||[]).map(e=>`<article class="episode">${e.thumbnail_url?`<img src="${esc(safeUrl(e.thumbnail_url))}" alt="${esc(e.title_ar)}">`:''}<div><h3>${esc(e.title_ar)}</h3><p>الموسم ${esc(e.season_number)} · الحلقة ${esc(e.episode_number)}</p>${e.description_ar?`<p>${esc(e.description_ar)}</p>`:''}${e.video_url?`<a href="${esc(safeUrl(e.video_url))}" target="_blank" rel="noopener">مشاهدة الحلقة ↗</a>`:''}</div></article>`).join('')||'<p>لا توجد حلقات منشورة حتى الآن.</p>';
 }else if(type==='news'){
  $('#listTitle').textContent='تفاصيل الخبر';$('#related').innerHTML=`<article class="episode" style="grid-column:1/-1;padding:24px;line-height:2"><p>${esc(item.body_ar||item.excerpt_ar||'')}</p><small>${item.published_at?new Date(item.published_at).toLocaleDateString('ar-EG'):''}</small></article>`;
 }else if(type==='programs'){
  $('#listTitle').textContent='عن البرنامج';
  if(item.presenter_id){const {data:p}=await db.from('presenters').select('name_ar,slug').eq('id',item.presenter_id).maybeSingle();if(p)$('#related').innerHTML=`<article class="episode"><div><h3>مقدم البرنامج: ${esc(p.name_ar)}</h3><a href="/presenters/${encodeURIComponent(p.slug)}">عرض الملف ↗</a></div></article>`;else $('#related').innerHTML='<p>تابع مواعيد عرض البرنامج عبر جدول البث.</p>';}else $('#related').innerHTML='<p>تابع مواعيد عرض البرنامج عبر جدول البث، وتصفح بقية البرامج من صفحات CBC.</p>';
 }else if(type==='presenters'){
  const {data:shows}=await db.from('programs').select('title_ar,slug,category').eq('presenter_id',item.id).eq('is_published',true);
  $('#listTitle').textContent='البرامج المرتبطة';$('#related').innerHTML=(shows||[]).map(p=>`<article class="episode"><div><h3>${esc(p.title_ar)}</h3><p>${esc(p.category||'CBC')}</p><a href="/programs/${encodeURIComponent(p.slug)}">عرض البرنامج ↗</a></div></article>`).join('')||'<p>لا توجد برامج مرتبطة بهذا الملف حتى الآن.</p>';
 }else if(type==='channels'){
  $('#listTitle').textContent='محتوى القناة';$('#related').innerHTML=`<article class="episode"><div><h3>${esc(item.name_ar)}</h3><p>${esc(item.description_ar||'')}</p>${item.stream_url?`<a href="${esc(safeUrl(item.stream_url))}" target="_blank" rel="noopener">الموقع / البث الرسمي ↗</a>`:''}</div></article>`;
 }
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('.detail-copy,.episode').forEach(el=>{el.classList.add('reveal');io.observe(el);});}
})();
