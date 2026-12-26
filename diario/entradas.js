// Entradas do Diário de Aprendizado — Edgar Peixoto.
// É ESTE arquivo que recebe as entradas novas: acrescente um objeto no
// começo do array (a mais recente fica no topo) com:
//   data: "AAAA-MM-DD" (ISO, para ordenar e exibir),
//   tag:  "Tema · DD/MM/AAAA" (exibida no cartão),
//   titulo, texto, link ("Ver no GitHub").
// A página diario/index.html lê este array, ordena por data (mais recente
// primeiro) e renderiza os cartões com busca e paginação.
const ENTRADAS = [
  {
    data: "2026-12-25",
    tag: "Unity · 25/12/2026",
    titulo: "Orbit Dominion e Quest for Her: só modelos grátis ou comprados, ponte de rampa, 5 postos neutros e vilarejo refeito",
    texto: "Começando pelo que ficou depois das 22h de ontem, no Orbit Dominion Edlu mandou substituir todas as árvores e o arbusto velhos pelas novas que ele subiu pelo Drive — árvore comum, árvore de fantasia curva do Mapa 1, pinheiro clareado por código, tronco e arbusto novos, com o código preferindo os nomes novos — e os assets novos dos 5 mapas entraram com 17 decorações escolhidas dos pacotes que ele mandou: pedra por bioma, cacto, arbusto seco, crânio e osso no Deserto, cristal azul e ruína na Lua, cogumelos no Pântano e cristal vermelho, coluna e pedra na Cratera; a conferência no GitHub confirmou os arquivos idênticos byte a byte aos zips, restando só 11 FBX antigos opcionais para ele apagar. Também foram corrigidos o erro que aparecia ao apertar WASD, trocando o módulo de entrada da tela inicial pelo legado sem mudar os controles, a pedra quadrada que aparecia em todos os mapas, as linhas que cortavam a tela de carregamento e o borrão de nuvens baixas no Pântano, tudo aprovado e enviado, com o veredito jogando pendente. No Quest for Her, ele disse que não estava satisfeito com o mapa como estava e pediu várias casinhas onde o jogo começa e um ponto de outra cor mostrando onde entra no vilarejo; o lote 19 foi preparado com casinhas, barracas de mercado, poço, cercas e lampiões ao redor da praça e só os pontos de entrada em verde-esmeralda com aro dourado, junto com a pesquisa de pacotes grátis para personagens, inimigos, interface, texturas e arquitetura. O dia 25 foi de organizar de onde vêm os modelos 3D dos dois jogos: Edlu pesquisou modelos com o assistente, ficou decidido que pacote pago redistribuído não entra nos jogos nem no GitHub público, nem temporariamente, e o caminho passou a ser comprar no site oficial ou usar pacote grátis, conferindo a licença antes do uso. Ele assinou o KitBash3D e subiu Future Warfare e Drones no Drive para verificação, e o aprendizado foi que biblioteca realista de render pesa demais para jogo no Xbox: o critério de busca virou modelo pronto para jogo, low poly, FBX com texturas PBR, pacote Unity/URP, LOD e, para personagem, rig e animação, evitando high poly e archviz. No Quest, o Cannon Unicorn comprado se revelou um canhão histórico cercado de caixas e barris, e não um unicórnio, e os pacotes Synty POLYGON comprados no oficial chegaram a ser preparados, mas Edlu cancelou os dois caminhos no mesmo dia e preferiu baixar os modelos FREE da pesquisa; a remoção foi preparada mantendo o lote 19 e ainda ganhou ruas de vilarejo com casinhas visíveis andando no mapa, para parecer vilarejo de verdade. Com os 9 pacotes FREE que ele subiu no Drive, o código foi aprovado e enviado junto com um zip só com o que será usado — Pai e Mãe provisórios sem substituir o FBX dele, slime tingido por bioma, múmia, pinguim, tigre e cachorro tingidos, dragões para chefes, marcos do vilarejo, castelo no Portão das 5 Chaves, armas, escudos, interface e chão —, faltando o esqueleto grátis para os esqueletos deixarem de ser provisórios; testando, ele fotografou 5 erros de material no Console, a causa era a limpeza do montador truncando os materiais, e o zip foi regerado com o mesmo nome e os arquivos corrigidos. A pesquisa sem limite de pacotes grátis para finalizar o Quest também foi entregue, com sons, fundos de batalha em imagem, inimigos, personagens, texturas, arquitetura, interface e efeitos, conferindo o Drive antes para não pedir duplicado. Ele aprovou as casinhas, mas achou a casa central, o mapa e a estrada feios, e a correção visual aprovada e enviada trocou a casa central pela casa medieval grátis maior e de frente para a praça e devolveu chão e estrada ao kit pintado — grama verde e estrada bege com meio-fio de pedra —, porque o chão grátis novo passava na frente e deixava lama marrom e pedra laranja; o veredito é o Play dele. No Orbit, Edlu cancelou a antena de cenário e decidiu buscar só arquivo grátis: a pesquisa de 31 pacotes para finalizar o jogo foi conferida no Drive e 30 já estavam lá, e o lote de assets free aprovado e enviado trouxe ruínas Mossgate, Torre Fixa e Gerador provisórios grátis até o Tripo liberar. Testando, ele mandou tirar as bordas azuis dos mapas e corrigir os inimigos agarrando na ponte do Mapa 2, e o lote removeu as faixas ciano mantendo o bloqueio invisível e refez a travessia em pista lateral; a torre do pacote Tower Defence virou o visual dos guardas dos postos neutros, com explosão e fogo grátis nos efeitos, mas o escudo mágico ficou feio e foi removido a pedido dele, junto com personagem embaixo da ponte, colunas dos cantos, torre e cristais flutuando e pedras quadradas. A ponte do Mapa 2 virou ponte de rampa de verdade, grande de um lado ao outro, nivelada com o mapa e com a estrada de terra chegando alinhada às duas entradas; junto vieram o reaplanamento ao redor das bases para nenhuma ficar metade voando na beira da cratera, lanterna 3D no lugar dos postes primitivos e pedra natural no lugar da pedra quadrada da Lua. A cratera criada em base, depois de várias tentativas, não ficou boa e Edlu mandou tirar dos modos, ficando só a cratera grande do Mapa 5. Todos os mapas passaram a ter 5 bases neutras, com guardas, captura e renda iguais e layout simétrico, e um botão provisório MAPA TODO abaixo do PAUSA mostra o mapa inteiro e volta ao zoom normal. A partir das fotos de referência dele, os mapas ganharam anel de montanhas e árvores atrás da cerca mostrando onde não dá para passar, com o limite jogável diminuído até a cerca e as pedras do lado de fora, nuvens melhores, estradas com sulcos reforçados e identidade por bioma, sem download novo; fechando o dia, a base deformada foi corrigida com escala uniforme que preserva as proporções e as pedras viraram obstáculo de verdade para tropa e nave pousada, com o veredito jogando e a fluidez no Xbox ainda pendentes.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-24",
    tag: "Unity · 24/12/2026",
    titulo: "Quest for Her nasce no Unity e Orbit Dominion ganha tiros, espanhol e retratos",
    texto: "De manhã, Edlu aprovou o envio do Diário de 23/12 e seguiu no Orbit Dominion: os nomes de Poder 1 e Poder 2 dos 10 personagens foram encurtados para não vazarem da caixa do HUD, os tiros ganharam o estilo que ele pediu a partir do AirMech — feixe/risco brilhante como padrão, bola só no especial/orgânico de alguns e míssil guiado ou pesado em outros, sem mudar dano, velocidade ou cadência — e um erro de coleção modificada ao matar com dano em área foi corrigido. Também entraram, aprovados e enviados, texto maior em todas as telas, espanhol nas Opções ao lado de Português (Brasil) e English, arte em inglês e em espanhol da tela inicial e do carregamento em zips para extrair dentro da pasta Orbit dominion, retratos do ET e do comandante inimigo no HUD e ajustes de organização das pastas, com a conferência no GitHub confirmando retratos, artes, especiais, emblemas, biomas e o Caminhão Médico provisório no lugar; a organização manual de algumas pastas antigas continua aberta e o veredito jogando desses lotes ficou pendente. O dia também marcou o nascimento de um jogo novo, o Quest for Her (Jornada por Ela), definido por Edlu como um RPG de tabuleiro por turnos estilo Dokapon em Unity com modelos 3D: pai ou mãe resgata a filha raptada pelo Chefe das Sombras, coletando as 5 Chaves Elementais dos subchefes do Vulcão, do Deserto, das Ilhas da Tempestade, da Floresta Anciã e do Reino de Gelo para abrir o Portão das 5 Chaves, com Vilarejo Inicial no centro do mapa único, roleta de 1 a 6 e casas de batalha, evento, baú e neutra. Ele aprovou começar a base completa numa pasta nova Quest for Her no repositório Unity, ao lado do Orbit Dominion e sem tocar nele, e os lotes foram saindo e sendo aprovados e enviados ao longo do dia: a base jogável do início ao fim, correções de pacote e compilação, movimento sem clique com roleta 3D embaixo da tela e setas/analógico, mapa gigante aleatório e espaçoso com 423 casas — Vilarejo com 60 e regiões com dezenas de casas — parando e acionando a casa só no fim da contagem, HUD no layout da referência dele com retrato, nível, HP e magia no topo, Bolsa de equipamentos e Mapa do alto, textura de chão por bioma, eventos da semana, missões da taverna, viajantes e música por região, batalha em arena separada frente a frente no estilo das referências dele, caminhos ligando as casas, história encenada do rapto ao resgate e referências de família, chefes, marcos e monstros do Vulcão para gerar no Tripo. Na sequência, a Bolsa foi refeita como a foto-alvo dele, só com arma, escudo e roupa — sem cajado —, a roleta ganhou aro e disco separados como a imagem que ele mandou, a câmera recuou, e o FBX provisório do Pai foi revisado: forma certa e de frente, mas sem a textura Image_0 embutida e com câmera e luz do Blender dentro, que renderizavam por cima da câmera do jogo e sumiam com o mundo; a correção remove câmera, luz e AudioListener de todo FBX instanciado. Depois a Bolsa ficou só equipamento, sem as bolas ao redor do personagem, as Ações de Turno viraram STATUS, ITEM e MISSÕES, e cada região virou uma ilha flutuante própria com pontes sobre o vazio. Fechando o dia, Edlu compartilhou pacotes de modelos pelo Drive para análise — sem deixar pacote grande inteiro no repositório — e o lote 17, aprovado e enviado, trouxe um zip só com os modelos escolhidos e suas texturas para extrair dentro de Quest for Her, refazendo a parte do pacote apagado e ligando o código aos modelos novos com fallback provisório; testando, ele ainda viu várias coisas sem textura no vilarejo, causa em investigação modelo por modelo. Stats, preços e recompensas seguem provisórios, a validação daqui é estática, sem Unity, e quem prova cada lote é o Play dele.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-23",
    tag: "Unity · 23/12/2026",
    titulo: "Orbit Dominion: IA e balanceamento novos, conquistas por nível, inglês e poderes por personagem",
    texto: "Começando pelo que ficou depois das 22h de ontem, Edlu mandou fazer três lotes de uma vez e aprovou o envio dos três: a página do Orbit Dominion no portfólio e o card da home atualizados — 13 tropas com ET e Médico, robô de chão, vitrine inclinada flutuando sem giro, 3 skins próprias por nave, mapas gerados por código com 5 biomas fotográficos e curvas em S, fundação octogonal, carregamento novo e tudo grátis para teste, ainda sem galeria de prints reais —, as telas do lobby no padrão, com “POSIÇÃO” no lugar de “SLOT”, prompts trocando entre PC e controle, sem rodapé duplicado nem sombra de texto e halo ciano no INICIAR, e os sons novos sintetizados de foco, negado, impacto, cura, tropa pronta, embarque e decolar/pousar, com crossfade entre menu e batalha, ducking e panorâmica, com os volumes ainda estimativa. Em seguida, também a pedido dele, entraram o balanceamento das tropas por vida e dano por energia — Médico curando 4,5% por segundo sem empilhar, Poder 2 voltando em 15 segundos, evoluir a base custando 200/400 e a IA pagando o custo real —, a IA inimiga refeita, capturando posto por valor, defendendo o ameaçado, recuando machucada para curar, usando poderes, abrindo segunda frente e montando a composição contra o exército do jogador, com a dificuldade somando a fase da Campanha e composição por onda na Sobrevivência, e os efeitos de batalha com rastro de tiro, flash de impacto e anel na explosão, na captura e no pouso, respeitando a qualidade Baixa e o reduzir clarões; a calibragem é inicial, então o Fácil pode ter ficado fácil demais e o Avançado apertar. O terceiro lote da noite — desempenho no Xbox, com materiais em cache, Baixa sem sombra do sol em decoração e tropa e log [Orbit FPS] no Console, dicas contextuais uma por vez, aprendidas ao fazer a ação e só nas próximas 3 partidas concluídas, e conquistas de 12 para 20 com aviso em fila — ficou pronto só localmente, e de manhã Edlu aprovou o envio de todos. Testando, ele fotografou 5 erros de compilação; a correção foi aprovada e enviada, faltando ele dar Pull e confirmar que o Unity saiu do Safe Mode sem erro vermelho no Console antes de testar os lotes. À noite vieram mais lotes enviados: as conquistas viraram 20 famílias com níveis de 1 a 5, mostrando nível, atual/meta e porcentagem, com recompensa de XP e moedas maior nos níveis difíceis e emblemas próprios em zip para extrair; a Sobrevivência ganhou a horda saindo dos portais e marchando para a base central — o defeito era a tropa nascer com ordem herdada e ficar parada — e o progresso da onda no topo, sem barra vermelha vazia; Loja e Bolsa ganharam os selos EQUIPADO, NA COLEÇÃO e LIBERADO (TESTE), skins só da nave equipada e troca de posição da tropa na Bolsa; entraram ajustes no Modo Livre, no save e de acessibilidade e a opção de idioma inglês nas Opções; as poças ganharam contorno natural, sem quadrado, e as bases perderam o retângulo marrom sobrando na frente e atrás; e cada personagem ganhou tiro de nave próprio e Poder 1 e Poder 2 próprios, com 20 imagens de especial, 2 por personagem, em zip para extrair, enquanto soldado veículo passou a atirar obús grosso e lento e soldado a pé, rajada de 3 tiros finos, com o Médico só curando. Ressalvas honestas: nem toda arte de especial combina 1 a 1 com o poder implementado e as caixas do HUD ainda dizem “TIRO TRIPLO/ESPECIAL”. Falta ele dar Pull, extrair os zips dos emblemas e dos especiais dentro da pasta Orbit dominion, dar Push, abrir a cena em Assets/Scenes e dar o veredito jogando num Play só.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-22",
    tag: "Unity · 22/12/2026",
    titulo: "Orbit Dominion: estrada sem faixas laterais, curvas, biomas fotográficos e carregamento novo",
    texto: "Começando pelo que ficou depois das 22h de ontem, a estrada v10 finalmente apareceu de verdade — a causa era geométrica: a fita nascia de costas e era descartada no culling, então só se via a pintura assada no chão — e de manhã Edlu aprovou o meio dela, mas as faixas laterais ainda estavam ruins. A v11 tentou dissolver o acostamento na grama com material transparente e ele jogou e disse “ainda estar”; a v12 removeu o acostamento geométrico de vez, deixando a borda da foto da estrada encontrar a grama direto, e jogando ele achou que ficou bom, só com um trecho mais escuro que o outro e as estradas retas demais. À noite, a v13 trouxe curvas leves em S saindo e chegando pela frente das bases, pedra na dobra de trecho longo e brilho igual nos trechos — o Mapa 2 continua reto pela ponte — e a v14 levou o padrão fotográfico da Planície aos outros 4 biomas, com texturas de chão e estrada de Deserto, Lua, Pântano e Cratera, sem placas na Lua e na Cratera; os dois lotes foram aprovados e enviados, sem ele ter visto a v13 jogando ainda, faltando extrair o zip das texturas v14 dentro da pasta Orbit dominion, dar Push e o veredito nos Mapas 1 a 5. Também à noite, a tela de carregamento foi redesenhada a pedido dele: sem os três pontinhos, placa desenhada no topo — “CARREGANDO A PARTIDA” ou “VOLTANDO AO LOBBY” — e embaixo só a barra mais bonita, com halo ciano e ponta brilhando, e a dica, sem quadro, porcentagem ou etapa; aprovado e enviado, faltando ele extrair o zip das placas, dar Push e confirmar jogando. Ele deixou claro que o chão e a estrada melhoraram bastante, mas ainda não são a versão final — seguir sem ficar agarrado num ponto só e melhorar depois do jogo completo — e que personagem de chão e naves ficam para o mês que vem, quando o limite do Tripo liberar.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-21",
    tag: "Unity · 21/12/2026",
    titulo: "Orbit Dominion: chão v2, fundação das bases, Caminhão Médico e grama fotográfica",
    texto: "Edlu encaminhou tutoriais e pacotes gratuitos de Terrain porque ainda achava o chão do Orbit Dominion meio genérico; como o chão do jogo é uma malha gerada por código, e não Unity Terrain, a ideia foi adaptada em vez de copiada: o chão detalhado aprovado e enviado ganhou detail map do URP Lit gerado por código, com albedo tileável repetindo a cada 5 m a partir da textura de cada bioma e detail normal. Testando, ele disse que melhorou bastante, mas que ainda tinha espaço — e veio o chão v2, também aprovado e enviado, com texturas novas dos 5 biomas conferidas no GitHub nos tamanhos exatos, anti-repetição em duas escalas, AO assado, detail por bioma a cada 4 m e micro-detalhes 3D fundidos, 700 na qualidade Baixa do Xbox. Por ideia dele nasceu o Caminhão Médico, tropa de suporte que não atira e cura os aliados ao redor com um anel verde, procurando o ferido mais próximo ao avançar; o limite mensal de 45 exportações do Tripo acabou no mesmo dia, então o modelo definitivo ficou gerado aguardando o mês seguinte e um provisório revisado foi empacotado para ele extrair, com o código já enviado. À noite, a estrada que ele achou bem feia ganhou uma v3 só por código, aprovada, enviada e elogiada por ele jogando, e as bases ganharam uma fundação octogonal 3D gerada por código — laje tingida pelo bioma, faixa e pilares na cor do dono, rampa frontal e avental de terra dissolvendo no chão, sem voltar à plataforma cinza — junto com lagoa de borda dissolvida e pradaria manchada; jogando, ele achou a base com qualidade boa, mas o mapa ainda não acompanhava. O lote do mapa v3 corrigiu a fundação rosa ao fixar a cor da facção — azul do jogador, vermelho do inimigo e âmbar do neutro — e foi enviado, mas jogando Edlu achou que o mapa piorou em relação à revisão anterior e mandou a foto de como queria, com grama densa e estrada de sulcos, ao lado da foto de como estava. Aí veio a sequência do mapa v4 ao v8 na mesma noite: a v4 trouxe texturas fotográficas novas de grama e estrada, extraídas e subidas por ele e conferidas no GitHub nos tamanhos exatos, mas ele melhorou só um pouco e não viu o chão enviado; a v5 tentou fazer o detail map ser a própria foto e ainda não apareceu nada; a v6 colocou a foto tileada direto no material e o chão saiu rosa. A causa era a conversão dupla de cor ao recriar a textura a partir dos pixels lidos, e a v7 corrigiu usando a foto original direto no material, repetindo a cada 6 m, com detail só cinza para nunca gerar rosa — jogando, ele aprovou, “certo agora ficou bom”, mas a estrada continuou lisa e ruim. Fechando o dia, a estrada v8 aplica a mesma correção na estrada, com a foto original direta, sulcos escuros de pneu e mato no centro, já enviada e aguardando o Pull, o Play e o veredito dele jogando.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-20",
    tag: "Unity · 20/12/2026",
    titulo: "Orbit Dominion: mapas realistas, 10 naves e bases, skins e telas novas",
    texto: "Começando pelo que ficou depois das 22h de ontem, a organização das pastas avançou — naves na Loja, texturas por tipo e artes do lobby no lugar, com o código procurando cada arquivo no caminho novo —, entrou um mapa novo a partir das referências de Edlu, com estrada curva entre os postos, plataforma sob as bases, penhasco na borda e vegetação em cachos, e o Posto Avançado neutro passou a pegar a cor de quem dominou, azul do jogador ou vermelho do inimigo. Durante o dia, o chão e as estradas dos 5 biomas ficaram realistas, com a estrada de terra marrom corrigida para nunca sair branca, e Edlu gerou no Tripo as 10 decorações, as naves 2–9 e as bases 0–9, todas revisadas e empacotadas, além dos retratos das 10 naves e das artes dos 3 modos, conferidos no GitHub nos tamanhos exatos. Nos ajustes aprovados e enviados, as bases foram normalizadas para o mesmo tamanho, a vitrine passou a ampliar a nave pequena até ocupar o quadro, a fila de construção clareia aos poucos conforme o tempo, a plataforma cinza sob as bases saiu e o mato primitivo sem modelo não nasce mais. Também entraram as skins próprias por nave — umas 3 para cada uma, funcionando só naquela nave e lembradas no save — com as setas de trocar personagem e skin corrigidas. À tarde, a tela de carregamento ganhou 10 fundos, um por nave, com placa, barra segmentada e dica, e a tela antes da inicial nasceu nova, com 5 naves de cada lado se atacando, o ícone no centro, o nome do jogo e o botão INICIAR, ganhando vida por código com halo pulsante, faíscas e estrelas cadentes. Falta o veredito dele jogando nos lotes do dia; ele ainda quer a fase mais realista e vai mudar a base neutra e criar uns 5 inimigos um pouco para frente.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-19",
    tag: "Unity · 19/12/2026",
    titulo: "Orbit Dominion: Tripo assinado, mapas com relevo, soldado ET e robôs de chão",
    texto: "Começando pelo que ficou depois das 22h de ontem, os textos do jogo perderam a sombra que borrava e duplicava no hover, a plaquinha da Bolsa virou só “EQUIPADO” e o X saiu das abas que já têm volta, ficando só nas telas de preparação dos modos. Hoje Edlu confirmou que os testes da noite anterior rodaram certinhos, assinou o Tripo Starter e a nova Nave_0_VanguardaEstelar entrou bem mais profissional que a genérica, com a vitrine sem girar 360°, maior, clara e flutuando; a Batedora ET virou disco alienígena. Os mapas ganharam relevo de verdade: Mapa 5 com cratera afundada e descida suave em rampa, Mapa 2 com cânion e ponte fechada dos lados, posto sobre plataforma no meio da ponte e tropas cruzando só por ela. O personagem ET, com rig e animações de parado, andar e atirar, não convenceu como forma pousada do líder e virou soldado comprável com arma na mão, junto com tudo grátis e desbloqueado para teste. Fechando o dia, a forma pousada virou robô de uma roda por personagem — sem rig, modelo inteiro e arma já para a frente, porque fatiar deformava —, o robô azul da Vanguarda teve o giro corrigido e o tiro de frente confirmado por ele, e a base por personagem saiu do papel com a Base_0_VanguardaEstelar. Os lotes foram aprovados e enviados ao GitHub, aguardando ele extrair os pacotes, dar Push e confirmar jogando.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-18",
    tag: "Unity · 18/12/2026",
    titulo: "Orbit Dominion: auditoria de layout testada e Modo Livre refeito",
    texto: "De manhã, Edlu aprovou enviar a auditoria só de layout para testar tudo de uma vez à noite; testando, o Modo Livre ganhou o layout da referência dele, os 5 cenários dos biomas pintados, dificuldade e recompensa desenhadas e botão INICIAR novo, sem a opção de abrir a Bolsa, e a Sobrevivência e a Campanha foram igualadas ao mesmo padrão, com a tela de pausa refeita e a tela de fim de partida nova, com emblema de vitória/derrota, recompensa e estatísticas reais. Os lotes foram aprovados e enviados ao GitHub, aguardando ele baixar, extrair o kit desenhado mais recente e confirmar jogando.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-17",
    tag: "Unity · 17/12/2026",
    titulo: "Orbit Dominion: seis telas, 3 modos e telas limpas numa noite só",
    texto: "De manhã, a conferência confirmou no GitHub as 5 texturas pintadas do chão dos biomas já extraídas e subidas por Edlu, com as emendas casando sem corte visível, e à tarde a página do Orbit Dominion no portfólio foi atualizada e entrou no ar contando o jogo rodando no Xbox, as 25 patentes, o lobby escuro com abas deslizantes, os obstáculos e o chão novo. Edlu também decidiu comprar o Tripo até o fim do mês — até lá, modelo que faltar entra genérico e depois é trocado pelo profissional com o mesmo nome de arquivo, sem mexer no código — e definiu o padrão visual único do jogo: a foto de referência manda no layout, mas cor, botão e moldura seguem sempre o mesmo kit desenhado, com cada tela nascendo completa numa passada só; o kit de botões desenhados e a logo mais chamativa nasceram nesse padrão. À noite, a logo ficou só o ícone, sem o nome ao lado, a placa do título MODOS DE JOGO entrou desenhada e o botão VOLTAR virou peça curta desenhada, só em Modos, Opções e Como Jogar — fora de Bolsa, Loja, Progresso e Conquistas, que voltam por LB/RB, mouse ou B/ESC. Depois do teste dele, o SELECIONAR seguiu o mesmo modelo em verde e, como a escrita por cima parecia achatada, os botões finais nasceram com a escrita já pintada na peça: A/Enter SELECIONAR e B/ESC VOLTAR, trocando conforme o dispositivo; o código foi enviado, ele extraiu o kit e os 8 PNGs pintados foram conferidos no GitHub nos tamanhos exatos. E a noite virou maratona de telas, uma foto de layout por vez, cada uma refeita numa passada só no padrão e aprovada e enviada em seguida: a Bolsa, com categorias e equipamento ativo com vitrine 3D girando à esquerda, inventário em grade de cards desenhados no centro e detalhes com barras à direita; a Loja, com cards de raridade por preço e a vitrine girando do item focado; o Progresso, com a patente no topo, a grade das 25 patentes com cadeado nas futuras e estatísticas só com dados reais do save; as Conquistas, com filtros funcionando, emblemas próprios e barras reais; as Opções, com sliders de volume, qualidade em três segmentos e toggles, só com as opções reais que já funcionavam; e o Como Jogar em três colunas, com as teclas conferidas no código real — inclusive corrigindo uma que a pintura errava. Depois vieram também as telas dos 3 modos no mesmo padrão — Livre com seleção de mapa e dificuldade com recompensa real, Campanha com a grade de fases e cadeados, Sobrevivência com mapa de cerco e defesa — e a correção das barras do Progresso, que caíam por cima das letras. Pra fechar, a pedido dele saíram de todas as telas a barra de cima de moedas, nave, patente, conquistas e recorde e as linhas-guia de WASD/setas: fica só a informação da própria página, com o prompt dentro dos botões. O kit desenhado fechou a noite com 68 peças; falta extrair o kit atualizado uma vez só, fazer o Push e o veredito dele jogando nas telas refeitas.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-16",
    tag: "Unity · 16/12/2026",
    titulo: "Orbit Dominion: abas deslizantes, ícones e texturas do chão",
    texto: "A conferência da manhã confirmou no GitHub o lobby novo, os nomes Livre, Campanha e Sobrevivência e as 25 patentes, e à noite os 12 ícones do kit também subiram certinhos — e o fundo escuro novo também entrou, substituindo o hangar claro. Testando o jogo, Edlu elogiou a parte de cima do lobby e pediu abas deslizantes: passar o mouse sobre a barra ou apertar RB/LB no controle arrasta a tela para a aba vizinha, sem apagar e aparecer outra; foi implementado, aprovado por ele e enviado ao GitHub, junto com a correção do erro da base nova que ele fotografou testando. No meio do dia, a atualização da entrada de ontem do Diário foi aprovada e entrou no ar, e a correção do portfólio alinhou a página inicial, o card e a página do Orbit Dominion aos nomes novos dos modos e às 11 tropas. Fechando a noite, Edlu perguntou se precisaria gerar modelo 3D para o chão ficar bonito igual ao da foto de referência, e o aprendizado foi que chão bonito é textura pintada repetida — modelo 3D é só para as decorações —: foram geradas as 5 texturas dos biomas (Planície, Deserto, Lua, Pântano e Cratera), ele extraiu e subiu ao GitHub, e o código troca o chão sozinho.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-15",
    tag: "Unity · 15/12/2026",
    titulo: "Orbit Dominion: patentes, tela de modos e lobby novo",
    texto: "A pedido de Edlu, o AirMech foi estudado para melhorar o Orbit Dominion, que se inspira nele, e os 3 primeiros itens entraram no jogo com aprovação dele: repetir ou cancelar a construção no R3, cura da nave e das tropas nos postos dominados e creeps automáticos saindo só da base central. No mesmo dia, o HUD de batalha foi reorganizado a partir de uma imagem de referência dele — barras das fortalezas no topo, fila de construção à esquerda, cards e poderes no rodapé e minimapa com o tempo da partida —, os modelos 3D viraram obstáculos de verdade, bloqueando tropas e a nave pousada em vez de serem atravessados, e a fila de construção ficou legível, com retrato cinza e contagem enquanto constrói e “PRONTA” quando termina. À noite, Edlu trouxe uma lista de sugestões e mandou fazer todos os itens novos: HUD com menos texto de controle, alerta de ataque compacto, “casinha” virando Posto Avançado, pós-processamento com bloom em Média/Alta, prompts que trocam entre PC e controle, feixe ao embarcar e a remoção dos quadrados das tropas embarcadas, que não ficaram bons. Entraram também um kit de 12 ícones nos botões e cards e o sistema de patentes completo — 25 patentes de Recruta a General, níveis 1 a 5, subindo pelo XP, com ícone no lobby, na batalha e grade no Progresso — e o aprendizado do dia foi extrair cada distintivo inteiro com margem, porque fatiar a folha em grade reta cortava as asas dos ícones. Fechando a noite, o lobby perdeu o texto do rodapé, a logo diminuiu, a qualidade melhorou por código, a tela de modos foi refeita no estilo da referência dele — cards escuros com dificuldade em estrelas, Voltar embaixo centralizado e [A]/[B] dentro dos botões —, os modos foram renomeados para Livre, Campanha e Sobrevivência e a tela inicial ganhou barra superior de navegação, cartão do personagem e JOGAR grande. Tudo aprovado por ele e enviado ao GitHub, aguardando o teste jogando.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-14",
    tag: "Unity · 14/12/2026",
    titulo: "Orbit Dominion: layout e sons novos, e o jogo rodando no Xbox",
    texto: "O layout da Bolsa, da Loja e das outras telas foi alinhado ao lobby novo — fundo claro do hangar, vidro claro e borda só no foco, sem o dourado permanente da Loja — e, depois de testar jogando, Edlu pediu e aprovou som de clique em todos os 24 botões e uma música de batalha própria, diferente da do menu; layout e sons foram enviados ao GitHub. À noite veio o marco do dia: o Build And Run compilou e o Orbit Dominion abriu e rodou na TV do Xbox. Testando no controle, ele achou que criar soldado não tinha botão — a correção entrou no D-pad, junto com uma auditoria completa dos botões e do desempenho, e uma tela de carregamento nova ao iniciar e sair da partida, com pasta pronta para as 10 imagens de naves que ele vai criar.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-13",
    tag: "Unity · 13/12/2026",
    titulo: "Orbit Dominion: 23 modelos no jogo, naves próprias e Rover Blindado",
    texto: "Dia inteiro de Orbit Dominion: os 23 modelos 3D entraram com textura e Edlu confirmou tudo funcionando; vieram mapas vivos por bioma, efeitos de batalha, retratos e cards novos, bolsa e loja com modelo 3D girando, bases de frente uma para a outra e um lobby novo com fundo de hangar claro e botões todos iguais, com borda só no mouse ou no foco. Das naves próprias, 8 já estão no jogo, a 3 está revisada para subir e falta gerar a 7; o carro virou a tropa nova Rover Blindado, a pasta Modelos3D foi organizada em Naves, Soldados, Bases e Decorações e o chão genérico dos 5 biomas foi aprovado para ficar até o fim do jogo.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-12",
    tag: "Unity · 12/12/2026",
    titulo: "Orbit Dominion de volta no Unity, AirMech 3D só com 3 modos",
    texto: "O AirMech 3D foi da v20 à v23 — gráficos, som, controles e acessibilidade melhores, nave de costas corrigida, renascimento em 5 segundos e só os modos Livre, Labirinto e Onda — e o Orbit Dominion voltou no Unity com menu completo, mapas 3D editáveis, lote visual e os 10 modelos de tropas revisados e subidos ao GitHub.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-11",
    tag: "Godot · 11/12/2026",
    titulo: "AirMech 3D: da v10 à v16 em um só dia",
    texto: "Em um só dia, o AirMech 3D foi da v10 à v16: mapas Pântano, Estação Orbital e Cidade em Ruínas, Boss Rush, Defesa da Base, Missões da História, Captura a Bandeira, chefes e naves novas, editor de mapa avançado e duas passadas visuais (v13 e v14) — tudo testado e enviado ao GitHub.",
    link: "https://github.com/edlus2/Game"
  },
  {
    data: "2026-12-10",
    tag: "Godot · 10/12/2026",
    titulo: "AirMech 3D: da v2 à v7 em um só dia",
    texto: "Em um só dia, o AirMech 3D foi da v2 à v7: loja, batalha de lado, transformação nave↔mech, Sobrevivência, tutorial, poderes, chefe Destruidor, conquistas, torretas, 2 jogadores, clima por mapa, versus, história da campanha e desafios semanais — tudo testado e enviado ao GitHub.",
    link: "https://github.com/edlus2/Game"
  },
  {
    data: "2026-12-09",
    tag: "Godot · 09/12/2026",
    titulo: "Sombrio: um RPG sombrio criado do zero no Godot",
    texto: "Jogo novo inspirado num Short do NOSTRA: Kael, o Vigia, atravessa a Vila do Vale Cinzento, a Floresta do Sussurro e a Cripta das Brasas Frias até o Senhor das Brumas — com mapa-múndi e arena pintados e sprites novos do chefe e do Kael, enviados ao GitHub.",
    link: "https://github.com/edlus2/Game"
  },
  {
    data: "2026-12-08",
    tag: "Muse · 08/12/2026",
    titulo: "WhatsApp conectado: o Mestre agora fala por lá também",
    texto: "Edlu conectou o WhatsApp ao Muse e confirmou que é o mesmo assistente nos dois canais, com o mesmo contexto do Alice, do Arena, do sobrevivência, do portfólio e do diário.",
    link: "https://github.com/edlus2/portfolio_pessoal"
  },
  {
    data: "2026-12-07",
    tag: "Godot · 07/12/2026",
    titulo: "Alice no navegador: correções do teste e versão web no ar",
    texto: "Correções do teste do Edlu — modo 1 jogador, música de fundo, dado escondido com a bolsa aberta e cavaleira redesenhada do zero — e a versão web enxuta publicada em alice/jogar/, testada e funcionando no navegador.",
    link: "https://github.com/edlus2/Game"
  },
  {
    data: "2026-12-06",
    tag: "Unity · 06/12/2026",
    titulo: "Sobrevivência: queda de avião e noites de ataque",
    texto: "Jogo de sobrevivência 3D no Unity: floresta após a queda do avião, coleta de recursos, construção de casa e muros e ondas de zumbis, ETs e lobos.",
    link: "https://github.com/edlus2/Unity"
  },
  {
    data: "2026-12-06",
    tag: "Godot · 06/12/2026",
    titulo: "Arena: um AirMech Arena em 2D",
    texto: "Jogo novo criado do zero no Godot, inspirado no AirMech Arena do Xbox 360: nave que vira mech, bases para dominar e tanques que lutam sozinhos.",
    link: "https://github.com/edlus2/Game"
  },
  {
    data: "2026-12-06",
    tag: "Portfólio · 06/12/2026",
    titulo: "Portfólio expandido: uma página por projeto",
    texto: "Uma página e uma ilustração para cada projeto — Gestão Raia/Búzios, Steel Core 3D, KPI, SharePoint e os dois jogos — tudo publicado no GitHub Pages, incluindo o site completo do AirMech.",
    link: "https://github.com/edlus2/portfolio_pessoal"
  },
  {
    data: "2026-12-06",
    tag: "Godot · 06/12/2026",
    titulo: "Sistema de nível e bolsa nova no jogo Alice",
    texto: "XP por vitória, +5 de HP e MP máximos por nível e a bolsa reorganizada — enviado ao GitHub.",
    link: "https://github.com/edlus2/Game"
  },
  {
    data: "2026-12-05",
    tag: "Godot · 05/12/2026",
    titulo: "Expansão \"Os Sete Mundos\" no Alice",
    texto: "Seis mundos com tabuleiro próprio, chefes, chaves e Portal Final, mais a roleta visível estilo Dokapon.",
    link: "https://github.com/edlus2/Game"
  },
  {
    data: "2026-12-05",
    tag: "Unity · 05/12/2026",
    titulo: "Kit 3D do Vale Espelhado no AirMech",
    texto: "Obstáculos low-poly, nave alienígena de abdução e mech, ligados ao projeto por código.",
    link: "https://github.com/edlus2/Unity"
  }
];

if (typeof module !== "undefined") module.exports = { ENTRADAS };
