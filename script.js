document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollTopBtn = document.getElementById('scrollTop');
    const contactForm = document.querySelector('.contact-form');

    // Elementos da Logo e Hero
    const heroImageWrapper = document.querySelector('.hero-image-wrapper');
    const heroLogo = document.querySelector('.hero-image-wrapper img');
    const navLogo = document.querySelector('.nav-logo h2');

    // 1. Interatividade na Logo Principal (Efeito Parallax 3D & Tilt no Hero)
    if (heroImageWrapper && heroLogo) {
        const heroSection = document.querySelector('.hero');

        // Efeito de movimento 3D ao passar o mouse na área Hero
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            // Calcula o deslocamento do cursor (-1 a 1)
            const x = (clientX / innerWidth - 0.5) * 2;
            const y = (clientY / innerHeight - 0.5) * 2;

            // Aplica rotação sutil e translação em 3D na logo
            heroLogo.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale3d(1.03, 1.03, 1.03)`;
            heroImageWrapper.style.transform = `translate(${x * 8}px, ${y * 8}px)`;
        });

        // Reseta a posição original quando o mouse sai da seção Hero
        heroSection.addEventListener('mouseleave', () => {
            heroLogo.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
            heroImageWrapper.style.transform = 'translate(0px, 0px)';
            heroLogo.style.transition = 'transform 0.5s ease';
            heroImageWrapper.style.transition = 'transform 0.5s ease';
        });

        // Remove a transição suave durante o movimento para manter a resposta imediata
        heroSection.addEventListener('mouseenter', () => {
            heroLogo.style.transition = 'none';
            heroImageWrapper.style.transition = 'none';
        });

        // Efeito interativo ao clicar na logo principal (Pulso / Glow)
        heroLogo.addEventListener('click', () => {
            heroLogo.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            heroLogo.style.transform = 'scale(1.1) rotate(2deg)';
            setTimeout(() => {
                heroLogo.style.transform = 'scale(1) rotate(0deg)';
            }, 300);
        });
    }

    // Interatividade na Logo do Menu (Voltar ao topo ao clicar na marca)
    if (navLogo) {
        navLogo.style.cursor = 'pointer';
        navLogo.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 2. Mobile Menu Toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // 3. Header Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Highlight Active Nav Link on Scroll
    function setActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    }

    // Debounce para otimizar a rolagem
    function debounce(func, wait = 50) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    window.addEventListener('scroll', debounce(setActiveNavLink, 50));

    // 5. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Scroll to Top Button
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 7. Intersection Observer para Animações de Entrada
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        '.service-card, .tech-card, .about-content, .contact-content'
    );

    animatedElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });

    // 8. Envio do Formulário de Contato
    if (contactForm) {
        contactForm.addEventListener('submit', () => {
        // O formulário será enviado normalmente para o FormSubmit
        console.log('Enviando formulário via FormSubmit...');
    });
}

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const solution = document.getElementById('solution').value;

            if (name && phone && email && solution) {
                alert(`Obrigado, ${name}! Sua mensagem foi enviada com sucesso. A equipe da MarinDev entrará em contato em breve.`);
                contactForm.reset();
            }
        });
    

    // Mensagens no Console
    console.log('%c🚀 MarinDev - Conectando Ideias ao Digital', 'color: #c49a6c; font-size: 16px; font-weight: bold;');
    console.log('%cDesenvolvido por Kyllane Marin', 'color: #ffffff; background-color: #121212; padding: 4px 8px; border-radius: 4px;');
;