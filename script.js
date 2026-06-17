
// Animação ao scroll

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }

    });

},{
    threshold:0.15
});

document.querySelectorAll(
'.glass-card, .section-title, .hero-content'
).forEach((el)=>{

    el.classList.add('hidden');
    observer.observe(el);

});

// Navbar transparente

const header = document.querySelector('header');

window.addEventListener('scroll',()=>{

    if(window.scrollY > 50){

        header.style.background =
        'rgba(7,11,20,.95)';

    }else{

        header.style.background =
        'rgba(7,11,20,.8)';

    }

});

// Efeito suave nos botões

document
.querySelectorAll('.btn-primary,.btn-secondary')
.forEach((btn)=>{

    btn.addEventListener('mouseenter',()=>{

        btn.style.transform =
        'translateY(-3px)';

    });

    btn.addEventListener('mouseleave',()=>{

        btn.style.transform =
        'translateY(0px)';

    });

});
