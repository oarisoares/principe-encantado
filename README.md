# O Príncipe Encantado — A Jornada das Torres

Jogo de plataforma vertical para navegador, mobile e desktop.

**Jogar:** https://oarisoares.github.io/principe-encantado/

## V0.8.5 — Evolução de cenários e guarda-roupa individual

- Nove torres com arquitetura e paleta próprias, três composições de fundo por torre, interpoladas pela altura real da câmera; 27 composições no total, com cache limitado a nove fundos. O corredor jogável permanece livre de decoração de alto contraste.
- Inventário, equipamento e medalhas por animal; moedas, gemas, fases e progresso geral da campanha compartilhados. Trajes de conquista são obtidos individualmente. O save v15 preserva inventário legado no animal selecionado, sem duplicar os trajes em todas as formas. Como os registros antigos não identificavam o animal, os contadores históricos são atribuídos ao animal selecionado na migração.
- Provador e coleção com seleção de animal e silhuetas bloqueadas; equipamento sincronizado com o personagem selecionado e a próxima partida em que ele for usado. Backup inclui os inventários individuais e as recompensas reconhecidas.
- Removidos os avisos de bônus de corações temporários; a assistência e as recompensas por sequência permanecem no HUD. A mensagem de primeira vitória não informa corações adicionais.
- Validação: 63 combinações simuladas de cenário/altura, limites de altitude e interpolação, sintaxe dos scripts e teste de transferência de inventários individuais. Inspeção visual e partidas físicas ainda pendentes.

## V0.8.4 — Abertura e bônus de sequência

- Abertura visual de cinco segundos, em toda a área da janela do navegador: apresentação Astra Games, castelo ao fundo, partículas, coroa e revelação do título. Transição automática para o menu, sem botão de pular e com os controles bloqueados durante a abertura. Executada uma vez por carregamento do documento, não ao retornar de uma partida. Respeita a preferência por movimento reduzido. O tempo nominal é de cinco segundos; o navegador pode atrasar temporizadores quando a página está suspensa.
- Ajuda por persistência: após três derrotas completas consecutivas na mesma torre, a próxima tentativa recebe um coração temporário; após seis derrotas, recebe dois. A ajuda permanece nas novas tentativas daquela torre até uma vitória, que zera o contador. Reiniciar ou abandonar voluntariamente uma tentativa não conta como derrota completa.
- Vitória de primeira: concluir uma torre inédita na primeira tentativa registrada concede um coração temporário na próxima torre; uma sequência de duas ou mais vitórias inéditas de primeira concede dois. Uma derrota ou vitória após repetir a torre inédita encerra essa sequência. Repetir fases já concluídas não gera novas recompensas de primeira vitória nem consome o bônus reservado para outra torre. A recompensa é consumida ao iniciar a tentativa da torre indicada.
- Corações de assistência azuis, corações de vitória dourados, corações permanentes mantidos em rosa. Os dois tipos de bônus não se somam: aplica-se o maior, limitado a dois temporários. Capacidade máxima de seis corações contando as melhorias permanentes. Oficina de fases mantém um coração e não participa das sequências.
- Indicadores de bônus no menu, detalhes de torre e telas de resultado. Save v14 e backup preservam as sequências e recompensas disponíveis. A migração aproveita somente as tentativas históricas registradas; derrotas antigas não registradas não são inferidas.
- Validação simulada: 31 verificações de lógica de sequências, seis da abertura, 20 da integração e três do backup; sintaxe dos scripts alterados verificada. Inspeção visual e temporização em navegador real, desempenho e testes em aparelhos físicos permanecem pendentes.

## V0.8.3 — Formas secretas, trajes temáticos e recompensas

- Tatu de Pedra: desbloqueado com três selos; recebe 16% menos força de impacto e tem recuperação de atordoamento 25% menor. Coruja Lunar: desbloqueada ao coletar 27 fragmentos acumulados na campanha; gravidade durante a descida reduzida em 30%, com limite de queda reduzido em 9%. Nenhum voo livre. Ambas são formas bônus, equipáveis nas fases revisitadas; as primeiras entradas na campanha mantêm a forma original da história.
- Duas formas novas com desenhos procedurais próprios, 16 poses de animação por forma. Todas as 14 skins alternativas agora têm acessórios temáticos desenhados nas poses: chapéus, capacetes, máscaras, armaduras, cristais, joias, padrões, bolsas e escudos; parte delas muda também a cor da pele/pelagem. Mantêm-se a skin Real, os IDs, preços, requisitos e propriedade das skins anteriores. São cosméticas, sem mudança de habilidades.
- Ateliê real: visualizar o traje em qualquer forma desbloqueada antes de comprar/equipar. Até trajes bloqueados podem ser visualizados, mas não adquiridos sem cumprir o requisito. A compra exige ação explícita na prévia e não cobra novamente por traje possuído.
- Vitrine de heróis com atributos e progresso de desbloqueio; diário de recompensas com revelação animada, opção de equipar ou ver depois. Recompensas já obtidas não precisam ser conquistadas novamente. Save v13 e backup preservam o histórico de revelações; as formas secretas são derivadas das conquistas.
- Validação simulada: sintaxe dos scripts alterados, 16 verificações integradas, 1.200 combinações de personagem/traje/pose em canvas simulado e 2.100 saltos adjacentes entre plataformas, sem falhas. O teste de saltos não inclui combate; a execução das rotinas de desenho não equivale à inspeção visual. Aparência, enquadramento, performance e partidas reais em iOS, Android e PC seguem pendentes.

## V0.8.2 — Galeria de selos e missões acompanhadas

- Salão de conquistas dividido em duas abas: nove selos individuais agrupados pelos três reinos e 14 medalhas. Cada selo exibe o estado da torre, progresso e acesso aos desafios quando desbloqueada.
- Uma missão opcional pode ser fixada por torre pelo losango na ficha da fase ou durante a pausa. O HUD mostra a meta e o progresso sem bloquear os controles. A missão permanece selecionada ao repetir a torre; objetivos de coleta integral mostram o progresso da tentativa atual, enquanto os acumulados preservam os valores históricos.
- O indicador é ocultado durante cenas, menus, derrota e oficina; retorna ao retomar o jogo ou após usar um coração extra. Objetivos concluídos aparecem com indicação de sucesso e podem ser desafixados.
- Save v12 com migração e backup da seleção por torre; 10 verificações de lógica de acompanhamento, 32 verificações de integração simulada e validação do backup passaram. A versão mantém as 78 missões, os nove selos e as quatro capas de conquista da V0.8.1.
- O acesso ao site publicado não pôde ser verificado neste ambiente. Inspeção visual e partidas reais em iOS, Android e PC continuam necessárias; os novos elementos usam a arte existente e ícones vetoriais próprios.

## V0.8.1 — Livro de missões, coleção real e interface de aventura

- 78 objetivos nas nove torres. Metas de conclusão, moedas acumuladas, todas as moedas físicas do cenário em uma única tentativa, três fragmentos em uma tentativa, seis fragmentos acumulados, três tentativas e derrotas por categoria de inimigo (guardas, magos, arqueiros e chefões, conforme a presença real na torre). A quantidade de moedas físicas exclui bônus de combate. Cada torre tem um selo colecionável por cumprir todas as metas.
- 14 medalhas de campanha, entre tesouros, combate, persistência e maestria; quatro capas cosméticas exclusivas liberadas automaticamente: Tesouro ancestral (100 moedas coletadas), Sentinela de aço (20 guardas comuns), Conquistador real (3 selos) e Lenda dos reinos (9 selos). Não podem ser adquiridas com moeda/gema antes da conquista.
- Contadores de campanha são atualizados ao iniciar partida, coletar itens, derrotar inimigos ou vencer a torre. O progresso acumulado permanece mesmo em derrota ou saída; o saldo das moedas da tentativa continua sujeito à conclusão. Usar coração extra não inicia outra tentativa. Oficina e minigames não alimentam estes contadores de torre. Conquistas aparecem em avisos de jogo e resumos pós-partida.
- Menu inicial com arte de reino, avatar equipado, título de fantasia, carteira de moedas/gemas/corações, botão principal de aventura e seis atalhos ilustrados; preferências e instalação em área própria. Mapa com trilha sinuosa e nós de torres, status, selos e contagem de missões; ao selecionar uma torre abre sua ficha de desafios antes da escolha de personagem e filme. A seleção anterior de personagem foi preservada.
- Salão de conquistas com medalhas, metas, progresso e recompensas. Guarda-roupa com abas Heróis, Loja e Conquistas. Identidade visual aplicada a recompensas diárias, minigames, cinema, resultados e páginas de opções; reutiliza arte da campanha e ícones vetoriais próprios.
- Save local v11, incluindo progresso por torre no backup. A migração aproveita as conclusões e os melhores resultados de fragmentos conhecidos; totais históricos de moedas, inimigos e tentativas que não estavam registrados passam a ser contabilizados agora. Não inventa progresso passado. Não inclui personagens jogáveis novos nesta versão.
- Validação: 12 testes unitários de missões, 21 verificações de integração simulada e conferência dos totais reais de moedas/inimigos das nove torres; testes de restauração e limites dos contadores, sintaxe dos scripts e bloqueio das skins especiais. Ainda requer inspeção visual real em iOS, Android e PC e partidas completas para ajustar dificuldade, layout e recompensa.

## V0.8.0 — Habilidades, check-in, minigames e loja de gemas

- Sapo: impulso de salto 735 (antes 830), velocidade 245 e redução de 10% na força de impacto. Coelho: mantém impulso 910 e velocidade 262. Raposa: impulso 775 (antes 875), velocidade 335 e aceleração/frenagem 25% maior. Descrições das habilidades ficam visíveis no guarda-roupa.
- Check-in diário com ciclo de sete dias: 15, 20, 25, 30, 35, 40 e 60 moedas; gemas extras nos dias 3, 6 e 7 (1, 1 e 2). Uma coleta por dia, horário local, sequência reinicia se faltar um dia.
- Dois minigames independentes da campanha: Memória das Runas (seis pares, recorde de menor número de jogadas, bônus de 30 moedas na primeira vitória do dia) e Caça ao Tesouro (20 segundos, meta de 12 moedas, maldições subtraem um ponto, bônus de 25 moedas na primeira vitória do dia). Repetições livres, sem multiplicar a recompensa diária.
- Cinco skins cosméticas com novas cores de capa: Rubi Imperial (4 gemas), Esmeralda (6), Luar de Prata (8), Chama Solar (10), Nebulosa Real (12). O saldo de gemas é calculado separadamente dos fragmentos conquistados na campanha: gastar gemas não reduz recordes nem estrelas. Fragmentos de fases já obtidos contam para o saldo inicial.
- Progresso local migrado para save v10. Saldo, gastos, check-ins, recordes e compras são preservados no backup. Economia baseada no relógio e armazenamento do aparelho; sem servidor ou sincronização automática entre aparelhos.
- Validação simulada: 23 verificações de lógica de extras, 7 de interação DOM simulada, 12 de backup, 27 combinações de personagem/torre e 1.260 saltos adjacentes com extremos das plataformas móveis, sem falhas. Esses testes de rota não incluem inimigos ou partida completa. Sintaxe dos sete scripts internos e módulos alterados verificada. Aparência, dificuldade e testes em dispositivos reais pendentes.

## V0.7.5 — Magia, derrota e corações extras

- Magos chefões no Palácio da Lua e Templo Esmeralda carregam por 0,85 s uma esfera grande e a disparam horizontalmente na direção que estavam mirando. O projétil não persegue o jogador. Saltar por cima do chefe interrompe a carga. Magos comuns não disparam; arqueiros mantêm seus ataques.
- Animação curta de derrota do jogador: compressão e partículas na queda fatal; impulso, rotação e desaparecimento quando atingido por inimigos ou projéteis. Inimigos derrotados encolhem e desaparecem em cerca de 0,6 s.
- Cada tentativa começa com um coração. Ao concluir o Reino das Areias e desbloquear a princesa, ganha-se mais um coração permanente (inclusive nos saves antigos que já chegaram a esse ponto). Não há bônus duplicado ao repetir o mundo.
- Guarda-roupa: até duas melhorias permanentes de +1 coração, por 120 moedas do jogo cada. Capacidade máxima de quatro corações depois do bônus da princesa. Melhorias salvas localmente e incluídas no backup.
- Após uma derrota, se ainda houver coração, o personagem volta à última plataforma segura com 1,8 s de proteção contra inimigos/projéteis. Moedas, fragmentos e inimigos derrotados na tentativa são preservados; plataformas quebráveis ou ocupadas por inimigos não viram pontos de retorno. Sem coração, abre-se a tela de derrota após a animação.
- Oficina de fases mantém um coração, sem efeito no progresso da campanha.
- 26 verificações simuladas de lógica de magia, derrota, retorno e compras, 3 de backup e verificação de sintaxe dos 7 scripts internos passaram. Ajustes de balanceamento, aparência em tela e execução em dispositivos físicos permanecem pendentes.

## V0.7.4 — Escolha do personagem ao revisitar fases

- Antes do filme de uma torre anterior, ou de uma torre já concluída, o jogador pode escolher entre a forma original da fase e a forma atualmente equipada, quando são diferentes.
- Se as formas forem iguais, a entrada é direta. A primeira tentativa na fronteira da campanha preserva a transformação narrativa.
- A escolha vale para a partida e suas novas tentativas; não altera o personagem equipado, as skins, os desbloqueios ou os recordes. O filme permanece o da torre selecionada.
- Cancelar retorna ao menu ou mapa sem alterar a seleção anterior. Esc também cancela.
- Sete scripts internos passaram na verificação de sintaxe e 14 verificações simuladas da seleção, continuidade e bloqueios passaram. Inspeção visual em aparelho físico ainda pendente.

## V0.7.3 — Recuperação após impacto

- Impactos fortes não fatais bloqueiam movimento e salto por 1,10 a 1,45 segundo, proporcionalmente à intensidade do impacto.
- Zera a velocidade horizontal, descarta saltos pendentes e limpa comandos de teclado, gestos e botões no momento do impacto. Comandos de salto durante o atordoamento não ficam armazenados.
- Três estrelas orbitam a cabeça durante toda a recuperação. Quedas leves, amortecimento por musgo/areia e impacto fatal mantêm a lógica anterior.
- Sete scripts internos passaram na verificação de sintaxe e 12 verificações simuladas de física, recuperação e efeito visual passaram. Teste em aparelho físico pendente.

## V0.7.2 — Continuidade, narração e cenografia

- Cada torre abre seu filme correspondente, inclusive ao escolher uma fase anterior no mapa. O menu identifica a torre selecionada.
- O progresso e os desbloqueios anteriores são mantidos. A escolha da torre fica salva; reiniciar após derrota não repete o filme.
- Narração ativada por padrão na migração do save para v8. O controle ON/OFF é persistente e incluído no backup. A reprodução é solicitada no clique que inicia o filme; se falhar, permanecem as legendas.
- Nove cenários cinematográficos próprios, desenhados em camadas, com luz, profundidade e partículas: capela, salão da maldição, torre do relógio, torre real, castelo externo, dunas/oásis, palácio lunar, floresta e templo esmeralda. Cache de até seis cenários em memória.
- Mantidos os personagens e animações da V0.7. Cenários 2D renderizados em tempo real, não vídeos pré-renderizados.
- Testes simulados de sintaxe, rotas das nove torres, seleção anterior, bloqueio de fase, narração e desenho dos ambientes. Validação visual, áudio real, performance e dispositivos físicos ainda pendentes.

## V0.7.1 — Atalho e tela cheia

- PWA instalável em navegadores compatíveis, manifesto, ícones 180/192/512 e service worker sem cache persistente. Internet necessária.
- iPhone: guia de instalação pelo Safari. Android e PC: confirmação nativa quando disponibilizada pelo navegador, instruções manuais quando não.
- PC mantém tela cheia pelo botão ou tecla F, além do atalho. Layout usa viewport real e áreas seguras.
- Cópia/restauração local do progresso, com confirmação antes de substituir o save. Sem sincronização automática.
- Validação simulada de instalação, tela cheia, backup e detecção de plataforma. Instalação física ainda pendente.

## V0.7 — Direção de arte e cinema

- Fundos revisados nas nove fases, com paisagem contínua, arquitetura integrada nas margens, menor contraste decorativo e menos partículas. As três etapas do deserto têm paletas próprias e corredor central mais legível.
- Camadas de fundo em cache para reduzir o trabalho de desenho a cada quadro.
- Filmes com malha 2D deformável sobre as ilustrações originais, ciclos de passos, reações, movimento de braços, pernas, cabeça e tecido, novas marcações de cena e câmera.
- Biblioteca de história inclui os filmes intermediários já desbloqueados.
- Narração gerada em português brasileiro, sincronizada em 25 trechos. Desligada por padrão, sem retorno automático à voz do navegador. A faixa atual é carregada sob demanda por URL externa; a tentativa de importá-la para o GitHub como MP3 falhou, portanto a reprodução real ainda precisa ser validada. Se o áudio falhar, a cena continua com legendas.
- Trilha reduzida durante a locução, controles e campanha preservados.

### Novos módulos

`background-v07.js` (cenários), `cinema-rig-v07.js` (deformação de personagens), `cinema-v07.js` (roteiro visual e sincronização da faixa), `narration-source-v07.json` (metadados de locução).

### Validação V0.7

54 verificações automatizadas passaram em ambiente simulado, incluindo a abertura das nove fases, progressão, salvamento, flechas, animação de malha, narração desligada por padrão, pausa, troca de cena e falha de mídia. Não houve validação visual nem reprodução do áudio em dispositivo físico nesta etapa.

## V0.6 — A coragem da princesa

- Nove torres em três reinos: Castelo Encantado, Reino das Areias e Floresta Encantada. As rotas do deserto foram refeitas.
- O príncipe é o sapo ou coelho; a princesa é a raposa. As primeiras conclusões acompanham a forma narrativa, e as fases concluídas aceitam formas desbloqueadas.
- Atlas originais de personagens, inimigos, plataformas, cenário e ícones, com animações de repouso, corrida, salto, queda e aterrissagem; skins recolorem a capa.
- Arqueiros disparam flechas horizontais no deserto e miram a posição do jogador nas etapas avançadas da floresta. As flechas não perseguem o personagem.
- Filmes animados em tempo real com novas ilustrações, poses, efeitos e trilha; narração começa desligada. Prólogo antes da opção Jogar.
- Seletor por mundo com capas ilustradas, cartas de fases e personagens. Progresso anterior migrado para nove fases.

## Controles

Gestos: toque curto para pular, arraste para andar e deslize para cima para saltar. O modo Botões desativa os gestos do cenário. Mouse replica gestos. Teclado: setas ou A/D, Espaço ou seta para cima, Esc para pausa. M e N alternam efeitos e música.

## Estrutura para expansão

- `campaign-v06.js`: catálogo de mundos, rotas, inimigos, chefões e validação de dados. `registerWorld()` permite acrescentar mundos com três torres.
- `art-v06.js`, `visual-v06.js`: atlas originais e renderização, capas e skins.
- `cinema-art-v06.js`, `cinema-v06.js`: ilustrações e roteiro animado. Novos mundos precisam de seus próprios assets e filmes.
- `index.html`: motor, UI, configuração de protagonistas e formas, migração local.
- Oficina interna: `?dev=1`. As fases de teste não alteram a campanha.

## Publicação e validação

GitHub Pages, branch `main`, pasta raiz. Módulos locais, sem CDN ou instalação. Foram aprovadas 45 verificações automatizadas em ambiente simulado, incluindo progressão, migração, sprites, filmes e flechas. A validação visual, áudio, desempenho e travessia integral das torres em dispositivos reais permanece pendente.
