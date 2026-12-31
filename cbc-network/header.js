(() => {
 const mount=document.getElementById('cbcSharedHeader'); if(!mount) return;
 mount.innerHTML=`<div class="announcement"><div class="container announcement-inner"><span>شبكة قنوات CBC</span><span class="announcement-center">حكايات تستحق المشاهدة</span><a href="/live"><i class="pulse"></i> شاهد البث المباشر</a></div></div>
<header class="header" id="top"><div class="container header-inner">
<a class="logo" href="/" aria-label="CBC Network"><img src="https://upload.wikimedia.org/wikipedia/commons/6/6a/CBC_TV.png" alt="CBC" class="cbc-header-logo"></a>
<nav class="nav" id="nav" aria-label="القائمة الرئيسية">
<a href="/" data-nav="/">الرئيسية</a><a href="/channels" data-nav="/channels">قنواتنا</a><a href="/programs" data-nav="/programs">البرامج</a><a href="/series" data-nav="/series">المسلسلات</a><a href="/schedule" data-nav="/schedule">جدول البث</a><a href="/news" data-nav="/news">الأخبار</a><a href="/presenters" data-nav="/presenters">المذيعون</a><a href="/live" data-nav="/live">البث المباشر</a>
</nav><div class="header-tools"><button class="icon-btn theme-toggle" data-theme-toggle aria-label="تغيير الوضع"><i class="fa-solid fa-moon"></i></button><button class="icon-btn" id="sharedSearchToggle" aria-label="بحث"><i class="fa-solid fa-magnifying-glass"></i></button><button class="menu-btn" id="menu" type="button" aria-label="فتح القائمة" aria-expanded="false" aria-controls="nav"><i class="fa-solid fa-bars" aria-hidden="true"></i></button></div>
</div><div class="shared-search" id="sharedSearch"><form class="container" id="sharedSearchForm"><input id="sharedSearchInput" type="search" placeholder="ابحث عن برنامج أو مسلسل أو مذيع..."><button type="submit">بحث <i class="fa-solid fa-arrow-left"></i></button></form></div></header>`;

 // Compact mobile bottom navigation, shared across every public page.
 const mobileNav=document.createElement('nav');
 mobileNav.className='cbc-mobile-nav';
 mobileNav.setAttribute('aria-label','تنقل الهاتف');
 mobileNav.innerHTML=`
  <a href="/" data-mobile-nav="/" aria-label="الرئيسية"><i class="fa-solid fa-house"></i><span>الرئيسية</span></a>
  <a href="/channels" data-mobile-nav="/channels" aria-label="قنواتنا"><i class="fa-solid fa-tv"></i><span>قنواتنا</span></a>
  <a href="/programs" data-mobile-nav="/programs" aria-label="البرامج"><i class="fa-solid fa-clapperboard"></i><span>البرامج</span></a>
  <a href="/series" data-mobile-nav="/series" aria-label="المسلسلات"><i class="fa-solid fa-film"></i><span>المسلسلات</span></a>
  <a href="/news" data-mobile-nav="/news" aria-label="الأخبار"><i class="fa-regular fa-newspaper"></i><span>الأخبار</span></a>
  <a href="/live" data-mobile-nav="/live" aria-label="البث المباشر"><i class="fa-solid fa-tower-broadcast"></i><span>مباشر</span></a>`;
 document.body.appendChild(mobileNav);

 const path=location.pathname.replace(/\/$/,'')||'/';
 mount.querySelectorAll('[data-nav]').forEach(a=>{const href=a.dataset.nav; if(href==='/'?path==='/':(path===href||path.startsWith(href+'/')||path===href+'.html'))a.classList.add('active');});
 mobileNav.querySelectorAll('[data-mobile-nav]').forEach(a=>{
  const href=a.dataset.mobileNav;
  if(href==='/'?path==='/':(path===href||path.startsWith(href+'/')||path===href+'.html')){
   a.classList.add('active');a.setAttribute('aria-current','page');
  }
 });
 const menu=mount.querySelector('#menu'),nav=mount.querySelector('#nav');
 const menuBackdrop=document.createElement('button'); menuBackdrop.type='button'; menuBackdrop.className='cbc-menu-backdrop'; menuBackdrop.setAttribute('aria-label','إغلاق القائمة'); document.body.appendChild(menuBackdrop); menuBackdrop.addEventListener('click',()=>setMenu(false));
 const setMenu=(open)=>{nav?.classList.toggle('open',open);menuBackdrop.classList.toggle('is-visible',open);document.body.classList.toggle('cbc-menu-open',open);menu?.classList.toggle('is-open',open);menu?.setAttribute('aria-expanded',String(open));menu?.setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة');if(menu){menu.innerHTML=open?'<i class="fa-solid fa-xmark" aria-hidden="true"></i>':'<i class="fa-solid fa-bars" aria-hidden="true"></i>';}};
 menu?.addEventListener('click',()=>setMenu(!nav?.classList.contains('open')));
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
 document.addEventListener('click',e=>{if(nav?.classList.contains('open')&&!nav.contains(e.target)&&!menu?.contains(e.target))setMenu(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});
 const toggle=mount.querySelector('#sharedSearchToggle'),drawer=mount.querySelector('#sharedSearch'),form=mount.querySelector('#sharedSearchForm'),input=mount.querySelector('#sharedSearchInput');
 toggle?.addEventListener('click',()=>{drawer.classList.toggle('open');if(drawer.classList.contains('open'))input.focus();});
 form?.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(q)location.href='/programs?q='+encodeURIComponent(q);});

 // Show the custom scrollbar only while the page is moving, then hide it.
 let cbcScrollHideTimer;
 window.addEventListener('scroll',()=>{
   document.documentElement.classList.add('cbc-is-scrolling');
   window.clearTimeout(cbcScrollHideTimer);
   cbcScrollHideTimer=window.setTimeout(()=>document.documentElement.classList.remove('cbc-is-scrolling'),700);
 },{passive:true});

})();