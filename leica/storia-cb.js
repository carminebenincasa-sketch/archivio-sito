// voce di menu attiva secondo la sezione
(function(){var a=document.querySelectorAll('.cb-menu a'),att=document.getElementById('attrezzatura');if(!att)return;
function u(){var g=att.getBoundingClientRect().top<innerHeight*0.5;a[0].classList.toggle('on',!g);a[1].classList.toggle('on',g)}
addEventListener('scroll',u,{passive:true});u();
document.querySelectorAll('.cb-menu a').forEach(function(l){l.addEventListener('click',function(){document.querySelector('.cb-menu').classList.remove('open')})});})();
// ricalcola le animazioni quando le foto (caricate in ritardo) cambiano l'altezza della pagina
(function(){var t;function r(){clearTimeout(t);t=setTimeout(function(){if(window.ScrollTrigger)ScrollTrigger.refresh()},150)}
document.addEventListener('load',function(e){if(e.target&&e.target.tagName==='IMG')r()},true);addEventListener('load',r);})();
// arrivando da un'altra pagina con #chi-sono o #attrezzatura: riallinea dopo il caricamento delle foto
addEventListener('load',function(){if(!location.hash)return;var el=document.querySelector(location.hash);if(!el)return;
[200,700,1500].forEach(function(t){setTimeout(function(){window.scrollTo({top:el.getBoundingClientRect().top+scrollY-(el.id==='chi-sono'?0:80),behavior:'auto'})},t)})});
// dissolvenza leggera in entrata per foto, carosello, schede fotocamere e video
(function(){var sel='.foto-piena,.cb-tf-foto,.fancy-slider,.paragraph--type--hero-image.paragraph--view-mode--default,.cb-video,.cb-certs';
var els=document.querySelectorAll(sel);if(!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('cb-in');io.unobserve(e.target)}})},{threshold:0.12});
els.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)return;el.classList.add('cb-fade');io.observe(el)});})();
(function(){function conv(){document.querySelectorAll('.fancy-slider').forEach(function(s){var seen={},figs='';s.querySelectorAll('img').forEach(function(im){if(im.closest('.slick-cloned'))return;var src=im.getAttribute('data-src')||im.getAttribute('src')||'';if(!src||src.indexOf('data:')===0||seen[src])return;seen[src]=1;var a=(im.getAttribute('alt')||'').replace(/"/g,'&quot;');figs+='<figure><img src="'+src+'" alt="'+a+'" loading="lazy" decoding="async"></figure>'});var d=document.createElement('div');d.className='paragraph cb-galleria';d.innerHTML='<button class="cb-gal-btn cb-gal-prev" aria-label="Foto precedente">‹</button><div class="cb-gal-track" tabindex="0">'+figs+'</div><button class="cb-gal-btn cb-gal-next" aria-label="Foto successiva">›</button>';s.parentNode.replaceChild(d,s);var t=d.querySelector('.cb-gal-track');function go(k){var f=t.querySelector('figure');var w=f?f.getBoundingClientRect().width+16:t.clientWidth;t.scrollBy({left:k*w,behavior:'smooth'})}d.querySelector('.cb-gal-prev').addEventListener('click',function(){go(-1)});d.querySelector('.cb-gal-next').addEventListener('click',function(){go(1)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(1);e.preventDefault()}if(e.key==='ArrowLeft'){go(-1);e.preventDefault()}})})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',conv);else conv()})();
