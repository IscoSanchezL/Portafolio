(function(){
  var r=document.documentElement,t;
  r.classList.add('js');
  try{t=localStorage.getItem('iskonex-tema')}catch(e){}
  if(t!=='light'&&t!=='dark'){t='light'}
  r.setAttribute('data-theme',t);
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('tema'); if(!b) return;
    b.addEventListener('click',function(ev){
      var n=r.getAttribute('data-theme')==='dark'?'light':'dark';
      var aplicar=function(){
        r.setAttribute('data-theme',n);
        try{localStorage.setItem('iskonex-tema',n)}catch(e){}
      };
      // Cambio con un círculo que se expande desde el botón (si el navegador lo permite y no se pidió reducir movimiento)
      if(!document.startViewTransition||window.matchMedia('(prefers-reduced-motion: reduce)').matches){aplicar();return}
      var c=b.getBoundingClientRect(),x=ev.clientX||c.left+c.width/2,y=ev.clientY||c.top+c.height/2;
      var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
      r.classList.add('tema-vt');
      var vt=document.startViewTransition(aplicar);
      if(vt.updateCallbackDone)vt.updateCallbackDone.catch(function(){});
      vt.ready.then(function(){
        r.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:650,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'});
      }).catch(function(){});
      vt.finished.then(function(){r.classList.remove('tema-vt')},function(){r.classList.remove('tema-vt')});
    });
  });
})();
