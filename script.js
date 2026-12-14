
(function(){
  var bar=document.createElement('div');bar.id='progress';document.body.appendChild(bar);
  function onScroll(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';}
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  var targets=document.querySelectorAll('main p,main h2,main h3,figure.chart,figure.photo,.keybox,.explainer,.pullquote,.card,.stat,.contents,.viz-panel,.expect-col,.methods div');
  targets.forEach(function(el,i){el.classList.add('reveal');el.style.transitionDelay=((i%4)*60)+'ms';});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    targets.forEach(function(el){io.observe(el);});
  }else{targets.forEach(function(el){el.classList.add('in');});}

  // animated counters on the landing-page stat strip
  document.querySelectorAll('.stat b').forEach(function(el){
    var raw=el.textContent.trim();
    var m=raw.match(/^([£]?)([\d,]+(?:\.\d+)?)(.*)$/);
    if(!m)return;
    var prefix=m[1],target=parseFloat(m[2].replace(/,/g,'')),suffix=m[3];
    var decimals=(m[2].split('.')[1]||'').length;
    var done=false;
    function run(){if(done)return;done=true;var start=null;
      function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/1400,1);
        var eased=1-Math.pow(1-p,3);var val=target*eased;
        el.textContent=prefix+val.toLocaleString('en-GB',{minimumFractionDigits:decimals,maximumFractionDigits:decimals})+suffix;
        if(p<1)requestAnimationFrame(step);else el.textContent=raw;}
      requestAnimationFrame(step);}
    if('IntersectionObserver' in window){
      var io2=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){run();io2.disconnect();}});},{threshold:.4});
      io2.observe(el);
    }else run();
  });
})();
