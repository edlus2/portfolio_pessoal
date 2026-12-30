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
            window.location.href = 'mailto:edgar.ludis2@gmail.com?subject=' + assunto + '&body=' + corpo;
            if (formStatus) {
                formStatus.textContent = 'Abrindo seu aplicativo de e-mail com a mensagem pronta. Obrigado, ' + (nome || 'visitante') + '!';
            }
        });
    }

    // --- 6. BICHINHO 3D — persegue o mouse por todo o site ---
    initBichinho();
});

// Bichinho: um alienzinho verde 3D, montado com primitivas do Three.js
// (corpo redondo, barriga clara, olhos grandes, antena com bolinha brilhante,
// bracinhos e pezinhos). Ele vive num canvas fixo e transparente por cima
// do site todo, sem bloquear cliques, e persegue o ponto do mouse ou do
// toque onde quer que ele esteja na página. Quando alcança o ponto, ele
// fica parado, respirando e piscando; quando o mouse se mexe, ele pula e
// corre atrás de novo. Se o Three.js não carregar, nada aparece e o site
// continua normal.
function initBichinho() {
    const canvas = document.getElementById('bichinho-canvas');
    if (!canvas || typeof THREE === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    // Câmera olhando para um plano na tela: o bichinho se move em X/Y da tela.
    const camera = new THREE.PerspectiveCamera(45, 2, 0.1, 100);
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const luz = new THREE.DirectionalLight(0xffffff, 0.9);
    luz.position.set(3, 5, 6);
    scene.add(luz);

    const metal = new THREE.MeshStandardMaterial({ color: 0xb8bcc2, roughness: 0.35, metalness: 0.75 });
    const metalEscuro = new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.4, metalness: 0.8 });
    const brancoMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    const pretoMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.12, metalness: 0.2 });
    const vermelhoMat = new THREE.MeshStandardMaterial({ color: 0xff2a2a, roughness: 0.3, emissive: 0xaa0000, emissiveIntensity: 0.55 });
    const bicho = new THREE.Group(); scene.add(bicho);
    const corpo = new THREE.Group(); bicho.add(corpo);
    function caixa(w,h,d,mat,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);corpo.add(m);return m;}
    function esfera(r,mat,x,y,z){const m=new THREE.Mesh(new THREE.SphereGeometry(r,24,18),mat);m.position.set(x,y,z);corpo.add(m);return m;}
    function cilindro(r1,r2,h,mat,x,y,z,rz){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,24),mat);m.position.set(x,y,z);if(rz)m.rotation.z=rz;corpo.add(m);return m;}
    // cabeça caixa + olho único
    caixa(0.95,0.8,0.72,metal,0,0.35,0);
    const aro=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.045,12,32),metalEscuro); aro.position.set(0,0.35,0.38); corpo.add(aro);
    const pupilas=[]; const grupoPupila=new THREE.Group(); grupoPupila.position.set(0,0.35,0.4);
    const olho=new THREE.Mesh(new THREE.SphereGeometry(0.21,28,20),pretoMat); olho.scale.z=0.55; grupoPupila.add(olho);
    const brilho=new THREE.Mesh(new THREE.SphereGeometry(0.045,12,10),brancoMat); brilho.position.set(0.07,0.08,0.1); grupoPupila.add(brilho);
    corpo.add(grupoPupila); pupilas.push({grupo:grupoPupila,x:0});
    // orelhas laterais com luz vermelha
    [-0.62,0.62].forEach(x=>{cilindro(0.34,0.34,0.28,metalEscuro,x,0.35,0,Math.PI/2);cilindro(0.24,0.3,0.18,metal,x+(x<0?-0.2:0.2),0.35,0,Math.PI/2);esfera(0.055,vermelhoMat,x,0.28,0.34);});
    // antenas: argola e alvo vermelho
    cilindro(0.018,0.018,0.34,metalEscuro,-0.3,0.9,0,0.5);
    const argola=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.018,10,24),metalEscuro); argola.position.set(-0.42,1.06,0); corpo.add(argola);
    cilindro(0.018,0.018,0.3,metalEscuro,0.32,0.9,0,-0.15);
    const bolinha=esfera(0.09,vermelhoMat,0.36,1.08,0);
    const alvoAntena=new THREE.Mesh(new THREE.TorusGeometry(0.12,0.025,10,28),metalEscuro); alvoAntena.position.copy(bolinha.position); corpo.add(alvoAntena);
    esfera(0.045,vermelhoMat,0, -0.38,0.36);
    // pescoço e tronco
    cilindro(0.2,0.2,0.16,metalEscuro,0,-0.12,0);
    const tronco=caixa(0.82,0.5,0.55,metal,0,-0.42,0); tronco.scale.z=1;
    esfera(0.05,vermelhoMat,0.08,-0.45,0.3);
    caixa(0.16,0.07,0.03,metalEscuro,-0.18,-0.4,0.29); caixa(0.07,0.045,0.035,vermelhoMat,-0.14,-0.4,0.3);
    function membro(material,raio,comprimento,x,y){const pivor=new THREE.Group();pivor.position.set(x,y,0);const parte=new THREE.Mesh(new THREE.CapsuleGeometry(raio,comprimento,6,14),material);parte.position.y=-comprimento/2;pivor.add(parte);bicho.add(pivor);return pivor;}
    const bracoEsq=membro(metalEscuro,0.09,0.38,-0.52,-0.3);
    const bracoDir=membro(metalEscuro,0.09,0.38,0.52,-0.3);
    [bracoEsq,bracoDir].forEach(b=>{const mao=new THREE.Mesh(new THREE.SphereGeometry(0.13,18,14),metal);mao.position.y=-0.48;b.add(mao);[-0.08,0,0.08].forEach(dx=>{const dedo=new THREE.Mesh(new THREE.CapsuleGeometry(0.028,0.12,4,10),metalEscuro);dedo.position.set(dx,-0.64,0.03);dedo.rotation.z=dx*2;b.add(dedo);});});
    const peEsq=membro(metalEscuro,0.1,0.16,-0.24,-0.68);
    const peDir=membro(metalEscuro,0.1,0.16,0.24,-0.68);
    [peEsq,peDir].forEach(pe=>{const sapato=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.17,0.14,20),metalEscuro);sapato.position.y=-0.24;pe.add(sapato);});
    // Sombra suave no chão imaginário, abaixo do bicho
    const sombra = new THREE.Mesh(
        new THREE.CircleGeometry(0.38, 24),
        new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.08 })
    );
    sombra.position.set(0, -0.92, -0.1); sombra.scale.y=0.35;
    bicho.add(sombra);

    // O alvo é o mouse na tela, convertido para o mundo 3D no plano z=0.
    const alvo = new THREE.Vector3(1.5, -0.5, 0);
    const raio = new THREE.Raycaster();
    const planoTela = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const ponto = new THREE.Vector3();
    let limiteX = 4;
    let limiteY = 2.5;

    function atualizarAlvo(clientX, clientY) {
        const nx = (clientX / window.innerWidth) * 2 - 1;
        const ny = -((clientY / window.innerHeight) * 2 - 1);
        raio.setFromCamera({ x: nx, y: ny }, camera);
        if (raio.ray.intersectPlane(planoTela, ponto)) {
            alvo.x = Math.max(-limiteX, Math.min(limiteX, ponto.x));
            alvo.y = Math.max(-limiteY, Math.min(limiteY, ponto.y));
        }
    }
    window.addEventListener('pointermove', (e) => atualizarAlvo(e.clientX, e.clientY), { passive: true });
    window.addEventListener('pointerdown', (e) => atualizarAlvo(e.clientX, e.clientY), { passive: true });

    function redimensionar() {
        const largura = window.innerWidth;
        const altura = window.innerHeight;
        renderer.setSize(largura, altura, false);
        camera.aspect = largura / altura;
        camera.updateProjectionMatrix();
        const alturaVisivel = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        limiteX = (alturaVisivel * camera.aspect) / 2 - 0.7;
        limiteY = alturaVisivel / 2 - 0.7;
    }
    window.addEventListener('resize', redimensionar);
    redimensionar();
    bicho.position.set(0, -0.5, 0);

    let ultimoTempo = performance.now();
    let tempoCorrida = 0;
    let proximoPiscar = performance.now() + 2500;

    function animar(agora) {
        requestAnimationFrame(animar);
        const dt = Math.min((agora - ultimoTempo) / 1000, 0.05);
        ultimoTempo = agora;

        const dx = alvo.x - bicho.position.x;
        const dy = alvo.y - bicho.position.y;
        const distancia = Math.hypot(dx, dy);
        const correndo = distancia > 0.25;

        if (correndo) {
            const velocidade = Math.min(5, 1.2 + distancia * 1.5);
            bicho.position.x += (dx / distancia) * velocidade * dt;
            bicho.position.y += (dy / distancia) * velocidade * dt;
            tempoCorrida += dt * (8 + velocidade * 2);
            const balanco = Math.sin(tempoCorrida);
            bracoEsq.rotation.z = balanco * 0.9 + 0.4;
            bracoDir.rotation.z = -balanco * 0.9 - 0.4;
            peEsq.rotation.z = balanco * 0.55;
            peDir.rotation.z = -balanco * 0.55;
            peEsq.position.y = -0.68 + Math.max(0, balanco) * 0.09;
            peDir.position.y = -0.68 + Math.max(0, -balanco) * 0.09;
            // Pula enquanto corre e inclina para o lado do movimento
            // (o pulo é só visual, no corpo, para não empurrar a posição)
            corpo.position.y = Math.abs(Math.sin(tempoCorrida)) * 0.08;
            bicho.rotation.z = Math.max(-0.25, Math.min(0.25, -dx * 0.08));
            corpo.scale.set(1,1,1);
        } else {
            bracoEsq.rotation.z *= 0.85;
            bracoDir.rotation.z *= 0.85;
            peEsq.rotation.z *= 0.85;
            peDir.rotation.z *= 0.85;
            peEsq.position.y += (-0.68 - peEsq.position.y) * 0.2;
            peDir.position.y += (-0.68 - peDir.position.y) * 0.2;
            corpo.position.y *= 0.85;
            bicho.rotation.z *= 0.85;
            // Respiração parado
            corpo.scale.y = 1 + Math.sin(agora / 500) * 0.03;
        }

        // Pisca de vez em quando: esmaga os olhos por um instante
        if (agora > proximoPiscar) {
            bicho.scale.y = 0.92;
            proximoPiscar = agora + 2200 + Math.random() * 2000;
        } else {
            bicho.scale.y += (1 - bicho.scale.y) * Math.min(1, dt * 12);
        }
        // Pupilas olham para onde o mouse está
        const olharX = Math.max(-0.055, Math.min(0.055, dx * 0.035));
        const olharY = Math.max(-0.045, Math.min(0.045, dy * 0.03));
        pupilas.forEach((p) => {
            p.grupo.position.x += ((p.x + olharX) - p.grupo.position.x) * Math.min(1, dt * 10);
            p.grupo.position.y += ((0.35 + olharY) - p.grupo.position.y) * Math.min(1, dt * 10);
        });
        // Antena balança
        bolinha.position.x = 0.36 + Math.sin(agora / 400) * 0.02; alvoAntena.position.x = bolinha.position.x;

        renderer.render(scene, camera);
    }
    requestAnimationFrame(animar);
}
