(function(){
  var r=document.documentElement,t;
  try{t=localStorage.getItem('iskonex-tema')}catch(e){}
  if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
  r.setAttribute('data-theme',t);
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('tema'); if(!b) return;
    b.addEventListener('click',function(){
      var n=r.getAttribute('data-theme')==='dark'?'light':'dark';
      r.setAttribute('data-theme',n);
      try{localStorage.setItem('iskonex-tema',n)}catch(e){}
    });
  });
})();
