(() => {
 const key='cbc-color-mode',saved=localStorage.getItem(key),initial=saved||'dark';
 document.documentElement.dataset.theme=initial;
 function apply(mode){
  document.documentElement.dataset.theme=mode;localStorage.setItem(key,mode);
  document.querySelectorAll('[data-theme-toggle]').forEach(btn=>{
   btn.innerHTML=mode==='dark'?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>';
   btn.setAttribute('aria-label',mode==='dark'?'تفعيل الوضع الفاتح':'تفعيل الوضع الداكن');
   btn.title=mode==='dark'?'الوضع الفاتح':'الوضع الداكن';
   btn.setAttribute('aria-pressed',String(mode==='dark'));
  });
  const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=mode==='dark'?'#101426':'#f4f5f9';
 }
 apply(initial);
 document.addEventListener('click',e=>{if(e.target.closest('[data-theme-toggle]'))apply(document.documentElement.dataset.theme==='dark'?'light':'dark')});
})();