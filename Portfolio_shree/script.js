// --- Mobile menu ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.addEventListener('click', ()=> navLinks.classList.toggle('open'));


    document.querySelectorAll('.nav-link').forEach(a=>{
      a.addEventListener('click', (e)=>{
        e.preventDefault();
        const id = a.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if(el){ el.scrollIntoView({behavior:'smooth', block:'start'}); }
        navLinks.classList.remove('open');
      });
    });


    const scrollCue = document.querySelector('.scroll-cue img');

    if (scrollCue) {
        scrollCue.addEventListener('click', (e) => {
            e.preventDefault(); 
            const aboutSection = document.getElementById('about'); 

            if (aboutSection) {


                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }


    const showOnScroll = new IntersectionObserver((entries,obs)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('show');
          entry.target.querySelectorAll('.fill').forEach(f=>{
            const w = f.dataset.w || '80%';
            requestAnimationFrame(()=>{ f.style.width = w; });
          });
          obs.unobserve(entry.target);
        }
      });
    }, {threshold: .15});
    document.querySelectorAll('.fade').forEach(el=> showOnScroll.observe(el));


    const form = document.getElementById('contactForm');
    if(form){
      const ta = form.querySelector('textarea');
      ta?.addEventListener('keydown', (e)=>{
        if(e.key==='Enter' && !e.shiftKey){
          e.preventDefault();
          form.requestSubmit();
        }
      });
    }