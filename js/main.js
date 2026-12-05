window.addEventListener('load', () => {
    // --- 1. LÓGICA DO MENU MOBILE ---
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('overlay');
    const menuLinks = document.querySelectorAll('.menu-link');

    const toggleMenu = () => {
        const isActive = mobileMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        
        const icon = menuToggle.querySelector('i');
        if (isActive) {
            icon.classList.replace('fa-bars-staggered', 'fa-xmark');
            document.body.style.overflow = 'hidden'; 
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars-staggered');
            document.body.style.overflow = 'auto';
        }
    };

    menuToggle.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);
    
    menuLinks.forEach(link => link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) toggleMenu();
    }));

    // --- 2. EFEITO DA NAVBAR AO SCROLL ---
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });

    // --- 3. SCROLL REVEAL ---
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 80) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', reveal);
    reveal();

    // --- 4. FILTRO DO PORTFÓLIO (LÓGICA EDGAR) ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    const filterProjects = (category) => {
        // Fade-out suave de todos os itens ativos
        projectItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            // Timeout para esperar a transição do CSS terminar antes de dar display none
            setTimeout(() => { 
                item.style.display = 'none'; 
            }, 300);
        });

        // Entrada dos novos itens
        setTimeout(() => {
            if (category === 'all') {
                // Mostra apenas o primeiro de cada categoria no "Destaque"
                const categories = ['maker', 'dev', 'work'];
                categories.forEach(cat => {
                    const firstItem = document.querySelector(`.project-item.${cat}`);
                    if (firstItem) renderItem(firstItem);
                });
            } else {
                // Mostra todos da categoria selecionada
                const selectedItems = document.querySelectorAll(`.project-item.${category}`);
                selectedItems.forEach(item => renderItem(item));
            }
        }, 310); // Tempo ligeiramente maior que o transition do CSS
    };

    const renderItem = (el) => {
        el.style.display = 'flex';
        // Pequeno delay para o navegador registrar o display flex antes de iniciar a opacidade
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'scale(1)';
        }, 50);
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProjects(btn.getAttribute('data-filter'));
        });
    });

    // Inicia com os destaques
    filterProjects('all');

    // --- 5. FORMULÁRIO DE CONTATO ---
    // Sem backend: abre o e-mail do Edgar já preenchido com a mensagem.
    const formContato = document.getElementById('form-contato');
    const formStatus = document.getElementById('form-status');
    if (formContato) {
        formContato.addEventListener('submit', (event) => {
            event.preventDefault();
            const nome = formContato.nome ? formContato.nome.value.trim() : '';
            const email = formContato.email ? formContato.email.value.trim() : '';
            const mensagem = formContato.mensagem ? formContato.mensagem.value.trim() : '';
            const assunto = encodeURIComponent('Contato pelo portfólio — ' + nome);
            const corpo = encodeURIComponent('Nome: ' + nome + '\nE-mail: ' + email + '\n\n' + mensagem);
            window.location.href = 'mailto:edgar.peixoto@gmail.com?subject=' + assunto + '&body=' + corpo;
            if (formStatus) {
                formStatus.textContent = 'Abrindo seu aplicativo de e-mail com a mensagem pronta. Obrigado, ' + (nome || 'visitante') + '!';
            }
        });
    }
});