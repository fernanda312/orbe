function cesta(){try{return JSON.parse(localStorage.orbe_enc||'[]')}catch(e){return[]}}
function guardarCesta(c){localStorage.orbe_enc=JSON.stringify(c);pintarContador();}
function pintarContador(){let n=cesta().reduce((a,i)=>a+i.q,0);document.querySelectorAll('#encCount').forEach(e=>e.textContent=n>0?' ('+n+')':'');}
function adicionar(id){let c=cesta();let it=c.find(i=>i.id===id);if(it)it.q++;else c.push({id:id,q:1});guardarCesta(c);aviso('Adicionado à encomenda.');}
function aviso(t){let a=document.getElementById('aviso');if(!a){a=document.createElement('div');a.id='aviso';document.body.appendChild(a);}a.textContent=t;a.classList.add('show');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('show'),2600);}
document.addEventListener('DOMContentLoaded',()=>{
 let hd=document.querySelector('header');let onScroll=()=>{if(hd)hd.classList.toggle('show',window.scrollY>window.innerHeight*.72)};addEventListener('scroll',onScroll,{passive:true});onScroll();
 pintarContador();
 if(window.IMG)document.querySelectorAll('img').forEach(im=>{let k=im.getAttribute('src');if(IMG[k])im.src=IMG[k];});
 let v=document.querySelector('.hero video');if(v&&window.HERO_VIDEO){v.src=HERO_VIDEO;v.play&&v.play().catch(()=>{});}
 let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
 document.querySelectorAll('.rv').forEach(el=>io.observe(el));
 let strip=document.getElementById('strip');
 if(strip){let paused=false;strip.addEventListener('pointerdown',()=>paused=true);strip.addEventListener('pointerup',()=>setTimeout(()=>paused=false,2500));
  setInterval(()=>{if(paused||document.hidden)return;strip.scrollLeft+=1.1;if(strip.scrollLeft>=strip.scrollWidth/2)strip.scrollLeft-=strip.scrollWidth/2;},24);}
});
