(function(){
  var nav=document.getElementById('nav');
  var burger=document.getElementById('burger');
  var body=document.body;
  var mcta=document.getElementById('mcta');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function each(sel,fn,root){Array.prototype.forEach.call((root||document).querySelectorAll(sel),fn);}

  /* hero video: the poster stays if the file is missing, or on reduced motion / data saver */
  var hv=document.querySelector('.orb video');
  if(hv){
    var conn=navigator.connection||{};
    if(reduce||conn.saveData){hv.remove();}
    else{
      var src=hv.querySelector('source');
      if(src){src.addEventListener('error',function(){if(hv.parentNode){hv.remove();}});}
    }
  }

  /* nav state + sticky mobile bar */
  var bookSec=document.getElementById('book');
  var bookVisible=false,ticking=false;
  function frame(){
    var sc=window.scrollY||0;
    if(nav){nav.classList.toggle('scrolled',sc>24);}
    if(mcta){mcta.classList.toggle('show',sc>window.innerHeight*0.7&&!bookVisible);}
    ticking=false;
  }
  window.addEventListener('scroll',function(){if(!ticking){requestAnimationFrame(frame);ticking=true;}},{passive:true});
  frame();
  if(bookSec&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){bookVisible=e.isIntersecting;});frame();},{threshold:.1}).observe(bookSec);
  }

  /* full-screen menu */
  function setMenu(open){
    body.classList.toggle('menu-open',open);
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  if(burger){
    burger.addEventListener('click',function(){setMenu(!body.classList.contains('menu-open'));});
    each('.mobile-menu a',function(a){a.addEventListener('click',function(){setMenu(false);});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){setMenu(false);}});
  }

  /* Tesla-style card carousels: free swipe, arrows on desktop, dots */
  each('.tc',function(tc){
    var track=tc.querySelector('.tc-track');
    var cards=track.children;
    var prev=tc.querySelector('.tc-prev');
    var next=tc.querySelector('.tc-next');
    var dotsBox=tc.querySelector('.tc-dots');
    var dots=[];
    var label=track.getAttribute('aria-label')||'Slide';
    if(dotsBox){
      for(var i=0;i<cards.length;i++){
        (function(i){
          var d=document.createElement('button');
          d.type='button';
          d.setAttribute('aria-label',label+' '+(i+1)+' of '+cards.length);
          d.addEventListener('click',function(){go(i);});
          dotsBox.appendChild(d);dots.push(d);
        })(i);
      }
    }
    function step(){
      if(cards.length<2){return track.clientWidth;}
      return cards[1].offsetLeft-cards[0].offsetLeft;
    }
    function current(){return Math.max(0,Math.min(cards.length-1,Math.round(track.scrollLeft/step())));}
    function go(i){
      i=Math.max(0,Math.min(cards.length-1,i));
      track.scrollTo({left:cards[i].offsetLeft-cards[0].offsetLeft,behavior:reduce?'auto':'smooth'});
    }
    function upd(){
      var max=track.scrollWidth-track.clientWidth-4;
      var at=track.scrollLeft>=max?cards.length-1:current();
      if(prev){prev.disabled=track.scrollLeft<=4;}
      if(next){next.disabled=track.scrollLeft>=max;}
      dots.forEach(function(d,k){d.setAttribute('aria-current',k===at?'true':'false');});
    }
    if(prev){prev.addEventListener('click',function(){go(current()-1);});}
    if(next){next.addEventListener('click',function(){go(current()+1);});}
    var t=false;
    track.addEventListener('scroll',function(){if(!t){requestAnimationFrame(function(){upd();t=false;});t=true;}},{passive:true});
    window.addEventListener('resize',upd,{passive:true});
    upd();
  });

  /* lightbox */
  var dlg=document.getElementById('lightbox');
  if(dlg&&typeof dlg.showModal==='function'){
    var lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap');
    each('[data-lightbox]',function(btn){
      btn.addEventListener('click',function(){
        lbImg.src=btn.getAttribute('data-lightbox');
        lbImg.alt=btn.getAttribute('data-alt')||'';
        lbCap.textContent=btn.getAttribute('data-cap')||'';
        dlg.showModal();
      });
    });
    document.getElementById('lbClose').addEventListener('click',function(){dlg.close();});
    dlg.addEventListener('click',function(e){if(e.target===dlg){dlg.close();}});
  }

  /* booking message builder (home page) */
  var form=document.getElementById('bookform');
  var update=function(){};
  if(form){
    var PRICES={
      c8m:{label:'Code 8 manual',single:285,five:1425,ten:2800,full:5500},
      c8a:{label:'Code 8 automatic',single:295,five:1475,ten:2900,full:5700},
      c10:{label:'Code 10 truck',single:330,five:1650,ten:3200,full:6100}
    };
    var PKG={single:'1 lesson',five:'5 lessons',ten:'10 lessons',full:'the full package'};
    var NUMS={walmer:'27792299361',summerstrand:'27692158666'};
    var BRANCH={walmer:'Walmer',summerstrand:'Summerstrand'};
    var nameIn=document.getElementById('bname');
    var msgEl=document.getElementById('waMsg');
    var sendBtn=document.getElementById('waSend');
    var noteEl=document.getElementById('waNote');
    var val=function(n){var el=form.querySelector('input[name="'+n+'"]:checked');return el?el.value:null;};
    var fmt=function(n){return 'R'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');};
    update=function(){
      var code=val('code')||'c8m',pkg=val('pkg')||'single',br=val('branch')||'walmer';
      var p=PRICES[code];
      var name=(nameIn.value||'').trim();
      var msg="Hi Thama Thama! I'd like to book "+p.label+', '+PKG[pkg]+' ('+fmt(p[pkg])+'). Branch: '+BRANCH[br]+'.';
      if(name){msg+=' My name is '+name+'.';}
      msgEl.textContent=msg;
      sendBtn.href='https://wa.me/'+NUMS[br]+'?text='+encodeURIComponent(msg);
      noteEl.textContent='Opens a chat with the '+BRANCH[br]+' branch.';
    };
    form.addEventListener('change',update);
    nameIn.addEventListener('input',update);
    update();
  }
  /* links like index.html?code=c8a#book pre-select the form */
  if(form&&window.URLSearchParams){
    var qs=new URLSearchParams(location.search);
    ['code','pkg','branch'].forEach(function(n){
      var v=qs.get(n);if(!v){return;}
      var el=form.querySelector('input[name="'+n+'"][value="'+v.replace(/[^a-z0-9]/gi,'')+'"]');
      if(el){el.checked=true;}
    });
    update();
  }
  /* any price or "Book" button that carries a code fills the form */
  each('[data-code]',function(b){
    if(!form){return;}
    b.addEventListener('click',function(e){
      var c=form.querySelector('input[name="code"][value="'+b.getAttribute('data-code')+'"]');
      var k=form.querySelector('input[name="pkg"][value="'+(b.getAttribute('data-pkg')||'single')+'"]');
      if(c){c.checked=true;}
      if(k){k.checked=true;}
      update();
      if(b.tagName==='BUTTON'){e.preventDefault();bookSec.scrollIntoView({behavior:reduce?'auto':'smooth'});}
    });
  });

  /* prices: code toggle with rolling numbers */
  var seg=document.querySelector('.seg');
  if(seg){
    var TABLE={
      c8m:{single:285,five:1425,ten:2800,full:5500},
      c8a:{single:295,five:1475,ten:2900,full:5700},
      c10:{single:330,five:1650,ten:3200,full:6100}
    };
    var cur='c8m';
    var money=function(n){return 'R'+String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');};
    var roll=function(el,from,to){
      if(reduce){el.textContent=money(to);return;}
      var t0=null,dur=520;
      function tick(t){
        if(!t0){t0=t;}
        var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
        el.textContent=money(from+(to-from)*e);
        if(k<1){requestAnimationFrame(tick);}
      }
      requestAnimationFrame(tick);
    };
    var segBtns=seg.querySelectorAll('[data-seg]');
    [].forEach.call(segBtns,function(btn,i){
      btn.addEventListener('click',function(){
        var code=btn.getAttribute('data-seg');
        if(code===cur){return;}
        seg.style.setProperty('--i',i);
        [].forEach.call(segBtns,function(o){o.setAttribute('aria-pressed',o===btn?'true':'false');});
        each('[data-amt]',function(el){var k=el.getAttribute('data-amt');roll(el,TABLE[cur][k],TABLE[code][k]);});
        each('.pcard',function(pc){pc.setAttribute('data-code',code);});
        cur=code;
      });
    });
  }

  /* road-sign quiz: tap to turn the card over */
  each('.sign',function(s){
    s.addEventListener('click',function(){
      var on=s.classList.toggle('flipped');
      s.setAttribute('aria-pressed',on?'true':'false');
    });
  });

  /* pause the yard-diagram path animation for reduced motion is handled in CSS */
})();
