/* Intro loader (from the "coming soon" page). Plays once per browser session; add ?intro=1 to replay. */
(function(){function run(){
  var root=document.documentElement,pre=document.getElementById('adl');
  if(!pre||!root.classList.contains('adl'))return;
  function done(){root.classList.remove('adl');if(pre.parentNode)pre.parentNode.removeChild(pre)}
  if(typeof gsap==='undefined'){done();return}
  var $=function(s){return pre.querySelector(s)},lw=$('.adl-lw'),lf=$('.adl-fill'),ls=$('.adl-shine'),num=$('b'),cnt={v:0};
  gsap.set(lw,{xPercent:-50,yPercent:-50});
  gsap.timeline()
    .from(lw,{scale:.6,opacity:0,duration:.9,ease:'back.out(1.8)'},0)
    .to(cnt,{v:100,duration:2.4,ease:'power1.inOut',onUpdate:function(){lf.style.clipPath='inset('+(100-cnt.v)+'% 0 0 0)';num.textContent=Math.round(cnt.v)}},.4)
    .to(ls,{backgroundPosition:'260% 0',duration:1,ease:'power2.inOut'},2.9)
    .to(lw,{scale:'+=.1',duration:.25,yoyo:true,repeat:1,ease:'power2.out'},2.8)
    .to($('.adl-pct'),{opacity:0,y:10,duration:.4},3)
    .add(function(){
      /* fly into the header logo, as it flew into the hero logo on the coming-soon page */
      var t=document.querySelector('header img[src*="anand-dental-clinic-logo-icon"]'),r=t&&t.getBoundingClientRect();
      if(!r||!r.width){gsap.to(pre,{opacity:0,duration:.6,onComplete:done});return}
      var w=lw.offsetWidth,W=pre.clientWidth,H=pre.clientHeight;
      gsap.to(pre,{backgroundColor:'rgba(255,255,255,0)',duration:.7,delay:.4,ease:'power2.inOut'});
      gsap.to(lw,{x:r.left+r.width/2-W/2,y:r.top+r.height/2-H/2,scale:r.width/w,duration:1.2,ease:'expo.inOut',onComplete:done});
    },3.35);
}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
