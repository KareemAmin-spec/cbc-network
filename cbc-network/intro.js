(() => {
  const intro=document.getElementById('cbcIntro');
  if(!intro)return;
  intro.setAttribute('aria-label','CBC Network ident');
  intro.innerHTML=`<div class="ident-grain"></div>
    <div class="ident-light ident-light-one"></div><div class="ident-light ident-light-two"></div>
    <div class="ident-stage">
      <div class="ident-orbit ident-orbit-a"></div><div class="ident-orbit ident-orbit-b"></div>
      <div class="ident-prism"><span></span><span></span><span></span><span></span><span></span><span></span></div>
      <div class="ident-mark"><strong>CBC</strong></div>
      <div class="ident-name">CBC <i>NETWORK</i></div>
      <div class="ident-line"><span></span></div>
      <p>WE GO FURTHER</p>
    </div>
    <div class="ident-credit">CBC NETWORK · INDEPENDENT PORTFOLIO CONCEPT</div>`;
  let ended=false;
  const finish=()=>{if(ended)return;ended=true;intro.classList.add('is-leaving');window.setTimeout(()=>intro.remove(),750);};
  const timer=window.setTimeout(finish,2850);
  window.addEventListener('pageshow',e=>{if(e.persisted){window.clearTimeout(timer);finish();}},{once:true});
  intro.addEventListener('click',()=>{window.clearTimeout(timer);finish();},{once:true});
})();