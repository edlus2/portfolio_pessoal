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

    // --- 6. MINI EDGAR 3D — criança correndo atrás do mouse ---
    initMiniEdgar();
});

// Mini Edgar: um modelo 3D low-poly de criança, montado com primitivas do
// Three.js (cabeça, cabelo, corpo, braços e pernas). Ele corre atrás do
// ponto do mouse/toque projetado no chão, com pernas e braços balançando,
// corpo inclinado para frente e um anel marcando o ponto que ele persegue.
// Se o Three.js não carregar, mostra a mensagem de fallback da página.
function initMiniEdgar() {
    const canvas = document.getElementById('mini-edgar-canvas');
    if (!canvas) return;
    if (typeof THREE === 'undefined') {
        const fallback = document.getElementById('mini-edgar-fallback');
        if (fallback) fallback.style.display = 'block';
        return;
    }

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f5f9);
    const camera = new THREE.PerspectiveCamera(45, 2, 0.1, 100);
    camera.position.set(0, 2.6, 6.5);
    camera.lookAt(0, 0.9, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const luz = new THREE.DirectionalLight(0xffffff, 0.9);
    luz.position.set(3, 6, 4);
    scene.add(luz);

    // Chão
    const chao = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 5),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 })
    );
    chao.rotation.x = -Math.PI / 2;
    scene.add(chao);

    const pele = new THREE.MeshStandardMaterial({ color: 0xf2c89b, roughness: 0.8 });
    const cabeloMat = new THREE.MeshStandardMaterial({ color: 0x4a2f1d, roughness: 0.9 });
    const camisaMat = new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.8 });
    const calcaMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.8 });
    const pretoMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.6 });

    const edgar = new THREE.Group();
    scene.add(edgar);

    // Corpo (camisa)
    const corpo = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.7, 16), camisaMat);
    corpo.position.y = 0.75;
    edgar.add(corpo);
    // Cabeça
    const cabeca = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 18), pele);
    cabeca.position.y = 1.45;
    edgar.add(cabeca);
    // Cabelo
    const cabelo = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 18), cabeloMat);
    cabelo.scale.set(1, 0.55, 1);
    cabelo.position.set(0, 1.62, -0.06);
    edgar.add(cabelo);
    // Olhos
    [-0.16, 0.16].forEach((x) => {
        const olho = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), pretoMat);
        olho.position.set(x, 1.48, 0.4);
        edgar.add(olho);
    });

    // Braços e pernas com pivô no ombro/quadril, para balançar correndo
    function membro(material, raio, comprimento, x, y) {
        const pivor = new THREE.Group();
        pivor.position.set(x, y, 0);
        const parte = new THREE.Mesh(new THREE.CylinderGeometry(raio, raio * 0.85, comprimento, 12), material);
        parte.position.y = -comprimento / 2;
        pivor.add(parte);
        edgar.add(pivor);
        return pivor;
    }
    const bracoEsq = membro(camisaMat, 0.09, 0.55, -0.42, 1.02);
    const bracoDir = membro(camisaMat, 0.09, 0.55, 0.42, 1.02);
    const pernaEsq = membro(calcaMat, 0.11, 0.5, -0.18, 0.42);
    const pernaDir = membro(calcaMat, 0.11, 0.5, 0.18, 0.42);

    // Anel que marca o ponto do mouse no chão
    const anel = new THREE.Mesh(
        new THREE.RingGeometry(0.18, 0.26, 32),
        new THREE.MeshBasicMaterial({ color: 0x4f46e5, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    anel.rotation.x = -Math.PI / 2;
    anel.position.set(1.5, 0.02, 0);
    scene.add(anel);

    const alvo = new THREE.Vector3(1.5, 0, 0);
    const raio = new THREE.Raycaster();
    const planoChao = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const ponto = new THREE.Vector3();

    function atualizarAlvo(clientX, clientY) {
        const ret = canvas.getBoundingClientRect();
        const nx = ((clientX - ret.left) / ret.width) * 2 - 1;
        const ny = -((clientY - ret.top) / ret.height) * 2 + 1;
        raio.setFromCamera({ x: nx, y: ny }, camera);
        if (raio.ray.intersectPlane(planoChao, ponto)) {
            alvo.x = Math.max(-4.5, Math.min(4.5, ponto.x));
            alvo.z = Math.max(-1.6, Math.min(1.6, ponto.z));
        }
    }
    canvas.addEventListener('pointermove', (e) => atualizarAlvo(e.clientX, e.clientY));
    canvas.addEventListener('pointerdown', (e) => atualizarAlvo(e.clientX, e.clientY));

    function redimensionar() {
        const largura = canvas.clientWidth || 600;
        const altura = canvas.clientHeight || 340;
        renderer.setSize(largura, altura, false);
        camera.aspect = largura / altura;
        camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', redimensionar);
    redimensionar();

    let ultimoTempo = performance.now();
    let tempoCorrida = 0;
    let anguloAtual = 0;

    function animar(agora) {
        requestAnimationFrame(animar);
        const dt = Math.min((agora - ultimoTempo) / 1000, 0.05);
        ultimoTempo = agora;

        const dx = alvo.x - edgar.position.x;
        const dz = alvo.z - edgar.position.z;
        const distancia = Math.hypot(dx, dz);
        const correndo = distancia > 0.15;

        if (correndo) {
            const velocidade = Math.min(3.2, 0.8 + distancia * 1.2);
            edgar.position.x += (dx / distancia) * velocidade * dt;
            edgar.position.z += (dz / distancia) * velocidade * dt;
            const anguloAlvo = Math.atan2(dx, dz);
            let diff = anguloAlvo - anguloAtual;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            anguloAtual += diff * Math.min(1, dt * 10);
            edgar.rotation.y = anguloAtual;
            tempoCorrida += dt * (6 + velocidade * 2.5);
            const balanco = Math.sin(tempoCorrida);
            pernaEsq.rotation.x = balanco * 0.9;
            pernaDir.rotation.x = -balanco * 0.9;
            bracoEsq.rotation.x = -balanco * 0.8;
            bracoDir.rotation.x = balanco * 0.8;
            edgar.position.y = Math.abs(Math.sin(tempoCorrida)) * 0.08;
            edgar.rotation.x = 0.12;
        } else {
            pernaEsq.rotation.x *= 0.85;
            pernaDir.rotation.x *= 0.85;
            bracoEsq.rotation.x *= 0.85;
            bracoDir.rotation.x *= 0.85;
            edgar.position.y *= 0.85;
            edgar.rotation.x *= 0.85;
            // Respiração parado
            corpo.scale.y = 1 + Math.sin(agora / 500) * 0.02;
        }

        anel.position.x = alvo.x;
        anel.position.z = alvo.z;
        const pulso = 1 + Math.sin(agora / 300) * 0.1;
        anel.scale.set(pulso, pulso, 1);

        renderer.render(scene, camera);
    }
    requestAnimationFrame(animar);
}