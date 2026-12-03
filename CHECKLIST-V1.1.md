# O Príncipe Encantado — A Jornada das Torres
## Checklist master V1.1 · atualizado em 03/12/2026 — escopo de lançamento

Versão publicada: V1.1 no [GitHub Pages](https://oarisoares.github.io/principe-encantado/). Publicação inicial: runtime 1bd4925, commit fbef8c2. Main conferida em f7235ea001ae7ede9dcfe0ddf65e03a71d0b3d61 (Salão R5); [deploy 47100073583](https://github.com/oarisoares/principe-encantado/actions/runs/47100073583) concluído com sucesso às 11:52:55 UTC (08:52 Bahia), 03/12/2026. Desenvolvimento: `codex/v1.1-raposa-gelado`. Este checklist é a fonte única da ordem de execução. **13/34 macroentregas encerradas no escopo de arte-base/preparação, 21 parcialmente concluídas, 0 não iniciadas.** Este indicador (38,2% de fechamento formal) não representa percentual de código, arte ou prontidão: os 21 itens parciais incluem funcionalidades integradas e já publicadas. Não encerrar macroentregas sem cumprir seu escopo completo. As subtarefas da fase 05 não ampliam o denominador.

Legenda: [x] concluído no escopo indicado; [~] parcial; [ ] pendente. Conteúdo de expansão não bloqueia a publicação inicial. As anotações históricas abaixo são preservadas; este resumo e as marcações principais prevalecem sobre elas.

## Estado atual verificado — 03/12/2026

| Bloco | Estado atual e pendência |
| --- | --- |
| Salão, interiores e NPCs (03.1–03.3, 04.1, 05.1–05.3) | Salão R5 publicado, nove interiores integrados, Galeria dos Reinos preservada, dois NPCs, 14 entradas, hall amplo no desktop e vertical no mobile. QA humano de R5 e nitidez/planos internos pendentes. |
| Personagens (02.5, 04.2) | 20/20 atlas de lançamento, 320 slots lapidados, 100 estados controlados no Canvas; cinco formas, guarda-roupa individual, História e Modo Livre. Todas as poses e habilidades em hardware ainda precisam de revisão. |
| Torres, pisos, inimigos e chefões (03.6–03.8, 04.4, 05.4–05.7) | 15 torres, 45 fundos, cinco pisos; 75 combinações de rotas. Ascensão contínua 15/15 em Edge pós-magos: 41 tentativas, 23 pisões e 384 pousos nas vitórias. Main agora inclui refresh de Celestial/Sombras, atlas de ambos os biomas e respectivos chefes. Revalidar essa revisão e jogar em aparelhos físicos. |
| Combate, itens, recompensas e UI (03.4/03.5/03.9, 04.3/04.5, 05.8/05.9) | Magos comuns, guardas em plataformas frágeis, Coração da Sorte, coleta/impacto/retorno e dois ícones promovidos. Economia testada, taxas experimentais. UI e efeitos adicionais ainda parciais; 20 protótipos não substituem as telas reais. |
| Humanos, filmes e locução (03.10/03.11, 04.7, 05.10/05.11) | Humanos animados, voz canônica Afonso local até forestEnd, pausa e retomada sincronizadas. Main inclui oito placas canônicas Celestial/Sombras; não equivalem a oito filmes novos ou vozes novas. 20 crônicas alternativas e piloto O mapa perdido ainda dependem de validação editorial, animação e locução natural. |
| Torre Infinita (04.6, 05.12) | Controle, retorno, ranking e recorde persistido conferidos; 10.000 plataformas analisadas em cinco formas/biomas. Arte exclusiva de percurso e partida longa manual pendentes. |
| Saves, dispositivos e fechamento (04.8–04.10, 05.13) | Migrações e transferências testadas em perfis descartáveis. Edge desktop, Chromium móvel e WebKit perfil iPhone emulado. V1.1 publicada; oito commits posteriores à publicação inicial até f7235ea. QA humano físico, campanha por toque e regressão completa pós-hotfixes ainda pendentes. |

## Retomada prioritária

1. Homologar o Salão R5 e a versão publicada em iPhone, Android e PC, com saves protegidos e relatório de defeitos reproduzíveis.
2. Revisar as 15 torres, inimigos, chefões e novas placas de Celestial/Sombras no enquadramento real; confirmar os hotfixes de carregamento, magos, guardas e Coração da Sorte.
3. Finalizar UI e efeitos restantes, além da validação das 20 skins em movimento e da Torre Infinita em partidas prolongadas.
4. Produzir as crônicas/locuções alternativas a partir de roteiro aprovado, começando pelo piloto O mapa perdido; manter narrativa canônica separada.
5. Fechar regressão integrada, registrar aprovação e somente promover novos builds mediante autorização.

## 01 — Assets gráficos existentes (7/7 arte-base)
- [x] Conceito do Salão Real.
- [x] Tileset de arquitetura.
- [x] Portais dos cinco reinos.
- [x] Efeitos de teletransporte.
- [x] Conceitos dos seis personagens (cinco jogáveis no lançamento; Tatu arquivado).
- [x] Fichas dos 90 visuais de skins (somente seleção de lançamento será ativa).
- [x] UI Kit conceitual.

## 02 — Refinamento técnico (6/6)
- [x] Separar sprites individuais do lote R2: 90 visuais estáticos, 96 poses-base, 10 portais, 38 peças de castelo, 10 efeitos.
- [x] Corrigir transparências do lote exportado.
- [x] Padronizar escala e ancoragem: skins 256×256 (128,244), poses 128×128 (64,116), portais 384×384 (192,368), efeitos 192×192.
- [x] Organizar atlas-base R2: seis atlas 4×4, 96 slots, 90 poses de origem distintas, prévias; este é o lote histórico, não a integração final.
- [x] **02.5 — Fechar somente os 20 atlas de lançamento (320 slots)**: fontes preservadas; recortes e orientação revisados; 20/20 novos candidatos técnicos exportados e enviados ao GitHub (índice assets/v1.1/release-sprites.json). QA visual local e QA automatizado concluídos; teste de animações, bater asas/levitação e integração no motor ficam na etapa 04. Não gerar outras skins agora.
- [x] Otimizar PNG/WebP do lote R2: 257 WebP lossless, 22.507.954 bytes; carregamento final na etapa 04.

## 03 — Produção de artes e conteúdo narrativo (0/11)
- [~] **03.1 — Salão Real R5 em produção:** arte contínua, 14 entradas e portais dinâmicos; corrimão removido, largura lógica 3929. Aprovação visual em aparelho e nitidez final pendentes.
- [~] **03.2 — Dez ambientes internos:** nove interiores integrados, Galeria dos Reinos preservada. Planos R3 alinhados, sem parallax independente; validação artística e física pendentes.
- [~] **03.3 — NPCs:** Comerciante Real e Guarda Real integrados, dois atlas 4×2, 16 poses. Exibição em movimento confirmada em teste; revisão estética em dispositivo físico pendente.
- [~] **03.4 — UI Kit definitivo:** kit R1 e fontes produzidos; dois ícones, alvos de 44 px e ajustes de foco promovidos. Revisão e integração ampla ainda parciais.
- [~] **03.5 — Telas individuais:** 20 protótipos produzidos; fluxo real de menus integrado, mas os 20 protótipos com dados fictícios não foram promovidos integralmente. Revisar telas reais.
- [~] **03.6 — Tilesets e cenários:** 15 torres, 45 planos e cinco atlas integrados; nova arte Celestial/Sombras no main. Revisão visual e campanha por toque em aparelho pendentes.
- [~] **03.7 — Inimigos dos cinco reinos:** 15 atlas preparados e rollout gráfico dos cinco biomas no main, com correções de poses e Floresta. Revisão visual/combate em aparelhos pendente.
- [~] **03.8 — Cinco chefões:** atlas em produção, HP 3/4/5/5/6 preservados nos testes anteriores. Revisão visual e jogada humana pendentes; Urso pertence à expansão.
- [~] **03.9 — Itens e recompensas:** coleção, impactos, retorno de checkpoint e Coração da Sorte por tentativa promovidos; restante do pacote de itens/efeitos ainda em revisão.
- [~] **03.10 — Roteiros, cinematográficas e áudio:** história canônica com faixa Afonso local até forestEnd, oito fundos novos para Celestial/Sombras no main; 20 crônicas candidatas e piloto O mapa perdido ainda sem filmes/vozes naturais finais.
- [~] **03.11 — Príncipe e princesa humanos:** rigs oficiais animados na cinematográfica canônica, testados em Edge; atuação/expressões adicionais e validação visual humana pendentes.

## 04 — Implementação, progressão e validação (10/10 iniciadas; homologação parcial; publicação realizada)
- [~] **04.1 — Integrar Salão Real:** R5 publicado; 14 entradas, retorno, controles, NPCs, abertura/fechamento e hall amplo desktop/vertical mobile. Testes anteriores aprovados em browser emulado; homologar R5 em aparelho.
- [~] **04.2 — Personagens, skins e progressão:** cinco formas, 20 trajes individuais, campanha canônica, Modo Livre e replay História implementados. 20 atlas/100 estados controlados testados; ampliar QA real de todas as poses e formas.
- [~] **04.3 — Interfaces:** menus, guarda-roupa, conquistas, Cinema Real, perfil, seletores e navegação acessível implementados; acabamento integral, cerimônias e revisão visual pendentes.
- [~] **04.4 — Atualizar as 15 torres:** cenários/pisos integrados, 75 rotas analisadas; 15/15 concluídas continuamente em Edge por controlador de teclado (41 tentativas pós-magos). Sem homologação humana ou campanha integral por toque em hardware; regressão dos hotfixes pendente.
- [~] **04.5 — Habilidades, combate e economia:** magos comuns ativos, arqueiros/chefes preservados, guardas caem com plataformas frágeis e Coração da Sorte raro por tentativa. Dourado grátis, Lunar 1.000 gemas, desafios e duplicação testados; taxas/requisitos experimentais e balanceamento humano pendentes.
- [~] **04.6 — Torre Infinita:** seleção de formas desbloqueadas, ranking local, recordes, marcos e recompensa única verificados, 10.000 plataformas analisadas. Arte exclusiva de percurso, partidas longas e hardware pendentes.
- [~] **04.7 — Cinematográficas:** roteamento por modo/forma/traje/torre/evento, replay e finais canônicos, pausa/voz/legendas sincronizadas. Oito novas placas Celestial/Sombras em main; crônicas, atuações e locuções naturais alternativas pendentes.
- [~] **04.8 — Saves e progressão:** migrações v12/v15 para v16 e exportação/importação validadas em perfis descartáveis, backup byte a byte, replay, loja, ranking e recompensas sem duplicação nos testes. Regressão da versão mais recente e saves em hardware pendentes.
- [~] **04.9 — Compatibilidade iOS/Android/PC:** Edge desktop, Chromium móvel e WebKit perfil iPhone emulado; rotação, controles, fullscreen desktop, áudio, SW e transferência verificados. Safari/iPhone e Chrome/Android físicos e instalação real pendentes.
- [~] **04.10 — Publicar e validar V1.1:** publicação autorizada e deploy Pages confirmado; main em f7235ea (R5), execução 47100073583. Publicação concluída, homologação e regressão pós-hotfixes pendentes; backup/rollback preservado, nenhuma promoção automática adicional autorizada.

### Entrega 02.5 — 20 conjuntos de lançamento corrigidos e auditados (30/11/2026)

- [x] Auditoria inicial dos 20 manifestos, fontes, atlas PNG/WebP e 320 frames, com SHA-256, dimensões, alfa, ancoragem e comparação pixel a pixel. [Execução 46466025008](https://github.com/oarisoares/principe-encantado/actions/runs/46466025008) — 20/20 conjuntos aprovados tecnicamente, 320/320 frames.
- [x] Revisão visual das 20 folhas revelou fragmentos de células adjacentes e recortes de asas da Coruja; quatro poses da Bruxa por traje estavam orientadas para a esquerda (índices 1, 5, 6 e 7).
- [x] Reextração das 16 poses de cada fonte original por componentes conexos do alfa, com margem antialias, preservação de expressões e espelhamento das poses da Bruxa citadas. Escala comum por personagem nos quatro trajes. Novos candidatos `*-runtime-launch-v1`, sem sobrescrever fontes ou exportações anteriores. Prévia local dos 20 conjuntos revisada; teste no motor continua na etapa 04.
- [x] [Execução 46467782462](https://github.com/oarisoares/principe-encantado/actions/runs/46467782462) concluída com sucesso; [commit 3db88bf](https://github.com/oarisoares/principe-encantado/commit/3db88bf652187455ae68ee367ee46038953da799) confirmou 20 conjuntos corrigidos e 320 frames. Índice canônico: [assets/v1.1/release-sprites.json](https://github.com/oarisoares/principe-encantado/blob/codex/v1.1-raposa-gelado/assets/v1.1/release-sprites.json). Manifestos individuais incluem origem, SHA-256, posição, âncora, escala e QA. Nenhum asset novo integrado ao motor. As animações de voo/levitação devem ser validadas durante a integração, sem exigir novas skins.
- [x] Scripts de auditoria e reextração versionados na branch: `tools/audit-release-sprites-v11.py` e `tools/refine-release-sprites-v11.py`. Não repetir o processamento nem gerar novas folhas sem identificar uma falha concreta.

### Entrega parcial 03.1 — Salão Real modular R2 (30/11/2026)

Composição artística local concluída para as 14 entradas reais do corredor: 9 ambientes e 5 portais. Lote ampliado de 63 para 72 WebP (38 peças R2, 10 portais, 10 efeitos, 5 camadas, 9 módulos individuais de entrada). Layout v2 mantém altura lógica 360, chão y=300, espaçamento 300 e mundo 4.400. Portais abertos/bloqueados e efeitos ativos separados, sem nomes gravados nas texturas. Junções da arquitetura, piso e primeiro plano corrigidas; diferença média RGBA pré-multiplicada entre as bordas externas das cinco camadas: far-wall 0,1329, vitrais 0, arquitetura 0, piso 0, primeiro plano 0 (escala 0–255). Todos os 72 WebP decodificados e conferidos por SHA-256, prévias do corredor completo e estados dos portais revisadas. **Arte e empacotamento local prontos; transferência dos binários ao GitHub ainda pendente.** Não confundir com integração no motor.

Pacote canônico de entrega: `principe-v11-salao-real-r2.zip` (8.278.367 bytes, 80 entradas, SHA-256 `7611a57380aacbe80ade3866a68329c63ff046136d545bade7d2a1948e5d290d`). Substitui o pacote modular R1 de 63 texturas, preservado como histórico. Importar somente assets/v1.1/hall/.

### Entrega parcial 03.2 — Dez ambientes internos R1 (30/11/2026)

Compostos localmente dez ambientes a partir das peças oficiais R2: Quarto Real, Galeria dos Reinos, Loja/Guarda-roupa, Galeria de Troféus, Tesouro Diário, Salão de Jogos, Cinema Real, Pátio de Treinamento, Torre Infinita, Configurações/Ajuda. Cada ambiente possui três planos separados (background/middle/foreground), WebP lossless 1280×720; 30 arquivos gráficos e manifesto. Os 10 IDs de ação existentes foram conferidos em index.html; Loja/Guarda-roupa reutiliza ward:shop e o acesso aos heróis existente. A Galeria dos Reinos conserva portais como objetos dinâmicos, e não como imagens abertas gravadas no fundo; o manifesto especifica posição e estados. Os filmes e controles da interface permanecem dinâmicos. **São composições candidatas, não integração nem aprovação artística definitiva.** Revisar variedade, composição e usos da interface antes do fechamento de 03.2.

Pacote canônico: `principe-v11-ambientes-internos-r1.zip` (10.629.298 bytes, 43 entradas, SHA-256 `1cfa07090db99631ab35a47c30db66f6c229b87f3d31ff3fc285f50de9075441`). Importar somente assets/v1.1/rooms/.

**Importação preparada e testada:** [tools/import-castle-assets-v11.py](https://github.com/oarisoares/principe-encantado/blob/codex/v1.1-raposa-gelado/tools/import-castle-assets-v11.py), commit [1a9d86c](https://github.com/oarisoares/principe-encantado/commit/1a9d86c50b99120c31c376ae7d52fbaa6badf7bc). Dry run e aplicação repetida em repositório local de teste passaram: 102 WebP + 3 JSON, 105 arquivos, verificação dos hashes dos dois ZIPs, CRC e manifestos; recusa sobrescrever arquivos divergentes e exige branch correta. No workspace GitHub, com os dois ZIPs recuperados:

```bash
python tools/import-castle-assets-v11.py --hall /caminho/principe-v11-salao-real-r2.zip --rooms /caminho/principe-v11-ambientes-internos-r1.zip
# Após PASS, repetir com --apply e conferir git status.
# Commit somente assets/v1.1/hall e assets/v1.1/rooms; não alterar main nem motor.
```

**Bloqueio:** conexão GitHub desta sessão permite editar texto, mas não transfere diretamente os binários locais; acesso git de rede no container indisponível. Importador está na branch, mas as 102 texturas ainda não estão lá. Recuperar os dois ZIPs gerados, importar, conferir diretórios e commit, finalizar revisão visual 03.2; então iniciar NPCs (03.3). Não gerar novamente o material já produzido.

### Entrega parcial 03.3 — NPCs do castelo R1 (30/11/2026)

Os dois NPCs foram criados a partir da referência oficial `referencias/ambientes-ui/salao-real-conceito.png`: sapo comerciante sem coroa, colete vermelho e dourado; guarda real de armadura prateada e pluma azul. Não são formas jogáveis. O comerciante usa a função existente `ward:shop`; o guarda é decorativo no Salão e pode ser reaproveitado em `training`. Nenhum novo sistema de comércio, missão ou combate foi criado.

- [x] Folha-fonte de 16 poses produzida; fundo residual e áreas negativas internas limpos; duas folhas separadas de oito poses.
- [x] Comerciante: idle0, idle1, talk, wave, offer, walk0, walk1, bow.
- [x] Guarda: idle0, alert, salute, point, walk0, walk1, rest, idle1.
- [x] Dois atlas 512×256 (4×2), 16 quadros WebP lossless 128×128, âncora de apoio (64,116), dois retratos WebP 256×256, duas fontes PNG e dois atlas PNG. Transparência, 16 quadros não vazios e distintos, dimensões, apoio, equivalência de pixels visíveis e integridade do ZIP conferidos. Manifesto inclui escala, estados, limites, hashes e referências. Prévia revisada visualmente. Teste de animação e integração no motor pendentes.
- [ ] Importar arquivos binários para a branch e conferir no repositório. A arte de NPCs está preparada localmente; não contabilizar como enviada ou integrada.

Pacote canônico: `principe-v11-npcs-r1.zip` (5.217.333 bytes, 28 entradas, SHA-256 `be6410bd92e33082925b03842635761de28ca345c6b0d789bdab1db76b471d93`). Importar somente `assets/v1.1/npcs/`. Originais e prévia acompanham o ZIP. Não gerar outros NPCs sem função existente ou aprovação.

**Importador unificado R2:** [commit 230de4a](https://github.com/oarisoares/principe-encantado/commit/230de4ac392b83a49b1912d8799dd0fc4d5151f2), `tools/import-castle-assets-v11.py` agora aceita `--npcs` além dos dois pacotes anteriores. Dry run e duas aplicações consecutivas testadas no worktree local: 122 WebP + 4 PNG + 4 JSON, total 130 arquivos, com integridade de ZIP, hashes, cobertura de manifestos, restrição de branch e proteção contra sobrescrita. Com os três ZIPs na máquina do Codex:

```bash
python tools/import-castle-assets-v11.py --hall /caminho/principe-v11-salao-real-r2.zip --rooms /caminho/principe-v11-ambientes-internos-r1.zip --npcs /caminho/principe-v11-npcs-r1.zip
# Após PASS, repetir com --apply.
# Conferir git status e commit somente assets/v1.1/hall, assets/v1.1/rooms e assets/v1.1/npcs.
```

Os dois ZIPs anteriores foram recuperados e seus SHA-256 e CRC reconferidos. A transferência dos três lotes binários permanece pendente: somente o importador e a documentação foram atualizados no GitHub. Não repetir as gerações. Próxima produção artística: 03.4 — UI Kit definitivo, mantendo a importação e revisão final dos três lotes como pendências de fechamento da etapa 03.

### Entrega parcial 03.4 — UI Kit R1 (30/11/2026)

Kit modular editável produzido a partir de `referencias/ambientes-ui/ui-kit-conceito.png`, com acabamento dourado, violeta e cores funcionais. 32 ícones SVG individuais; 12 molduras escaláveis (pergaminho, modal, painel, HUD, slot, retrato, faixa, dica, insígnia, diálogo, recompensa, bloqueado); 8 famílias de botões com estados normal, foco, pressionado e desabilitado; barras de vida/progresso/missão/domínio, carteira, corações, raridades e conquistas. O catálogo exemplifica Lunar a 1.000 gemas por personagem, sem implementar a economia no jogo.

- [x] 36 arquivos-fonte em `assets/v1.1/ui/` preparados localmente (32 SVG, CSS, HTML, manifesto e README); texto dinâmico e CSS isolado sob `.ru-ui`; sem dependências externas.
- [x] Catálogo HTML autônomo e prévias de desktop/mobile. Teste de renderização Chromium com HTML e SVG inline em 320, 390, 768 e 1440 px: 32 amostras de botão, 12 painéis, 32 ícones, sem recursos ausentes, overflow horizontal ou erros JavaScript; clique e navegação por teclado conferidos. Ajuste final no rótulo compacto de configurações.
- [x] ZIP com 39 entradas, CRC, cobertura do manifesto, SHA-256 de todas as fontes e XML dos 32 SVG validados localmente.
- [ ] Importar fontes no GitHub e revisar integração nas telas reais (03.5/04.3). O catálogo é uma demonstração isolada: nenhum botão modifica saves ou o motor.

Pacote canônico: `principe-v11-ui-kit-r1.zip` (1.862.011 bytes, SHA-256 `1d5f305573223779c667131208e8f1cc85b0a3f87c38bef0c0669f403c935de6`). O importador unificado foi ampliado com `--ui` no [commit 21e8131](https://github.com/oarisoares/principe-encantado/commit/21e8131e60bfe15cc06e9ed04bd08a5e17ce918b). Com os quatro ZIPs, a cobertura prevista é de 166 arquivos-fonte (130 anteriores + 36 UI); validar dry run antes de `--apply`. A validação independente do manifesto UI passou; o dry run conjunto desta revisão ainda precisa ser executado. A transferência das fontes locais e dos binários anteriores continua pendente.

```bash
python tools/import-castle-assets-v11.py --hall /caminho/principe-v11-salao-real-r2.zip --rooms /caminho/principe-v11-ambientes-internos-r1.zip --npcs /caminho/principe-v11-npcs-r1.zip --ui /caminho/principe-v11-ui-kit-r1.zip
# Após PASS, repetir com --apply; conferir e commitar apenas os assets novos na branch de desenvolvimento.
```

### Entrega parcial 03.5 — Vinte telas navegáveis R1 (30/11/2026)

Protótipo autônomo e fontes modulares construídos com o UI Kit R1, os ambientes internos, as camadas/portais do Salão R2 e os 20 retratos derivados dos atlas corrigidos de lançamento. As 20 telas correspondem à lista mestra: abertura, Salão Real, perfil, mapa, detalhe da torre, escolha de forma, Heróis, Loja, Conquistas, recompensa diária, minigames, Memória das Runas, Caça ao Tesouro, Cinema Real, vitória, derrota, pausa, configurações, instalação/backup e ajuda. Navegação de biblioteca para revisar telas independentemente da progressão.

- [x] Quatro estados de simulação: início, campanha intermediária, pós-jogo e domínio avançado. Primeira campanha restringe a forma ao reino; Modo Livre abre após 15 torres; trajes individuais, Sapo Aventureiro após a campanha, demais Aventureiros mediante conclusão individual das 15 torres. Dourado e Lunar usam os requisitos de domínio propostos de 5/10 torres sem dano. Lunar custa 1.000 gemas por forma; compra desconta o saldo de demonstração. Cinema Real mostra disponibilidade de crônicas por forma e traje, sem filmes finais.
- [x] Salão de demonstração com cinco camadas de parallax, portas e portais dinâmicos, navegação lateral e interação contextual por proximidade. Minigames e recompensa diária têm interações isoladas; perfil, configurações e backup são apenas de teste. Sem leitura/escrita do save real, sem PWA ou motor de combate.
- [x] QA em Chromium: 20 telas × 4 larguras (320, 390, 768 e 1440 px) = 80 verificações de layout. Rodada final com zero transbordamentos horizontais, recursos ausentes ou erros de JavaScript. 12 grupos de verificações funcionais: bloqueios, campanha canônica, seleção pós-jogo, primeira skin do Sapo, preço/propriedade Lunar, crônica, traje durante replay, recompensa diária sem duplicação, toggle de configuração, proximidade no Salão e interações dos dois minigames. Correção de temporizador do tesouro confirmada. Capturas de 20 telas a 390 px, amostras desktop/mobile e relatório QA incluídos.
- [x] 36 arquivos novos em `assets/v1.1/screens/`: fontes HTML/CSS/JS, README, manifesto, 10 composições JPG de prévia e 20 retratos WebP derivados. Os retratos e composições não substituem assets canônicos. Manifesto e CRC do ZIP validados localmente.
- [ ] Importar os arquivos na branch e testar a integração real (04.1–04.9). Os filmes, física, áudio e instalação real ainda precisam ser desenvolvidos/validados. Não tratar metas ilustrativas de missões/recompensas nem títulos de crônicas como definições finais.

Pacote canônico: `principe-v11-telas-r1.zip` (15.315.800 bytes, 63 entradas, SHA-256 `357583aa6cadaed31cb74d685b710970d8e52df32ea8900e518d00179f69bd29`). HTML autônomo: `principe-v11-telas-interativas.html` (7.323.968 bytes). O ZIP contém o HTML autônomo, capturas, relatório e fontes modulares; importar somente `assets/v1.1/screens/`, com Hall R2 e UI Kit R1 já recuperados. As fontes locais ainda não foram transferidas.

Importador ampliado em [0056934](https://github.com/oarisoares/principe-encantado/commit/0056934792e3e4d10c937ae7128fb30584478206) para aceitar `--screens`, validar manifesto, hashes, contagem e contrato de QA. Cobertura prevista dos cinco pacotes: 202 arquivos (166 anteriores + 36 telas). O dry run conjunto ainda deve ser executado antes de aplicar; não substituir index.html, sw.js ou o motor.

```bash
python tools/import-castle-assets-v11.py --hall /caminho/principe-v11-salao-real-r2.zip --rooms /caminho/principe-v11-ambientes-internos-r1.zip --npcs /caminho/principe-v11-npcs-r1.zip --ui /caminho/principe-v11-ui-kit-r1.zip --screens /caminho/principe-v11-telas-r1.zip
# Após PASS, repetir com --apply; conferir e commitar apenas os assets importados na branch.
```

### Entrega local consolidada 03.6–03.11 — Fase 03 R1 (30/11/2026)

A pedido do usuário, a produção avançou em sequência até 03.11 e parou antes da integração. Os cinco lotes anteriores foram recuperados e validados por SHA-256 e CRC; os seis novos lotes foram preparados e reunidos com eles em um único pacote. As 11 frentes estão materializadas localmente, mas permanecem parciais até transferência e revisão; não declarar o motor integrado nem publicar.

| Etapa | Pasta em assets/v1.1 | Arquivos | Entrega local |
| --- | --- | ---: | --- |
| 03.1 | hall | 74 | Salão R2, 72 WebP e manifestos |
| 03.2 | rooms | 31 | 10 ambientes, 30 camadas |
| 03.3 | npcs | 25 | 2 NPCs, 16 frames |
| 03.4 | ui | 36 | 32 ícones SVG, 12 painéis, 8 famílias de botão |
| 03.5 | screens | 36 | 20 telas navegáveis |
| 03.6 | realms | 114 | 5 tilesets de 5 materiais, 15 torres × 3 planos, 15 capas, clareira e referência de rotas reais |
| 03.7 | enemies | 167 | 15 atlas × 8 frames, guarda/arqueiro/mago por reino |
| 03.8 | bosses | 56 | 5 atlas × 8 frames dos guardiões reais do motor |
| 03.9 | rewards | 67 | 12 ícones, 5 fragmentos, 4 capas, 5 efeitos × 8 frames |
| 03.10 | cinema | 102 | 21 histórias, 361 eventos, 21 áudios-guia MP3/VTT, 16 placas, player |
| 03.11 | humans | 45 | 2 designs preservados, 2 atlas × 16 quadros de rig |
| **Total** | **11 pastas** | **753** | **Arquivos importáveis** |

**QA executado:** 607 imagens decodificadas; 22 novos atlas de inimigos/chefes/humanos, 192 frames distintos, ancorados e equivalentes aos recortes; 15 IDs de torre, rotas e plataformas preservados exatamente; 21 histórias e 361 eventos únicos (41 canônicos e 320 das 20 crônicas), 21 faixas e VTT, referências de atores/cenas e restrições de spoiler conferidas. Áudio-guia total 2.083,398 s. Prévia autônoma do Cinema Real testada em Chromium: reprodução MP3, pausa, navegação das 21 histórias, seleção/retorno do conteúdo pós-campanha, 4 larguras (320/390/768/1440), sem erros na rodada final. Acesso direto file:// bloqueado no ambiente de teste; o HTML foi testado por injeção do conteúdo autônomo, e os caminhos modulares por conferência de arquivos. Não houve teste no motor real.

**Limites e decisões de produção:** os 15 cenários são três tratamentos por reino a partir de cinco novas pinturas; revisar emendas e legibilidade no motor. Inimigos e chefões são adaptações dos sprites originais com acessórios, paletas e poses, não desenhos totalmente inéditos. Humanos são 16 variações de rig por personagem a partir das duas poses oficiais; revisar atuação. O Cinema Real é um animatic com atlas em movimento, efeitos, legendas, roteiros candidatos e voz-guia sintética eSpeak pt-BR; não é dublagem final nem 361 filmes finalizados. Regravar voz natural aprovada e refinar encenação antes da publicação. A princesa-urso aparece como estudo do gancho narrativo, não personagem jogável ou chefão implementado. Não canonizar detalhes editoriais não aprovados. A revelação obrigatória pós-campanha preserva a origem do sapo e a bruxinha protetora; formas da princesa nas crônicas são memória/visão interior, sem duplicar a personagem no presente. Não gerar Tatu nem skins extras.

**Pacote canônico local único:** `principe-v11-fase03-completa-r1.zip` — 98.231.488 bytes, 793 entradas, SHA-256 `eabd7cbd1bda7a67a3199cfea7a8d15bf3fa3f6cdc6fc8d23df043f0c1acf647`. Contém as onze pastas de assets, manifesto fechado por SHA-256, QA-FASE-03.json, prévias, scripts de referência e `LEIA-ME-INTEGRACAO.md`. Importador novo dentro do ZIP: `tools/import-phase03-v11.py`. Dry run e duas aplicações consecutivas passaram em worktree local descartável: 753 arquivos, sem sobrescrever conteúdo divergente, sem alterações no motor. Não aplicar os cinco ZIPs anteriores separadamente se utilizar o consolidado.

```bash
python tools/import-phase03-v11.py --pack /caminho/principe-v11-fase03-completa-r1.zip --root /caminho/repositorio
# Após PASS, repetir com --apply, revisar git status e commitar somente as 11 pastas em assets/v1.1.
```

**Próxima rodada única:** recuperar o ZIP consolidado, verificar SHA-256, importar na branch de desenvolvimento e conferir os 753 arquivos. Revisar qualidade de 03.2, cenários, inimigos, chefões, atuações e locução; fechar as frentes da fase 03 no escopo efetivamente aprovado. Em seguida executar 04.1–04.10 de acordo com o master. Os 20 atlas de personagens corrigidos já estão no GitHub; não sobrescrevê-los. O catálogo inicial continua Real + Aventureiro/Dourado/Lunar, Lunar por 1.000 gemas/forma, campanha canônica com forma obrigatória e Modo Livre após as 15 torres. Manter a progressão individual, crônicas por forma+skin e saves. A versão publicada continua intacta.

### Entrega 04.1 — Salão Real integrado, candidato local R1 (30/11/2026)

- [x] Recuperado o pacote consolidado `principe-v11-fase03-completa-r1.zip`, SHA-256 original conferido. Dry run e importação local na branch de teste: 753 arquivos exatos, 11 pastas, CRC e SHA-256 sem divergência. Recuperados também os 20 atlas canônicos de lançamento, todos com SHA-256 de atlas conferido.
- [x] Implementados `hall-v110.js`, `hall-v110.css` e referências em `index.html` na branch de desenvolvimento. [Commit final a9e3d86](https://github.com/oarisoares/principe-encantado/commit/a9e3d86f644a462fca59f8ea2390f467d15ace74), [exportação de runtime 46518955145](https://github.com/oarisoares/principe-encantado/actions/runs/46518955145). Os três blobs locais usados no teste têm exatamente os hashes Git da branch. Fallback legado mantido quando a arte nova não está disponível.
- [x] Renderização real do salão: layout.json R2, cinco camadas de parallax, 14 entradas, 5 portais com estados, movimento lateral, salto, controles de teclado/toque, câmera e ação contextual; efeito de teletransporte; atlas de lançamento no salão quando personagem+skin selecionado existe, fallback legado para visuais antigos; suporte aos atlas de dois NPCs quando estão carregados. Retorno mantém posição, e o salão ocupa a viewport completa sem alterar a dimensão das torres.
- [x] QA funcional executado com o motor real no Chromium: 18/18 verificações passaram, sem erros JS na rodada final. Inclui 1440×900 e 390×844, portal inicial aberto, portal seguinte bloqueado, ausência de ação entre portas, navegação real para minigames e retorno, movimento, salto, controle visual, teletransporte, entrada no filme canônico e início efetivo da torre. Nenhum save real foi alterado. A navegação HTTP/file:// está bloqueada no ambiente de QA; o teste usa os scripts originais e os assets locais injetados em HTML com transporte estático e armazenamento isolados, não um mock do motor.
- [ ] Transferir os 753 assets ao repositório. A branch contém o código, mas **não contém os binários locais da fase 03**; enquanto não forem importados, seu salão usa fallback legado. O build local contém os 753 arquivos, 20 conjuntos canônicos e runtime completo. Validar execução HTTP real, dispositivos físicos, renderização dos NPCs e variações de herói no salão durante a integração final. Ainda não houve publicação nem integração das demais artes da fase 03.

**Build canônico para a próxima rodada:** `principe-v11-04.1-build-teste.zip`, 118.903.500 bytes, 1.198 entradas, SHA-256 `189108684f4bdd4c416f50d998c4e5fc2178f1a75958a8633fe5565675a88ac4`. Inclui runtime de teste, 11 pastas da fase 03, 20 atlas, QA, importador e instruções de execução local (Windows: INICIAR-WINDOWS.bat, Python 3; alternativa servidor HTTP local). Não abrir index.html diretamente por file://. Não substituir main nem copiar saves reais.

**Retomada:** 04.2 — personagens e skins, regras de campanha e Modo Livre, progressão individual e catálogo inicial. Trabalhar a partir da branch com o código 04.1 e do build local; antes de fechar 03.1–03.11 e 04.1, transferir o pacote de assets e verificar o funcionamento real. Manter as pendências de qualidade/voz da fase 03. A versão publicada continua V1.0.1 Beta.

## 05 — Backlog pós-lançamento (não integra os 34 itens)

- [ ] Tatu como novo personagem jogável, 15 trajes e habilidades específicas; nenhuma produção agora.
- [ ] 11 skins adicionais por cada um dos cinco personagens: Ninja, Mago, Gelado, Rubi, Esmeralda, Solar, Nebulosa, Tesoureiro, Sentinela, Conquistador, Lenda. Preservar todos os arquivos e IDs. Ordem de expansões e valores ainda a definir.
- [ ] Bruxa Nebulosa e Tesoureira locais: preservar e transferir/revisar quando entrarem em produção de expansão; últimos três trajes da Bruxa ficam adiados. Coruja Rubi e Esmeralda: recuperar manifestos na expansão, sem duplicar artes.
- [ ] Novas crônicas e cinematográficas das skins adiadas, desafios e recompensas associados.
- [ ] Novos reinos, torres, personagens, eventos e outros conteúdos de expansão a planejar.
- [ ] Decisão em aberto: extensão da jornada da princesa-urso na V1.1. A revelação sobre o sapo e a bruxa deve estar na primeira versão; a maldição da princesa é cânone da continuação. Sugestão (não aprovada): introduzir a transformação/gancho no lançamento e reservar eventual campanha ampliada e combate adicional para expansão, se necessário. Não adiar as histórias das skins iniciais automaticamente.

## Economia de skins — histórico arquivado (não implementar)

A tabela antiga de catálogo compartilhado e preços foi substituída pela progressão individual. Valores históricos (referência apenas): Aventureiro 180 moedas, Ninja 450, Mago 850, Gelado 1.600/18 gemas, Dourado 2.400/28, Rubi 3.500/40, Esmeralda 5.000/55, Lunar 65 gemas, Solar 95, Nebulosa 150. Tesoureiro, Sentinela, Conquistador e Lenda por conquistas. **Lunar agora custa 1.000 gemas por personagem.** Não aplicar os preços históricos automaticamente.

## Ponto de retomada único — revisão de escopo da primeira versão (30/11/2026)

**Progresso master: 13/34 macroentregas concluídas (arte-base/preparação); 03.1–03.11 e 04.1 em andamento; 9 macroentregas restantes pendentes.** Código publicado V1.0.1 Beta. Trabalhar na branch `codex/v1.1-raposa-gelado`; não publicar nem integrar assets na main sem autorização. Esta seção substitui todas as instruções históricas de completar 90 conjuntos antes de lançar.

### Escopo confirmado pelo usuário

- Cinco personagens na primeira versão: Sapo, Coelho, Raposa, Coruja e Bruxa. Tatu e suas 15 skins ficam para expansão, sem bloquear a entrega inicial.
- Encerrar por agora a geração de skins da Bruxa: 10 candidatos técnicos no GitHub, Nebulosa preparada localmente e Tesoureira como arte-base local de 16 poses (último estado de dano ainda a revisar). Sentinela, Conquistadora e Lenda adiadas. Não considerar as duas artes locais como integradas.
- No máximo três skins nesta primeira versão por personagem. Interpretação proposta, a confirmar: visual original Real separado de até três trajes desbloqueáveis. Preservar os demais IDs, artes e referências para expansões; ocultá-los no catálogo do lançamento, não apagar arquivos.
- Primeira campanha: exclusivamente a forma da história em cada reino (1 Sapo, 2 Coelho, 3 Raposa, 4 Coruja, 5 Bruxa). Cada forma é desbloqueada ao chegar ao seu reino, mas não pode substituir a forma narrativa nas torres antes de zerar a campanha.
- Ao concluir as 15 torres da história pela primeira vez, desbloquear Modo Livre para refazer as fases com qualquer um dos cinco personagens e conceder a primeira skin do Sapo. A primeira skin de cada outro personagem exige concluir todas as fases com esse personagem. Contabilizar progressão por forma e torre, preservando os saves existentes.
- A antiga regra de compras compartilhadas entre formas e o catálogo completo deixam de ser a regra do lançamento. Novos critérios e valores serão definidos; preservar propriedade já conquistada e IDs antigos no save, mesmo que os trajes fiquem temporariamente ocultos.

### Catálogo inicial de trabalho — três trajes além do Real (interpretação de planejamento)

Real (visual padrão) + 01 Aventureiro (recompensa por conclusão), 02 Dourado (domínio e desafios), 03 Lunar (domínio avançado e 1.000 gemas por personagem, preço definido pelo usuário em 30/11/2026). Manter IDs técnicos atuais `real`, `aventureiro`, `dourado`, `lunar` (ordens de produção 01, 02, 06, 09; não renumerar os IDs existentes). A conferência de diretórios da branch localizou manifestos e pastas runtime para todas as 20 combinações dessa proposta (5 personagens × 4 visuais). Isso não substitui QA de pixels, inspeção de fidelidade ou teste no motor. O planejamento usa três skins desbloqueáveis além do Real, consistente com a discussão de Aventureiro, Dourado e Lunar. Os critérios adicionais de domínio ainda requerem validação.

**Economia da Lunar:** custo de 1.000 gemas por personagem, além dos requisitos de domínio propostos (possuir Dourado e completar dez torres distintas sem perder corações). Aventureiro e Dourado permanecem recompensas gratuitas por conquistas na proposta. Com três gemas por torre, as 15 torres fornecem apenas 45 gemas na primeira coleta; antes da publicação, definir e testar fontes recorrentes de gemas no pós-jogo (recompensas por desafios, Torre Infinita e/ou eventos), sem pagamento em dinheiro real. Não reativar automaticamente fragmentos únicos já coletados; preservar saves e evitar exploits. As taxas das fontes recorrentes ainda não foram aprovadas. Nenhuma mudança no motor nesta revisão.

### Narrativas alternativas por personagem e skin

**Requisito confirmado pelo usuário (30/11/2026):** cada skin desbloqueia uma história e cinematográficas próprias. No replay pós-campanha, a forma escolhida deve aparecer nos filmes; se houver skin equipada, a narrativa e os filmes devem mudar para uma temática que justifique o traje. Não apenas recolorir o personagem nem repetir a história original com o protagonista errado.

**Proposta de arquitetura narrativa (a validar):** manter a campanha canônica separada; no Modo Livre pós-final, selecionar uma crônica pelo par personagem + skin equipada. Com cinco personagens e Real + três skins, são 20 crônicas pós-jogo possíveis (5 Real e 15 de trajes), além da campanha principal. Cada crônica percorre os cinco reinos/15 torres, com abertura, evolução por reino, transições contextualizadas de torre/chefão e desfecho próprio. Reutilizar cenários, animações, composição e efeitos quando coerentes, mas criar roteiros, ações, diálogos e trechos exclusivos para cada crônica. Não exigir 300 filmes longos totalmente independentes; duração e quantidade de cenas inéditas são propostas ainda a definir. Manter IDs de filmes antigos para saves legados.

| Personagem | Real — Crônicas do Reino | Aventureiro — Além das Torres | Dourado — A Ordem da Coroa | Lunar — O Segredo da Lua |
| --- | --- | --- | --- | --- |
| Sapo | O retorno do príncipe | O mapa perdido | O juramento do rei | A profecia esquecida |
| Coelho | O mensageiro real | As rotas secretas | O guardião das areias | O relógio da lua |
| Raposa | A promessa da princesa | O segredo da floresta | A herdeira da coroa | O espelho lunar |
| Coruja | A vigília dos céus | Além das nuvens | A ordem celestial | A última constelação |
| Bruxa | O caminho da redenção | O grimório perdido | A guardiã da magia | O eclipse eterno |

Títulos/temas acima são propostas editoriais, não roteiros finais aprovados; devem ser revisados à luz do cânone narrativo definido abaixo. Ex.: Bruxa Lunar investiga origem de seus poderes; Coelho Lunar investiga maldição temporal. Real pós-jogo também exige contextualização própria, sem reencenar a maldição inicial como se tivesse acabado de acontecer.

**Critérios de implementação propostos:** manter chave narrativa composta por modo/forma/skin/torre/evento; selecionar filme com a forma e a skin da partida (não somente o reino); preservar o traje e contexto da crônica durante retomadas; separar progresso narrativo por crônica de conquistas por forma/torre; disponibilizar no Cinema Real as cenas já vistas, sem spoiler das bloqueadas; permitir pular/rever sem receber a mesma recompensa duas vezes. Ausência de cena alternativa não deve disparar filme canônico incompatível: usar transição contextual aprovada ou registrar pendência antes de publicar.

**Auditoria de código:** index.html usa phaseFilm(i) em begin(i,form), playFilm(key,done) e storyMenu/canWatch por reino. cinema-v07.js usa PrinceCinema.films, cenas e clips de narração vinculados à chave do filme; narration-source-v07.json contém locução canônica existente. Será necessário ampliar a resolução das chaves, renderização de atores/trajes, roteiros e locução, galeria e persistência. Nenhum código, filme ou áudio novo foi produzido nesta revisão.

### Cânone narrativo — revelação pós-campanha e maldição da princesa

**Direção narrativa definida pelo usuário em 30/11/2026 (substitui propostas de continuidade incompatíveis):**
- O primeiro arco é apresentado de maneira que o jogador acredita que a bruxa é má e que o príncipe era um humano transformado em sapo. A verdadeira origem fica oculta até depois da conclusão da campanha principal.
- A revelação pós-campanha: o príncipe sempre foi um sapo. Anteriormente pediu à bruxa um feitiço para tornar-se príncipe e conseguir riquezas. A bruxa também foi contratada para proteger a princesa; na realidade é uma bruxinha boa.
- Com a verdade exposta, o príncipe quer realmente tornar-se humano e conquistar a princesa, agora com outra motivação.
- A princesa, em um momento de tristeza, toca rochas mágicas e sofre um feitiço que a transforma em urso. A nova jornada não tem a bruxa como antagonista: o príncipe enfrenta a princesa transformada.
- Manter a regra já definida de histórias e cinematográficas diferentes por personagem e skin. As crônicas alternativas devem respeitar a verdade revelada e a continuidade acima; não voltar a apresentar a bruxa como vilã verdadeira ou o sapo como originalmente humano.

**Proposta de organização (títulos e detalhes a aprovar):**
1. Arco I — A Maldição Real: campanha canônica das 15 torres, com visão parcial dos acontecimentos.
2. Arco II — A Verdade Encantada: cena pós-créditos/revelação que recontextualiza os eventos, sem antecipar o plot antes de zerar; entrega da primeira skin do Sapo conforme a regra de progressão.
3. Arco III — O Verdadeiro Príncipe: nova jornada pós-revelação, envolvendo a maldição das rochas, a princesa-urso e a transformação moral do protagonista. Proposta de bruxa como aliada/mentora e confronto de resgate, não eliminação da princesa.

**Conexão com os trajes (proposta, não roteiro fechado):** Real explora as consequências da revelação; Aventureiro investiga o caminho e as rochas mágicas; Dourado confronta a ambição por riquezas e o sentido de merecer a coroa; Lunar investiga a origem ancestral do feitiço. Cada forma tem sua perspectiva, objetivos, diálogos, ações e filmes próprios. Para Raposa e Coruja (formas da princesa), definir cronologia anterior à transformação em urso ou perspectiva interna do feitiço, evitando duas princesas simultâneas ou cenas contraditórias. Não tratar a revelação como recompensa opcional que o jogador pode perder por não comprar uma skin.

**Ainda a definir:** quem contratou a bruxa para proteger a princesa, condições do primeiro feitiço, ligação exata da tristeza com a revelação, origem e funcionamento das rochas, desfecho e eventual transformação humana definitiva, ordem detalhada das crônicas e mecânica do confronto com o urso. Não estabelecer esses detalhes como fatos sem decisão do usuário. A princesa-urso é um personagem narrativo/confronto, não uma sexta forma jogável anunciada; seu design, sprites e cinematográficas entram no planejamento narrativo. O momento da entrega do arco do urso (lançamento ou expansão) ainda precisa ser definido; não reabrir o escopo de Tatu ou skins adiadas automaticamente.

**Auditoria de continuidade:** o prólogo e a locução original em narration-source-v07.json descrevem a bruxa como movida por inveja; revisar a apresentação como percepção/versão incompleta do príncipe, preservando o mistério. shadow-art-v090.js define atualmente shadowEnd como uma transição genérica ("O fim da maldição"); será necessário criar a revelação pós-final e as novas cenas com roteiro e locução coerentes. Preservar as chaves de filmes e saves antigos; separar o estado de campanha concluída, revelação vista e progresso das crônicas. Nenhum filme, áudio, sprite do urso ou mudança no motor foi realizado nesta revisão.

### Inventário histórico preservado — não é a meta de lançamento

70/90 candidatos técnicos no GitHub, 68 manifestos; Sapo 15, Coelho 15, Raposa 15, Coruja 15, Bruxa 10, Tatu 0, conforme última auditoria. Coruja Rubi e Esmeralda possuem atlas e frames, mas faltam manifestos; regularização e demais trajes ficam no backlog da expansão se não forem selecionados. Nenhum conjunto novo validado no motor. Não apagar nem duplicar os candidatos anteriores.

### Ordem de trabalho atual

- [ ] Validar critérios adicionais de domínio para Aventureiro/Dourado/Lunar e balancear as fontes recorrentes de gemas; preço Lunar de 1.000 definido.
- [x] Consolidar os atlas selecionados (20 combinações/320 slots) no índice de lançamento; corrigir recortes e conferir QA técnico/visual. Teste no motor reservado à etapa 04. Manter demais 70 combinações no backlog.
- [ ] Continuar as artes do salão, ambientes, UI, cinco reinos, inimigos, chefes, itens e cinematográficas da etapa 03; planejar roteiros, assets e locuções da revelação pós-campanha e das crônicas alternativas por personagem e traje, respeitando a princesa-urso e o cânone narrativo. Tatu e skins extras não são bloqueios.
- [ ] Etapa 04: implementar progressão narrativa, Modo Livre pós-final, desbloqueios por forma, desafios e economia individual; integrar seleção e progresso das crônicas alternativas e Cinema Real; validar rotas de todas as formas nas 15 torres (especialmente Reino Celestial), saves legados, iOS/Android/PC. Só publicar com autorização.

**Ponto de retomada: 04.4 — atualizar as 15 torres.** 04.3 recebeu integração inicial das interfaces e base visual, com QA real, assets da fase 03 e cerimônias individuais definitivas ainda pendentes. Não publicar na main.

Fontes: [branch de produção](https://github.com/oarisoares/principe-encantado/tree/codex/v1.1-raposa-gelado), [sprites](https://github.com/oarisoares/principe-encantado/tree/codex/v1.1-raposa-gelado/assets/v1.1/sprites). As notas abaixo são históricas e não substituem este escopo.


### Revisão de produção — Coelho Dourado e Rubi
A folha Dourado de 16 poses foi gerada como estudo, mas contém estados de ataque/defesa fora da sequência oficial do motor e exige correção antes da contagem técnica. As tentativas Rubi retornaram trajes Mago, Real, Aventureiro ou Dourado e foram rejeitadas. Manter 5/15 atlas preparados e 15/90 folhas contabilizadas. Próxima geração: Coelho Rubi, uma única folha 4×4, capa vermelho-rubi e adornos dourados, anatomia original; retornar depois à correção do Dourado. Não contar versões inadequadas.

### Revisão de produção — Coelho Rubi (segunda revisão)
Três novas folhas Rubi geradas como estudos; a segunda possui coroa e capa vermelho-rubi, mas conserva cajado/ataques em três slots e não cumpre a ordem de salto e aterrissagem. Não contabilizar como atlas aprovado. Manter 5/15 Coelho e 15/90 folhas contabilizadas. Pendências 06 Dourado e 07 Rubi; próximo lote artístico 08 Esmeralda, sem esquecer de retornar às duas correções antes de fechar o Coelho. Usar exclusivamente a anatomia e a sequência da folha Gelado corrigida; não gerar catálogos.

### Revisão de produção — Coelho Esmeralda
08 Esmeralda: folha 4×4 gerada como estudo, com traje verde e dourado, porém chapéu de mago e dois frames de magia no lugar de poses de salto. Revisão de coroa, sequência e transparência pendente. Não contar como atlas aprovado. Coelho permanece 5/15 preparados; Dourado, Rubi e Esmeralda aguardam correção. Próximo estudo: 09 Lunar, uma folha isolada de 16 poses, preservando a anatomia do original. Etapa 02.5 permanece aberta.

### Revisão de produção — Coelho Lunar
09 Lunar: folha individual com 16 poses gerada como estudo, capa índigo com luas e estrelas e detalhes dourados. Revisar chapéu, substituir os dois quadros de conjuração pelos estados de salto exigidos pelo atlas, ajustar aterrissagem, reação e transparência. Não contabilizar como atlas aprovado. Coelho permanece 5/15 preparados; 06–09 são estudos pendentes de correção. Próximo estudo: 10 Solar, uma única folha 4×4. Etapa 02.5 segue aberta.

### Revisão de produção — Coelho Solar
10 Solar: folha individual de 16 poses gerada como estudo, com ornamentos solares e capa laranja-dourada. Ainda contém chapéu e estados de conjuração em vez da sequência oficial; revisar acessórios, movimentos, recorte e transparência antes da aprovação. Coelho permanece 5/15 preparados; estudos 06–10 pendentes. Próximo estudo: 11 Nebulosa, uma única folha 4×4, mantendo o modelo original. Etapa 02.5 segue aberta.

### Revisão de produção — Coelho Nebulosa
11 Nebulosa: folha individual 4×4 com 16 poses gerada como estudo, capa cósmica violeta e azul e ornamentos estelares. Chapéu e dois quadros de conjuração divergem do modelo e da sequência oficial; revisar acessórios, saltos, reação, recorte e transparência antes da aprovação. Coelho permanece 5/15 atlas preparados; estudos 06–11 pendentes de correção. Próximo estudo: 12 Tesoureiro, folha individual de 16 poses. Etapa 02.5 permanece aberta; nenhum asset publicado no motor.

### Revisão de produção — Coelho Tesoureiro
12 Tesoureiro: folha individual 4×4, 16 poses, gerada como estudo com chapéu marrom, medalhão dourado, lenço vermelho e bolsa de moedas. Dois quadros de magia de moedas não correspondem aos estados oficiais de salto; revisar sequência, consistência da bolsa, recorte e transparência antes da aprovação. Coelho permanece 5/15 atlas preparados; estudos 06–12 pendentes de correção. Próximo estudo: 13 Sentinela, uma folha individual de 16 poses. Etapa 02.5 permanece aberta; nenhum asset publicado no motor.

### Revisão de produção — Coelho Sentinela
13 Sentinela: folha individual 4×4 de 16 poses gerada como estudo, com elmo prateado, pluma azul, capa azul e brasão de torre. Quadros de defesa com escudo não substituem os estados de salto e reação oficiais; revisar sequência, transparência e ancoragem antes da aprovação. Coelho permanece 5/15 atlas preparados; estudos 06–13 pendentes de correção. Próximo estudo: 14 Conquistador, uma folha individual de 16 poses. Etapa 02.5 permanece aberta; nenhum asset novo publicado no motor.

### Revisão de produção — Coelho Conquistador
14 Conquistador: folha individual 4×4 com 16 poses gerada como estudo, capa imperial vermelha com bordados dourados, chapéu emplumado e broche rubi. Os quadros de escudo e magia precisam ser substituídos pelos estados oficiais de salto e reação; revisar também recorte, transparência e ancoragem. Coelho permanece 5/15 atlas preparados; estudos 06–14 pendentes de correção. Próxima folha: 15 Lenda, mantendo o mesmo personagem e 16 poses. Etapa 02.5 permanece aberta; nenhum asset novo publicado no motor.

### Revisão de produção — Coelho Lenda
15 Lenda: folha individual 4×4 de 16 poses gerada como estudo, com coroa dourada, cristais azuis, gola de penas claras e capa violeta estelar. Quadros de magia e escudo divergem da sequência oficial de salto e reação. Completadas as artes-base dos 15 trajes do Coelho, sendo 5/15 atlas preparados tecnicamente e 10/15 estudos (06–15) ainda pendentes de correção, recorte e validação. Próxima ação: corrigir e preparar os dez atlas pendentes do Coelho, começando pelo Dourado, antes de avançar à Raposa; manter os IDs e a anatomia original. Etapa 02.5 permanece aberta; nenhum asset novo publicado no motor. Progresso master continua 12/34.

### Auditoria consolidada — Coelho e início da Raposa
Verificação de arquivos e inspeção visual concluídas; 15 artes-base Coelho preservadas no pacote local (cinco atlas exportados e dez estudos), sem simular aprovação técnica. Raposa Real gerada com quatro poses de repouso, quatro de corrida, quatro de salto e quatro de aterrissagem/reação; fonte local raposa-01-real-16-poses.png. Próximo: Raposa Aventureiro. O ponto de retomada único acima substitui orientações anteriores de sequência; pendências mantidas.

### Raposa Aventureira — 02/15
Duas folhas de estudo geradas; preservar como referência principal a primeira (óculos azuis, mochila de couro e lenço vermelho). A segunda mudou o traje para capuz verde, não entra na contagem. A primeira contém 16 poses mas inclui bússola, mapa e magia no lugar de estados de salto; corrigir antes de exportar atlas técnico. Próxima: Ninja. Etapa 02.5 continua aberta.

### Raposa Ninja — 03/15
Folha individual de 16 poses gerada como estudo, mantendo pelagem laranja, cauda branca e traje escuro com faixa vermelha. Os quadros de shuriken e pergaminho ocupam estados de salto; corrigir sequência, retirar arma não funcional e revisar transparência e ancoragem antes da exportação técnica. Próxima: Raposa Mago. Etapa 02.5 permanece aberta; progresso master 12/34, 28/90 folhas-base e 5/90 atlas preparados.

### Raposa Maga — 04/15
Folha individual de 16 poses gerada como estudo, com chapéu e capa violeta, ornamentos dourados e cristais rosa. Quadros de conjuração e livro ocupam estados de salto; corrigir a sequência, preservar o visual e revisar transparência e ancoragem antes da exportação técnica. ID oficial mago preservado. Próxima: Raposa Gelado. Etapa 02.5 permanece aberta; progresso master 12/34, 29/90 folhas-base e 5/90 atlas preparados.

### Preparação técnica — Raposa, lote 1
Durante a indisponibilidade da geração de imagens, as quatro folhas existentes foram preservadas com nomes estáveis e hashes no pacote local principe-v11-raposa-lote1.zip. Produzidos 64 recortes de origem, 58 slots normalizados (55 quadros distintos por origem), um atlas completo Real e três parciais Aventureiro/Ninja/Mago; 126 WebP lossless no total, ZIP íntegro, alfa e pixels visíveis verificados, apoio y=116 e escala fixa 0,32 em células 128×128. Os três atlas parciais têm slots 11 (fall) e 15 (hurt) vazios e slot 13 provisório (idle0). Não integrar esses atlas parciais. Real possui reação de surpresa no slot 15, revisar adequação ao dano em teste. Alinhamento horizontal por caixa de recorte, ainda sujeito a revisão de corpo/cauda. Total artístico 29/90, tecnicamente preparados 6/90 (5 Coelho, 1 Raposa), parciais 3/90, validados no jogo 0. Progresso master 12/34. Próxima arte: Raposa Gelado (05/15), após disponibilidade de geração. Nenhum asset novo aplicado ao jogo.

### Transferência de produção para Codex
Auditoria de continuidade: 29/90 folhas-base, 6 atlas preparados, 3 parciais, 0 validados no motor; 12/34 itens master. Retomada continua Raposa Gelado (05/15). Pacote local principe-v11-handoff-codex.zip inclui três pacotes técnicos verificados por CRC, referências estáticas dos seis personagens, dez folhas-base do Sapo, referências de salão/portais/UI, manifesto SHA-256 e PROMPT-CODEX-PRINCIPE-V1.1.md com contrato das 16 poses e escopo integral das etapas 02.5 e 03. Duas fontes R2 sobrescritas não passaram na verificação de hash e foram excluídas; os atlas derivados continuam preservados. O Codex deve ler o checklist atual na main, usar as imagens de referência, completar os assets e registrar cada lote no mesmo checklist. Nenhuma alteração no motor ou publicação realizada nesta transferência.

### Auditoria Codex — baseline do motor e Raposa Gelado study-v1
Branch local `codex/v1.1-raposa-gelado` criada a partir do commit de transferência. Os 28 arquivos JavaScript passaram em `node --check`. Foram renderizadas as 90 combinações atuais do motor (6 personagens × 15 skins, 1.440 slots): nenhum slot vazio, porém as skins são procedurais e não equivalem às 90 folhas finais. Sapo, Coelho e Raposa possuem 16 movimentos-base distintos, mas usam apoio y=125; Coruja apresentou 55 duplicações exatas nas combinações finais, Tatu 86 e Bruxa 165, confirmando a necessidade de movimentos próprios. Auditoria detalhada em `AUDITORIA-ASSETS-V1.1.md`; lista de produção em `LISTA-MESTRA-IMAGENS-V1.1.md`.

Raposa Gelado `study-v1` foi gerada a partir da Raposa original embutida no motor, com 16 poses, sem ataques ou objetos incompatíveis. Fonte RGBA 1254×1254 e atlas técnico 512×512 preparados com escala única, células 128×128 e apoio y=116. A folha permanece **não contabilizada** até comparação com a referência oficial do ZIP e teste no motor. Progresso oficial permanece 12/34, 29/90 folhas-base, 6 preparados, 3 parciais e 0 validados. Próxima ação única: importar o ZIP, classificar cada folha como aprovada/correta não preparada/estudo/rejeitada/faltante e decidir a aprovação ou correção da Raposa Gelado antes de avançar para Raposa Dourado.

### Raposa Dourado — study-v1

06 Dourado: folha de estudo 4×4 criada como continuidade direta da Raposa Gelado, com coroa dourada, capa roxa de acabamento dourado e emblema solar. O atlas 512×512 passou na validação técnica: 16 slots não vazios, zero duplicatas exatas e apoio y=116 em todos os frames. Não contém arma, magia, texto ou cenário. Permanece **não contabilizado** até comparação com a referência oficial do ZIP e teste no motor; a contagem oficial não muda.

### Raposa Rubi — study-v1

07 Rubi: folha de estudo 4×4 preparada a partir da sequência já validada tecnicamente. Coroa de rubi, capa vinho e fecho/cristais vermelhos; nenhum objeto funcional foi introduzido. Atlas 512×512 com 16 slots não vazios, zero duplicatas exatas e apoio y=116 em todos os frames. Permanece **não contabilizado** até comparação com o ZIP e teste no motor.

### Triagem oficial do handoff — arcos de geração

O ZIP mestre foi localizado, extraído fora da pasta pública e auditado: 58/58 referências declaradas têm hash SHA-256 correspondente; os três pacotes internos totalizam 516 arquivos extraídos. A grade estática oficial da Raposa foi comparada visualmente às criações Codex: Gelado, Dourado e Rubi locais são tecnicamente íntegros, porém divergem de capa, coroa e materiais aprovados e passam a ser **estudos rejeitados**, não contados. O Esmeralda produzido antes dessa comparação não foi incorporado. O plano único de reaproveitar/corrigir/refazer/gerar está em `ARCO-DE-GERACAO-V1.1.md`: Raposa Real reaproveitar/testar; 02–04 completar estados; 05–08 refazer pela referência oficial; 09–15 gerar; Sapo 01–10 auditar/preparar e 11–15 gerar; Coelho 01–05 testar e 06–15 refazer; Coruja, Bruxa e Tatu gerar. A etapa 02.5 permanece aberta e nenhuma contagem oficial muda.

### Raposa Gelado — candidate-v2 preparada

O estudo Gelado anterior permanece rejeitado. A `candidate-v2` foi criada a partir da grade oficial da Raposa (traje Gelado) e da folha oficial Real (anatomia/16 estados). Foram entregues fonte RGBA, atlas PNG 512×512 e exportação de runtime com atlas WebP lossless e 16 frames WebP lossless; QA confirmou 16/16 slots, zero vazios/duplicatas/falhas de âncora e igualdade exata de pixels entre atlas PNG e os WebPs decodificados. Arquivos em `assets/v1.1/sprites/raposa/raposa-05-gelado-16-poses-candidate-v2-*`. A candidata é visualmente alinhada, mas permanece **não contabilizada e não integrada** até teste dos 16 estados no motor.

### Raposa Dourado — candidate-v2 preparada

O estudo Dourado anterior permanece rejeitado por usar capa violeta. A `candidate-v2` foi refeita com o manto creme/dourado, ombreiras de folhas e coroa da segunda linha/primeira coluna da grade oficial, preservando as 16 ações da folha Real. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e comparados por decodificação: todos os pixels/alfa de exportação correspondem aos recortes do atlas, com 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-06-dourado-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Rubi — candidate-v2 preparada

O estudo Rubi anterior permanece rejeitado por coroa/material incompatíveis. A `candidate-v2` usa a coroa dourada, veludo magenta/rubro, filigrana dourada e fechos rosa/vermelhos da segunda linha/segunda coluna da grade oficial; a folha Real preserva a sequência de ações. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e comparados por decodificação, com pixels/alfa idênticos ao atlas e 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-07-rubi-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Esmeralda — candidate-v2 preparada

Sem candidata anterior aproveitável, a `candidate-v2` foi criada com a coroa dourada/gema verde, manto esmeralda de filigrana dourada, folhagens e fechos da segunda linha/terceira coluna da grade oficial. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram entregues; a decodificação confirmou igualdade exata de pixels/alfa com os recortes do atlas e 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-08-esmeralda-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Lunar — candidate-v2 preparada

A `candidate-v2` segue a quarta célula da segunda linha da grade oficial: capa índigo/violeta estrelada, gola clara, lua crescente de ombro e fecho de pedra lunar azul, preservando a sequência da Raposa Real. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade de pixels/alfa com o atlas: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-09-lunar-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Solar — candidate-v2 preparada

A `candidate-v2` segue a quinta célula da segunda linha da grade oficial: manto creme/branco com bordados dourados, grande ornamento de sol acoplado ao ombro/costas, fecho de gema âmbar e coroa dourada. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade exata de pixels/alfa com os recortes PNG: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-10-solar-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Nebulosa — candidate-v2 preparada

A `candidate-v2` segue a primeira célula da terceira linha da grade oficial: capa galáctica índigo/violeta, galáxia bordada, fecho magenta e dois anéis orbitais decorativos integrados ao traje. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade exata de pixels/alfa com os recortes PNG: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-11-nebulosa-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Tesoureiro — candidate-v2 preparada

A `candidate-v2` segue a segunda célula da terceira linha da grade oficial: gola clara, manto rosa/magenta de filigrana dourada, fecho de gema magenta, monóculo dourado com corrente e bolsa de moedas em medalhão de estrela presos ao traje. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade exata de pixels/alfa com os recortes PNG: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-12-tesoureiro-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Sentinela — candidate-v2 preparada

A `candidate-v2` segue a terceira célula da terceira linha da grade oficial: peitoral e ombreiras prata, manto azul-real de acabamento dourado, gola clara e insígnia heráldica flor-de-lis integrada à roupa. A lança e o escudo do retrato estático foram corretamente excluídos dos 16 estados comuns. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade exata de pixels/alfa com os recortes PNG: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-13-sentinela-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Conquistador — candidate-v2 preparada

A `candidate-v2` segue a quarta célula da terceira linha da grade oficial: manto imperial vermelho com louros dourados, gola clara, peitoral cerimonial dourado, gemas rubi e camadas de louro/plumas douradas nos ombros. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade exata de pixels/alfa com os recortes PNG: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-14-conquistador-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Lenda — candidate-v2 preparada

A `candidate-v2` segue a quinta célula da terceira linha da grade oficial: grande conjunto de plumas claras e douradas com reflexos rosa/ciano, manto lavanda/creme, fechos de gemas azul e magenta e coroa dourada. As plumas são painéis presos ao traje, não uma aura ou efeito separado. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade exata de pixels/alfa com os recortes PNG: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-15-lenda-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Aventureiro — candidate-v2 completa

A folha parcial oficial, que não possuía `fall` e `hurt` próprios e reciclava aterrissagem, foi preservada para auditoria mas não é mais a candidata de produção. A `candidate-v2` segue o segundo retrato da primeira linha: goggles bronze, lenço vermelho, arnês de couro, mochila/rolo de viagem e cantil azul presos ao traje. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade exata de pixels/alfa com os recortes PNG: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-02-aventureiro-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Ninja — candidate-v2 completa

A folha parcial oficial foi preservada para auditoria, mas a `candidate-v2` completa assume a produção: capuz, cowl e manto violeta de acabamento dourado da terceira célula da primeira linha, com a coroa preservada e sem shuriken, pergaminhos ou ações de ataque. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade exata de pixels/alfa com os recortes PNG: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-03-ninja-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Raposa Mago — candidate-v2 completa

A folha parcial oficial foi preservada para auditoria, mas a `candidate-v2` completa assume a produção: chapéu largo índigo/violeta com estrelas douradas, manto estrelado, coroa e fecho de gema magenta da quarta célula da primeira linha; cajado, orbe, livro e conjuração foram corretamente removidos dos 16 estados comuns. Fonte RGBA, atlas PNG 512×512, atlas WebP lossless e 16 frames WebP lossless foram produzidos e a decodificação confirmou igualdade exata de pixels/alfa com os recortes PNG: 16/16 slots, zero vazios/duplicatas/falhas de âncora. Arquivos em `assets/v1.1/sprites/raposa/raposa-04-mago-16-poses-candidate-v2-*`. Continua **não contabilizada e não integrada** até teste no motor.

### Pacote Raposa — preparação técnica fechada (15/15)

Real oficial V1.1 foi preservada e preparada; Aventureiro, Ninja e Mago passaram de folhas parciais a candidatas completas; Gelado–Lenda estão em `candidate-v2`. As 15 skins têm atlas 4×4 de 16 poses, atlas WebP lossless e 16 frames WebP lossless: **240 frames e 15 atlas (255 WebPs de runtime)**. Todo o conjunto passou em verificação de slots vazios, duplicatas exatas, âncora y=116 e igualdade exata PNG/WebP. A preparação visual está fechada; integração sob fallback e teste no motor continuam pendentes, então a contagem oficial ainda não muda.

### Sapo Real e Aventureiro — candidate-v2 novo modelo

As folhas prévias do Sapo foram mantidas apenas como referência: embora tenham 16 células, todas apoiavam em y=125. A prancha nova usa o modelo visual oficial, separa duas skins em dois blocos 4×4 e entrega Real e Aventureiro com 16 poses próprias, suporte y=116, atlas PNG e 17 WebPs lossless cada, com igualdade exata PNG/WebP. A sequência Ninja–Lenda será gerada no mesmo modelo; não contabilizar este par antes de integração e teste no motor.

### Sapo Ninja e Mago — candidate-v2 novo modelo

Ninja e Mago foram reconstruídos na segunda prancha dupla: 16 poses próprias por skin, ninjas sem armas e magos sem cajado, orbe, livro ou conjuração. Ambas as folhas 4×4 passaram em âncora y=116, células vazias/duplicatas e igualdade exata PNG/WebP. Gelado–Lenda continuam pendentes no novo modelo.

### Sapo Gelado e Dourado — candidate-v2 novo modelo

Gelado e Dourado foram reconstruídos na terceira prancha dupla: cristais integrados e manto azul para Gelado, manto cerimonial dourado para Dourado. Cada um tem 16 poses, suporte y=116, atlas 4×4 e 17 WebPs lossless com igualdade exata PNG/WebP. Rubi–Lenda continuam pendentes.

### Sapo Rubi e Esmeralda — candidate-v2 novo modelo

Rubi e Esmeralda foram reconstruídos na quarta prancha dupla e normalizados no mesmo contrato: 16 poses, âncora y=116, atlas 4×4 e exportação WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG. Nebulosa–Lenda continuam pendentes.

### Sapo Lunar e Solar — candidate-v2 novo modelo

Lunar e Solar foram reconstruídos na quinta prancha dupla, normalizados no mesmo contrato e validados: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG. Nebulosa–Lenda permanecem pendentes.

### Sapo Nebulosa e Tesoureiro — candidate-v2 novo modelo

Nebulosa e Tesoureiro foram reconstruídos na sexta prancha dupla, normalizados no mesmo contrato e validados: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG. Sentinela–Lenda permanecem pendentes.

### Sapo Sentinela e Conquistador — candidate-v2 novo modelo

Sentinela e Conquistador foram reconstruídos na sétima prancha dupla, normalizados no mesmo contrato e validados: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG. Lenda permanece pendente.

### Sapo Lenda — candidate-v2 novo modelo

Lenda foi reconstruída em folha 4×4, normalizada no mesmo contrato e validada: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG. A geração técnica das 15 skins do Sapo está concluída; a integração no motor continua pendente.

### Coelho Real e Aventureiro — candidate-v2 novo modelo

Real e Aventureiro foram reconstruídos em prancha dupla, normalizados e validados: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG. Ninja–Lenda permanecem pendentes.

### Coelho Lenda — candidate-v2 novo modelo

Lenda foi reconstruída em folha 4×4, normalizada no mesmo contrato e validada: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG. A geração técnica das 15 skins do Coelho está concluída; a integração no motor continua pendente.

### Coruja Real e Aventureiro — candidate-v2 novo modelo

Real e Aventureiro foram reconstruídos em prancha dupla, normalizados e validados: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG. Os estados launch/rise/apex/fall incluem o movimento de asas; a integração específica de bater asas no motor continua pendente.

### Coruja Ninja e Mago — candidate-v2 novo modelo

Ninja e Mago foram reconstruídos em prancha dupla, normalizados e validados: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. Ninja não traz armas; Mago não traz cajado, orbe, livro ou conjuração. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG; a integração específica de bater asas continua pendente.

### Coruja Gelado e Dourado — candidate-v2 novo modelo

Gelado e Dourado foram reconstruídos em prancha dupla, normalizados e validados: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG; a integração específica de bater asas continua pendente.

### Coruja Rubi e Esmeralda — candidate-v2 novo modelo

Rubi e Esmeralda foram reconstruídos em prancha dupla, normalizados e validados: 16 poses, âncora y=116, atlas 4×4 e WebP lossless. A decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG; a integração específica de bater asas continua pendente.

### Coruja Lunar e Solar — candidate-v2 novo modelo

Lunar e Solar foram reconstruídos em prancha dupla a partir da referência oficial, normalizados no contrato de 16 poses (4×4, âncora y=116) e exportados em WebP lossless. A validação confirmou 16/16 slots não vazios, zero duplicatas exatas e zero falhas de âncora; a decodificação confirmou atlas e 16 frames com pixels/alfa idênticos ao PNG. Lunar usa a versão runtime final; Solar usa o diretório `runtime-recovery`, completo e validado, preservando também a primeira exportação parcial. Ambos continuam candidatos, não integrados: a ligação/teste do estado de bater asas no motor segue pendente.

### Coruja Nebulosa e Tesoureiro — candidate-v2 novo modelo

Nebulosa e Tesoureiro foram reconstruídos em prancha dupla a partir da grade oficial. Nebulosa preserva o manto índigo/violeta cósmico, galáxia espiral e anéis integrados; Tesoureiro preserva monóculo teal, gola de penas, bolsa de moedas e fecho violeta. Ambos foram normalizados em 16 poses, atlas 4×4 com âncora y=116, e WebP lossless. A validação confirmou 16/16 slots, zero vazios/duplicatas/falhas de âncora e igualdade exata de pixels/alfa entre atlas e os 16 frames. Tesoureiro usa `runtime-recovery`, completo e validado, mantendo a primeira exportação parcial. Permanecem candidatos: a integração/teste do estado de bater asas no motor ainda é pendente.

### Coruja Sentinela e Conquistador — candidate-v2 novo modelo

Sentinela (armadura prata/azul, lança cerimonial e escudo azul com flor-de-lis) e Conquistador (manto vermelho bordado, gola de penas e louros dourados) foram reconstruídos em prancha dupla a partir da referência oficial. Cada skin tem 16 poses normalizadas em atlas 4×4 com âncora y=116 e WebP lossless. QA: 16/16 slots não vazios, zero duplicatas/falhas de âncora e igualdade exata de pixels/alfa dos 16 frames. Conquistador usa `runtime-recovery`, completo e validado, preservando também o parcial. Ambos continuam candidatos sem integração/teste no motor.

### Coruja Lenda — candidate-v2 novo modelo

Lenda conclui o pacote técnico de 15 skins da Coruja: asas prismáticas iridescentes, manto claro lavanda, acabamento dourado e gema magenta foram reconstruídos na referência oficial. A folha contém 16 poses, atlas 4×4 com âncora y=116 e WebP lossless. QA confirmou 16/16 slots, zero vazios/duplicatas/falhas de âncora e igualdade exata de pixels/alfa nos 16 frames. A geração técnica das 15 skins está completa; a integração e o teste do estado de bater asas no motor continuam pendentes.

### Bruxa Real e Aventureiro — candidate-v2 novo modelo

Real e Aventureiro foram reconstruídas em prancha dupla a partir da grade oficial: coroa/vestido violeta/cajado de orbe e chapéu de exploradora com óculos, mochila e lenço vermelho. Ambas têm 16 poses, atlas 4×4, âncora y=116 e WebPs lossless; QA confirmou zero slots vazios, duplicatas ou falhas de âncora e igualdade exata entre atlas e 16 frames. Aventureiro usa `runtime-recovery` completo. Integração/teste no motor, incluindo levitação, permanece pendente.

### Bruxa Ninja e Mago — candidate-v2 novo modelo

Ninja e Mago foram reconstruídas, normalizadas em 16 poses/atlas 4×4/âncora y=116 e exportadas em WebP lossless. QA confirmou zero vazios, duplicatas ou falhas de âncora e igualdade pixel a pixel em 16 frames. Mago usa `runtime-recovery` completo. Integração/teste de levitação segue pendente.

### Bruxa Gelado e Dourado — candidate-v2 novo modelo

Gelado e Dourado foram normalizadas em 16 poses, atlas 4×4 com âncora y=116 e WebPs lossless. QA confirmou zero vazios, duplicatas e falhas de âncora, além da igualdade pixel a pixel dos 16 frames. Dourado usa `runtime-recovery` completo; integração/teste de levitação segue pendente.

### Bruxa Lunar e Solar — candidate-v2 novo modelo

Lunar e Solar foram normalizadas em 16 poses, atlas 4×4 com âncora y=116 e WebPs lossless. QA confirmou zero vazios, duplicatas e falhas de âncora, além da igualdade pixel a pixel de atlas e 16 frames. Ambas continuam candidatas pendentes de integração/teste de levitação no motor.

### Revisão da Bruxa — exportação Rubi/Esmeralda e Nebulosa local
A exportação via GitHub Actions foi confirmada no commit 9078418: duas novas pastas runtime-final, 32 frames, dois atlas e dois manifestos. Nebulosa preparada localmente, ainda sem upload. Quatro folhas finais não produzidas em formato utilizável; nenhum catálogo contabilizado. Tatu bloqueado até fechamento da Bruxa por solicitação expressa. Progresso master 12/34; 70/90 conjuntos no GitHub, 68 manifestos, zero integrados.


### Checkpoint 04.2.1–04.2.4 (30/11/2026)
- Implementação inicial de formas canônicas e seleção pós-campanha: cf185aa.
- Renderizador de 20 atlas: 44db69c, 21b9733, 1b7f6be; 320 verificações simuladas de recorte e 120 de estados.
- Inventário por forma e migração de direitos compartilhados: f39a366, b8184ef, 14a65ea. Dourado/Lunar aguardam critérios de domínio.
- Cursor canônico e conclusão ordenada de reinos: fb31a19, 42d4d7c; 52 verificações simuladas da lógica. Revisitas não deslocam o cursor e não repetem desbloqueios de reinos.
- Torre Infinita e treino aceitam formas já desbloqueadas antes do final. Recordes por forma e seleção dedicada ainda pendentes.
- Próximo: 04.2.5. QA no navegador, rotas, dispositivos, cinematográficas e transferência de assets pendentes; nenhuma publicação na main.


### Checkpoint 04.2.5–04.2.9 (30/11/2026)
- Modo Livre por personagem/traje: 27136fc, d6ffd76; 13 verificações simuladas.
- Estatísticas e conquistas individuais: 04d1eff, d50be1f; 13 verificações simuladas.
- Torre Infinita independente do final da campanha, seleção de forma/traje e ranking local: 4d72b51, 6e80c4d; 11 verificações simuladas.
- Save v16, backup local pré-migração e transferência: 7c6679a, 74eab94, 7f6da1f; 8 verificações de importação e roundtrip da Infinita.
- Auditoria: 706a4c9; 88/88 verificações conjuntas em cinco módulos com catálogo simulado de 15 torres. QA browser, assets e dispositivos não executado. 04.2 permanece parcial no checklist principal; 04.3 pode iniciar sem publicação.


### Checkpoint 04.3 — rodada única (30/11/2026)
- 38d3f6f: componentes compartilhados; 3b3449f: CSS responsivo de menus; 53ad207: navegação, guarda-roupa, mapa e perfil; e43d6ef: seletores de modos e Cinema Real.
- 04.3.1–04.3.10: integração inicial de UI, sem substituir assets ausentes. Biblioteca de 20 crônicas mostra progresso, não oferece filmes ainda inexistentes. Dourado/Lunar mantêm requisitos pendentes; cerimônias individuais e QA visual/funcional continuam abertas.
- 27 verificações estáticas e simuladas aprovadas nesta rodada. Sem testes reais de navegador/dispositivos. Próxima implementação: 04.4. Sem publicação na main.


### Checkpoint 04.4 — geometria (30/11/2026)
- bbf351d: auditoria geométrica das 75 combinações de rota/forma; 75/75 sem falha no modelo analítico, 204 ocorrências de plataformas auxiliares (somadas por combinação). Não equivale a teste de colisão em tempo real, combate ou coleta lateral.
- Integração no gerador de torres; IDs, rotas originais, inimigos, HP e itens preservados. Assets de cenário, tilesets e inimigos da fase 03 ainda indisponíveis na branch (assets/v1.1 contém somente sprites e índice). QA real e importação continuam pendentes. Não publicar.


### Checkpoint 04.5 — economia experimental (30/11/2026)
- aa058ce/e7c84e5: desafios pós-campanha, domínio individual, Dourado com 5 torres sem perder corações, Lunar com Dourado + 10 torres sem perder corações + 1.000 gemas. Critérios e taxas experimentais, não aprovados para release. Diário 20, semanal 100, domínio único 10 gemas por forma/torre. 12 verificações simuladas aprovadas. Ledger incluído na transferência de save.
- Física e combate existentes preservados até teste real; balanceamento de combate, economia, proteção contra manipulação de armazenamento/relógio e QA pendentes. Próxima implementação 04.6; não publicar main.


### Checkpoint 04.6 — Torre Infinita (30/11/2026)
- 9f5aceb / ba55cd6: geração de plataformas com limite de distância e altura por forma, setores de 250 m, dificuldade limitada a 12 níveis, inimigos progressivos, descarte de projéteis distantes, marcos individuais únicos com gemas experimentais.
- 10.000 verificações de geometria gerada (2.000 por forma), testes de recompensa única e sintaxe. Ledger de marcos incluído na transferência. Sem QA real, novos cenários gráficos, mudança visual de fundo por setor, testes de desempenho prolongado ou aprovação de economia. Próxima implementação 04.7; não publicar main.


### Checkpoint 04.7 — narrativa e cinematográficas (30/11/2026)
- 292c3b7/8bb3230: resolver exato de modo, forma, skin, torre e evento, registro de filmes vistos e catálogo por crônica, integração entrada/avanço do Modo Livre, sem fallback canônico incompatível. 11 verificações simuladas aprovadas, sintaxe válida.
- e5705b1: epílogo provisório de leitura após a campanha (sapo, bruxa protetora, gancho princesa-urso), registro independente de revelação vista. Não é filme animado ou dublado. Transferência do estado narrativo incluída.
- Crônicas alternativas sem filmes reais registrados; produção de assets, revisão de prólogo/locução, encenação, conclusão alternativa e QA audiovisual pendentes. Nenhuma decisão sobre contratante, rochas, desfecho ou extensão do arco do urso. Próxima implementação 04.8; não publicar main.


## Checkpoint de retomada — 30/11/2026 (último estado; prevalece sobre pontos de retomada anteriores)

### 04.8–04.10 — Consolidação parcial
- 106d26a: guardas de sessão canônica/livre, migração de seleção, encaminhamento de conclusão de crônica. 2a00428 e 1e23e51: fallback de retratos e cache. Sete scripts inline passaram em sintaxe; regressão integrada e migração real pendentes.
- 04.9: inspeção do código de viewport, safe areas, instalação PWA, toque/teclado e áudio. Não houve teste em iOS, Android ou PC.
- a87d3f5: manifesto PWA atualizado para cinco reinos/15 torres. 39 dependências diretas catalogadas; verificação integral não concluída. Nenhuma publicação na main. 04.10 significa auditoria pré-release iniciada, não autorização de publicação.

### 05 — Fechamento gráfico (subtarefas de revisão das macroentregas 03/04, sem criar nova contagem oficial)
- [x] 05.1 Recuperação do pacote original: `principe-v11-fase03-completa-r1.zip`, 98.231.488 bytes, SHA-256 registrado e conferido `eabd7cbd1bda7a67a3199cfea7a8d15bf3fa3f6cdc6fc8d23df043f0c1acf647`. Localizado na Biblioteca ChatGPT (file_0000000036dc820e8e616918d5452121). 753 arquivos importáveis, 11 pastas. Também disponível `principe-v11-ambientes-internos-r1.zip` (file_00000000ac0c820e9d59c4c17f214209). Não pressupor que binários locais estejam no GitHub.
- [~] 05.2 Ambientes internos: R2 tratou iluminação e profundidade de 30 camadas (10 × 3), exportou `principe-v11-ambientes-r2.zip` e comparativo `ambientes-r2-comparativo.jpg`. Usuário rejeitou a composição de oito ambientes (fundo bagunçado), inicialmente aprovou Quarto Real e Galeria dos Reinos. R2 não é aprovação definitiva. R3 gerou composições individuais de Cinema, Guarda-roupa, Troféus, Treinamento, Infinita, Minijogos, Recompensas e Configurações, mas são pinturas achatadas, não camadas de runtime aprovadas. Pranchas conceituais descartadas como assets finais.
- [ ] 05.3 NPCs, 05.4 cenários das 15 torres, 05.5 tilesets, 05.6 inimigos, 05.7 chefões, 05.8 itens/efeitos, 05.9 interfaces/Salão Real, 05.10 humanos, 05.11 cinematográficas/locuções, 05.12 Torre Infinita, 05.13 auditoria visual integrada. Retomar após fechar os ambientes, sem regenerar indiscriminadamente o pacote original.
- 20/20 skins de lançamento (320 quadros) já passaram pela revisão de recortes, escala, alfa e orientação; teste de movimentos especiais e motor ainda pendente. Não gerar Tatu ou skins extras.

### Última direção aprovada pelo usuário / arte de referência
- Trabalhar um ambiente de cada vez, começando pelo Quarto Real, e conferir encaixe real antes de seguir.
- O Quarto Real é o ambiente de perfil/títulos (ID `profile`): trono central, perspectiva frontal para deslocamento lateral, não substituir trono por cama. Contrato original 1280×720, resolução lógica 640×360, linha de apoio Y=300 lógico/600 px, três planos background/middle/foreground, WebP lossless. Arte R3 corrigida gerada no chat (file_0000000094ec820e99766540b6d4af30), mas ainda não normalizada, separada nem testada. Preservar original até aprovação.
- Último pedido visual: **uma única imagem horizontal contínua do Salão Real completo, com as entradas, portas, guarda-roupa e demais espaços**. Referência gerada `salão_real_fantástico_em_dez_zonas.png` (file_00000000853c820ea31b51377ecae0b6). É uma composição panorâmica única, não colagem, sem textos, com piso contínuo e entradas próximas; serve como direção visual, NÃO como atlas ou layout final aprovado. Tem dez zonas visuais e três portais pintados, não as 14 entradas interativas completas do layout real. Não substituir o layout nem pintar portais interativos permanentemente.
- Usuário pediu menor distância entre entradas; proposta de reduzir aproximadamente 40–50% dos intervalos livres, preservando dimensões das portas. Motor hall-v110.js atualmente exige schema 2, 4400 unidades de largura, altura 360, ground 300, 5 camadas e 14 entradas. Para compactar, atualizar conjuntamente layout, validação, âncoras, áreas de interação e arte; não esticar/comprimir cegamente a imagem nem alterar IDs.
- Próximo trabalho: recuperar o pacote original e a panorâmica da Biblioteca (se necessário via listagem de arquivos ZIP/imagens), inspecionar layout.json e manifestos reais, alinhar a direção gráfica à geometria do jogo, separar camadas com transparência genuína e conferir a composição dentro do motor. Primeiro fechar Quarto Real/Salão conforme a última solicitação, depois os demais ambientes um por vez. Não declarar aprovação apenas por geração de imagem.

**PONTO DE RETOMADA VIGENTE: 05.2 — finalizar assets reais dos ambientes, começando pelo Quarto Real e pelo Salão Real panorâmico compacto.** Os novos PNGs e ZIPs gerados no chat não foram enviados ao GitHub nesta rodada; o presente checkpoint é documental. Preservar 20 atlas, dados de saves, branch de desenvolvimento e versão publicada. Não publicar sem autorização.


### Checkpoint 05.2 — Salão compacto, 02/12/2026 (prevalece sobre retomadas anteriores)
- Recuperação confirmada do ZIP fase03 completa R1, hash original conferido, CRC íntegro. Build histórico local 04.1 recuperado; não é a branch atual.
- Montagem técnica do Salão com as 14 entradas reais, cinco camadas originais, IDs, âncoras, larguras e alturas, raios de interação preservados. Espaços livres entre bounding boxes reduzidos em 50%; largura lógica 4400 → 3929, altura 360 e ground 300. Centros: 200, 470, 740, 1010, 1280, 1550, 1820, 2090, 2360, 2621, 2873, 3125, 3377, 3629. Panorâmica estática de conferência 7858×720, não substituir portais dinâmicos.
- Commit 92985b8: renderer hall-v110.js aceita dimensões compactas e valida entradas não sobrepostas. Código local testado idêntico ao blob remoto 5acccdea. Ensaio Chromium isolado com dados e imagens locais incorporados: 14 entradas, cinco camadas, atlas real, movimento teclado, salto, bloqueio de portal, acionamento de portal aberto e redimensionamento. HTTP local bloqueado pelo ambiente; não foi teste integral da branch nem em dispositivos reais.
- Pacote candidato `principe-v11-05.2-salao-compacto-candidato.zip`, 84 entradas, 11.299.492 bytes, SHA-256 33e287a376299a42d711695e85021cfbffcd49efcaa76a12a3148dde6a76fee4, file_000000005678820e92041dcd1b4a13f9; contém hall original com layout compacto, renderer atualizado, três camadas originais do profile preservadas, prévias e QA. Binários e layout não enviados à branch. Não sobrescrever outras pastas de assets ou saves.
- Quarto Real: pintura R3 normalizada 1280×720 disponível como referência estática, não é conjunto modular e não substitui o profile original. A panorâmica técnica do salão usa arte modular R2 recuperada, não é conversão perfeita da pintura R3. Nova direção artística precisa de lapidação real, mantendo a geometria agora calculada. 
- **Retomada: continuar 05.2, concluir acabamento artístico modular do Quarto Real e Salão compacto e integrar os binários em ambiente de desenvolvimento antes dos demais ambientes.** Preservar Galeria dos Reinos e 20 atlas. Não publicar main.


### Checkpoint 05.2 — Quarto Real R3 modular, 02/12/2026
- Quarto Real `profile`: três arquivos WebP lossless reais, 1280×720, background opaco e middle/foreground com alfa; trono e mobiliário recortados da pintura R3, arquitetura reconstruída provisoriamente nas áreas encobertas, primeiro plano separado. Não houve nova geração ou alteração das demais nove salas.
- Composição alinhada dos três planos reproduz exatamente os pixels RGB da pintura R3. Ground Y=600 px (300 lógico); dimensões lógicas 640×360. Prévia com atlas Real do Sapo e apoio correto. Seis grupos de testes Chromium isolado aprovados: decodificação dos planos/atlas, teclado e botões, centralização, inspeção de camadas, redimensionamento retrato e ponteiro, ausência de erros de página. Não é teste da branch nem validação de dispositivo físico.
- **Parallax independente reprovado visualmente** em deslocamentos ±8 px do middle e ±16 px do foreground: pequenas emendas e deformações na reconstrução. Manter planos alinhados; não declarar acabamento ou aprovação definitiva. Preservar os originais até QA e aprovação.
- Pacote local `principe-v11-05.2-quarto-real-r3-candidato.zip`, 12 entradas, 8.748.628 bytes, SHA-256 `43191bd7695144c44791eb34fc886b1563966daaad45af69159c7501a13c3100`; inclui três WebPs, manifesto rooms atualizado apenas no registro profile, QA com hashes anteriores e novos, ensaio HTML autônomo e capturas. Binários não enviados ao GitHub. Aplicar somente em cópia de desenvolvimento, reconciliando o manifesto se divergente.
- Próximo: eliminar emendas de reconstrução/validar Quarto Real ou manter alinhado se aprovado pelo usuário; acabamento artístico modular do Salão compacto conforme panorâmica R3; depois demais ambientes um por vez. 05.2 continua parcial, sem publicar main.


### Checkpoint 05.2 — Menu navegável responsivo, 02/12/2026
- Decisão do usuário: celular vertical, salão amplo permitido no desktop, torres sempre verticais. CSS restrito ao estado home-view: commits 1d0df47 e 39c021f (cache), sem modificar física nem dimensões das torres.
- Prévia autônoma `principe-v11-menu-navegavel.html` e `principe-v11-menu-preview.zip` (file_0000000074b0820e8946507c078a9f0e): renderizador modular do salão, 14 entradas, 5 camadas R2, atlas real Sapo e NPCs; câmera, teclado, toque, salto, ação contextual, gates e retorno de ambientes. A prévia não executa funções completas das salas nem torres e não altera saves. Chromium: 390×844 touch (área 390×692,66), desktop 1280×720; movimento, salto, portal bloqueado, entrada/retorno e ausência de erros; toque contínuo e alternância de formato testados. Arquivos locais foram carregados por injeção HTML porque file:// bloqueado no ambiente; iPhone físico não testado. Vídeos de 16s: menu-real-vertical.mp4 e menu-real-desktop.mp4.
- Esta é uma prévia de validação dos assets R2 com geometria compacta, não o acabamento R3 final. Assets/ZIP ainda não integrados à branch. Não publicar main. Próximo: acabamento artístico modular R3 e validação visual com câmera do jogo, mantendo menu vertical no móvel e horizontal no desktop.


### Checkpoint 05.2 — Salão Real R3, acabamento panorâmico modular (02/12/2026)
- Candidato artístico real derivado da panorâmica R3 e das pinturas individuais do Quarto Real e Guarda-roupa: 9 fachadas independentes RGBA, 4 camadas gráficas revisadas (parede, arquitetura superior, colunas e tapete azul/dourado). 13 WebP atualizados; foreground original mantido. O contrato de 14 entradas, largura lógica 3929, altura 360, apoio Y=300, ações, âncoras, raios e dimensões permanece idêntico ao candidato compacto. As cinco famílias de portais abertos/bloqueados e todos os efeitos originais foram preservados byte a byte.
- Layout e manifesto atualizados; 72 assets do manifesto decodificados e verificados por SHA-256/dimensões. Candidato usa recortes e recomposição da arte R3 existente, não novas pinturas independentes de cada módulo; pequenos recortes/uniões de arquitetura ainda sujeitos à aprovação visual. Não alterar a geometria sem necessidade.
- Prévia autônoma `principe-v11-salao-r3-navegavel.html` usa o renderizador real, atlas Real Sapo e NPCs, inicia na Loja Real somente para inspeção (não altera spawn de produção ou saves). QA isolado Chromium 390×844 e 1280×720: 12 verificações aprovadas, incluindo movimento teclado/botão, salto, interação contextual, retorno preservando posição, formatos vertical/amplo e ausência de erros. Capturas `salao-real-r3-mobile.png`, `salao-real-r3-desktop.png`, `salao-real-r3-panoramica.jpg` (7858×720), vídeo vertical `salao-real-r3-vertical.mp4`. Não equivale a QA da branch completa nem de iPhone físico.
- Pacote `principe-v11-05.2-salao-r3-candidato.zip`: 80 entradas, 19.438.651 bytes, SHA-256 `1d696b2337fbe27e7ba61c29d772371c42877ca1d9d632eb48ce063589a83b1c`; contém a pasta hall, manifesto, QA, prévia e instruções. Binários não enviados ao GitHub; preservar original e importar em cópia de desenvolvimento após aprovação.
- Retomada: obter aprovação visual do Salão R3 na câmera do jogo, corrigir eventuais emendas/escala, integrar o pacote em desenvolvimento e continuar os ambientes internos um por vez (Cinema Real após o Quarto Real, preservar Galeria dos Reinos). A etapa 05.2 ainda parcial. Mobile/torres verticais; desktop amplo apenas no hub. Não publicar main.


### Checkpoint 05.2 — Salão Real R4 contínuo (02/12/2026)
- Correções solicitadas: retirar corrimão do primeiro plano, eliminar a emenda sombreada teto/parede, refinar encaixe das portas. Candidato R4 com pintura contínua 7858×720, geometria 3929×360 e apoio Y=300, 14 ações/centros/raios originais. Piso inferior reconstruído a partir de textura limpa. Nove fachadas estáticas na superfície arquitetônica contínua; seus arquivos de entrada e quatro registros adicionais de camada são transparentes para evitar recortes e duplicação. Não equivale a cinco planos visuais com parallax independente.
- Cinco famílias de portais mantêm estados abertos/fechados e efeitos, agora recortados à abertura real de cada moldura. Commit 493ede3 atualiza renderer com camada não repetida, recorte de textura pela câmera e clipping do efeito opcional de portal. Sintaxe válida, sem alterar torres, movimento ou saves.
- Pacote candidato: `principe-v11-05.2-salao-r4-candidato.zip`, 85 entradas, 23.690.146 bytes, SHA-256 `ee93c22865e160da1d8353c11858360f4038d426061e980825c357d5c5d8759a`; biblioteca file_00000000d4e8820eb1240b0cef777d5a. 72 imagens decodificadas e hashes conferidos; CRC ZIP íntegro. Inclui pasta hall, patch, manifestos, QA, HTML e capturas. Binários não enviados à branch.
- QA Chromium isolado: 12/12, incluindo percurso completo, retorno à esquerda, salto, viewport vertical/desktop, portal Areias bloqueado, desbloqueio em modo de inspeção, transição e retorno na mesma posição; nenhum erro JS. Vídeo 390×694, 18,5 s, capturado do renderer. `principe-v11-salao-r4-navegavel.html`, `salao-real-r4-vertical.mp4`, `salao-real-r4-panoramica.jpg`. Não equivale à validação completa da branch ou iPhone físico.
- Retomada: aprovação estética R4 pelo usuário, conferência de nitidez da arte ampliada em dispositivo real e integração dos binários somente na branch de desenvolvimento. Não voltar ao R3 com emendas nem recolocar o corrimão; manter mobile/torres verticais e hub amplo desktop. Depois seguir Cinema Real. Não publicar main.

### Integração Salão R4, Quarto R3 e NPCs na branch DEV

- **Salão Real R4 integrado:** 72 WebPs e layout verificados por SHA-256, com 14 entradas, sem corrimão e arquitetura contínua. Geometria 3929×360 e apoio em Y=300 preservados. A branch de desenvolvimento usa o renderer modular; mantém fallback legado quando os assets estão indisponíveis.
- **Quarto Real R3 integrado ao perfil:** a arte usa três planos registrados, sem parallax independente. Trono em destaque, edição de nome, título, desempenho e retorno ao mesmo ponto do Salão preservados. Galeria dos Reinos e saves não foram alterados.
- **05.3, NPCs do Salão integrados:** Comerciante Real e Guarda Real com dois atlas 512×256, oito quadros por personagem e âncora [64,116]. Exibição dos dois confirmada em movimento no renderer real. Não significa que NPCs extras estejam em produção.
- **QA automatizado da entrada real:** Edge/Chromium 1280×720 e 390×844 emulados; Salão amplo somente no desktop, mobile vertical, 14 entradas expostas, caminhada/contexto do Quarto, gravação e reabertura do perfil, retorno à posição, NPCs e nenhum erro JS ou asset do Salão, Quarto ou NPC faltando. Reproduzir com `node tools/test-castle-runtime.cjs` (Playwright Core instalado; `BROWSER_EXECUTABLE` opcional).
- O exportador da branch passou a levar a arte em uso (Salão, ambientes integrados, dois atlas de NPC e 20 trajes de lançamento), sem copiar os candidatos históricos. QA visual em dispositivo físico não feito. **05.2 segue parcial:** próximo ambiente Cinema Real, e depois os demais, um a um. Sem publicação em main.

### 05.2 Cinema Real R3 integrado em desenvolvimento

- Sala integrada à Biblioteca de Histórias a partir da composição R3 mais recente: três planos WebP sem perda de 1280×720, com palco central desobstruído. Composição alinhada pixel a pixel com a arte de referência escalada; deslocamento diagnóstico mostrou emendas, então não foi ativado parallax separado.
- Validação no jogo por teclado: entrada pelo Salão, imagem carregada, alternância Campanha/Crônicas, filme inicial liberado e os demais bloqueados sem progresso, abertura/pular filme e retorno à mesma posição no Salão. Quarto R3, Galeria dos Reinos, narrativa e saves preservados.
- Os oito ambientes antigos rejeitados não foram reaproveitados como arte final. Restam os interiores ainda sem revisão no motor, mais aprovação estética/dispositivo físico.

### 05.4/05.5 Piloto gráfico da Torre 1-1 integrado em desenvolvimento

- Candidato da Torre dos Guardas: três WebP 768×1364 e atlas 960×64, de 12 arquivos verificados da Fase 03 R1. Cenário decorativo em parallax limitado com margem, sem a faixa visível que o loop criava; plataformas continuam na frente do cenário e batem com os colisores.
- Edge no fluxo real (Salão, filme, Torre 1-1, salto e retorno): desktop, mobile emulado e ausência de asset simulada passaram. Os mesmos 44 colisores e meta foram preservados nos três casos; filme, treinamento e demais torres não recebem essa arte. Sem erros de JS ou falhas imprevistas de assets.
- 05.4 e 05.5 seguem parciais: falta revisar as 14 outras torres, seus biomas e a leitura em dispositivo físico. Reproduzir com `node tools/test-realm-pilot.cjs` (Playwright Core instalado; `BROWSER_EXECUTABLE` opcional).

### 05.2 Guarda-roupa Real e Salão de conquistas R3

- Dois ambientes integrados em linha própria, três planos lossless alinhados de 1280×720 cada. Imagens verificadas contra as referências individuais, sem alterar a Galeria dos Reinos, Quarto ou Cinema.
- Edge desktop e mobile emulado validaram arte e três decodificações por ambiente, abas Heróis/Trajes/Conquistas e Selos/Medalhas, retorno ao Salão e ausência de erros de JavaScript ou imagens faltando. Arte é decorativa, sem mudar posse, conquistas ou desbloqueios.
- Revisão estética em dispositivo físico segue pendente. Próximos: Treinamento, Infinita, Minijogos, Recompensas e Ajustes. QA repetível em `tools/test-room-art-runtime.cjs`.

### 05.2 Demais interiores do Salão integrados em DEV

- Treinamento, Torre Infinita, Minijogos e Recompensas Diárias reaproveitam as composições individuais R3 do projeto, não os cenários R2 rejeitados. Configurações tem uma arte nova exclusiva. São cinco interiores decorativos, com três planos WebP sem perda alinhados, 1280×720. A Galeria dos Reinos mantém a versão já aprovada.
- Teste pelo jogo real em Edge desktop e mobile emulado: abertura e retorno dos cinco ambientes e dos dois do bloco anterior, controles principais presentes, imagens decodificadas, 0 erros e 0 assets ausentes. A pintura de portal de Infinita não substitui a interface ou regras de desbloqueio.
- A integração dos interiores mapeados está pronta na branch DEV; ainda não se declara aprovação artística final, parallax independente ou verificação em iPhone/Android físico.

### 05.6/05.7 Piloto de inimigos e chefão do Castelo

- Importadas quatro famílias verificadas: guarda, arqueiro, mago e Guardião Real, com atlas e quadros registrados. O adaptador de arte só funciona em torres numeradas do Castelo; conserva colisão, estados, cenas, treino e Infinita. Arqueiro e mago do Castelo continuam dormentes conforme o projeto original; não foram acrescentados aos encontros.
- Edge desktop/mobile 1-1: nove guardas idênticos no fluxo real e no fallback por asset ausente; nenhuma magia/flecha nova e zero exceções. 1-3: inspeção do motor com câmera de teste confirmou Guardião desenhado e 3 HP preservados, sem jogar a luta até o final. Quatro atlas/32 quadros validados e fallback inspecionado em canvas.
- 05.6/05.7 continuam parciais: outros biomas e combate completo continuam por validar.

### 05.4/05.5 Cenários e pisos das 15 torres numeradas

- 45 fundos distintos, cinco atlas de plataforma por bioma e recursos auxiliares: 110 arquivos do pacote Fase 03 R1 verificados byte a byte. Carregamento apenas da torre numerada em jogo (cache limitado); fundos decorativos em parallax limitado e sem repetir bordas. Cinematográficas, treino, fases personalizadas e Infinita preservados.
- Edge 390×844 emulado: 15/15 entradas e saltos por toque, seus WebPs e atlas específicos, viewport de jogo vertical e ausência de JS/404. Capturas das 15 aberturas revisadas visualmente. Piloto 1-1 revalidado também no desktop e com fallback simulado.
- Auditoria de rotas 15 torres × 5 personagens: 75 combinações e 2.180 trechos, sem erros ou divergência contra referência do pacote; a arte não mudou plataformas, colisão ou meta. Não equivale a completar manualmente as 15 torres ou verificar hardware físico.

### 05.12 Torre Infinita: validação de rodadas e recordes

- Fluxo de campanha separado validado de ponta a ponta em Edge desktop e mobile emulado: escolher Sapo/Real, entrar com um coração, saltar, pausar, retomar, encerrar e reabrir com ranking e recorde persistidos. Sem contaminar moedas, torres, selos, trajes ou progresso da campanha.
- Geração avaliada separadamente em 10.000 plataformas (2.000 por cada forma de lançamento), todos os cinco biomas e limites de salto/largura. Marcos pagam só uma vez por personagem. Construção das torres numeradas e novos inimigos não interferem na Infinita.
- Sem arte exclusiva de percurso no pacote; o interior da entrada já foi integrado e não muda as regras. Alturas extremas e aparelhos físicos ainda requerem ensaio manual.

### 05.8/05.9 Pilotos de efeito de coleta e ícones

- A coleta mantém seu som, incremento, missão e partículas existentes; adiciona no máximo um anel dourado por vez quando o asset está carregado e movimento reduzido está desativado. Em 404/visual reduzido fica o efeito antigo. Teste da colisão real de moeda resultou em 1 moeda, 1 item no mapa e 1 coração nos três cenários, com anel somente em modo normal.
- Dois SVGs verificados (Ajustes e Voltar) foram ligados às ações existentes com alt vazio e rótulo de botão preservado. Carregamento malsucedido mantém ícone antigo, teclado e toque. Teste desktop/mobile reaprovou as sete telas e teclado do fallback. Sem substituir protótipos, atingir ações globais ou alterar economia.
- Os demais efeitos e a substituição ampla de UI não foram promovidos: cinco atlas R1 apresentam a mesma silhueta só recolorida; as 20 telas de protótipo são demonstradores com dados fictícios.

### 05.6/05.7 Inimigos e chefões: expansão revisada

- Novos atlas verificados e integrados nos Reinos das Areias e da Floresta, além do Castelo já integrado. Celestial e Sombras mantêm o visual próprio que o jogo já usava: os candidatos alteravam silhuetas e sinais de ataque e não foram promovidos.
- Testes controlados no motor em desktop e mobile emulado: assinaturas de surgimento nas 15 torres preservadas; quatro arqueiros efetivamente dispararam; quatro chefes mágicos carregaram e dispararam; HP 3/4/5/5/6 dos cinco chefes preservados. Frames de preparo/disparo de Areias e Floresta agora seguem os eventos reais. Sem JS/404 dos pacotes.
- Mantém colisão/dano/física originais. Separação visual dos rótulos do portal e chefão em auditoria seguinte. Combate manual completo até vencer todos e teste em celulares físicos seguem como validação de lançamento.

### 05.10/05.11/05.13: cinematográficas canônicas e legibilidade dos chefes

- Em Edge desktop e mobile emulado, o prólogo canônico renderizou os dois humanos pelo rig no Canvas. As quatro imagens canônicas decodificaram. O WAV real de Afonso, produzido no HeyGen, carregou por HTTP 206 e reproduziu; a pausa e a preferência ON/OFF funcionaram. Abrir um save na torre seguinte exibiu “Uma nova pista” e Pular prosseguiu para a torre certa. Teste reproduzível em `tools/test-cinema-canonical-v110.cjs`.
- Essa conferência não valida novas atuações ou a voz de todas as 15 fases. O mapa de trechos de Afonso termina em forestEnd. As crônicas alternativas ainda não têm filmes naturais aprovados e o jogo não usa fallback narrativo incompatível nem áudio eSpeak.
- Os rótulos do portal e do chefe passavam muito perto quando ocupavam a mesma plataforma. O rótulo do portal foi elevado somente enquanto o chefe está vivo no objetivo. Os cinco chefes mostraram 32 px lógicos de separação em desktop e mobile, com HP/ataques preservados e sem falhas.
- Não publicar: falta validação em dispositivos físicos e campanha manual de ponta a ponta. O checklist do início resume o estado atual.

### 04.8/04.9: saves, Modo Livre, 20 trajes e tela cheia

- Migração validada em save de teste v12 para v16: 321 moedas, saldo 34 gemas, recorde 68%, tempos, fragmentos, seleções e propriedade de trajes preservados; backup original byte a byte e reload estável. A campanha bloqueia Modo Livre antes de concluir, libera cinco formas depois e não aceita traje não adquirido. Replay com Raposa Dourada manteve o progresso e a seleção da campanha intactos.
- Os 20 atlas carregaram. Cinco estados de cada um (100 poses controladas no Canvas) passaram; salto testado via teclado e toque. Tela cheia nativa em Edge desktop manteve o Salão amplo e a torre vertical; no mobile emulado, guia de atalho abriu e a torre permaneceu vertical. Não confirma instalação ou iOS/Safari físico.
- Verificações defensivas em estado isolado: conclusão repetida não adiciona vitória; domínio, diário e semanal não creditam a mesma recompensa duas vezes. Nenhuma escrita em save real de Ari.
- Reproduzir com `tools/test-progress-release-v110.cjs`. Pendências de lançamento: efeitos/UI adicionais aprovados, crônicas e locuções faltantes, campanha manual, Safari/iOS e Android em hardware, desempenho e áudio real.

### 05.8 Retorno de checkpoint e impacto

- O choque agora usa duas marcas angulares discretas; o retorno com coração restante usa três brilhos ascendentes. São silhuetas diferentes, não o mesmo atlas recolorido; som, partículas, dano e checkpoint existentes permanecem.
- Edge percorreu colisão real em fixture isolada: 2 corações antes, 1 perdido, 1 restante, 1 moeda preservada; a mesma configuração passou em modo normal, movimento reduzido e atlas de coleta ausente. As duas animações desaparecem com movimento reduzido.
- O efeito de portal R4 e a cerimônia de desbloqueio já existente não foram substituídos.

### 05.9 Configurações por toque e teclado

- Botões de navegação e preferências agora têm alvo de 44 px. Configurações usa rótulos Ligado/Desligado, estado acessível e mantém o foco no mesmo controle após ativar. Preservados ícones validados e fallback.
- Edge desktop e mobile emulado 360×800: sete salas revalidadas; testadas as três preferências com tecla Espaço e toque, retorno, foco, tamanhos dos alvos e fallback 404 nos ícones. Sem alteração de bônus, save ou progressão.

### 04.7/04.10/05.13 Encerramento canônico e regressão da campanha

- “A promessa dos dois” estava sendo pulado ao sair da Floresta 3-3. Agora o final da Floresta toca antes do capítulo Celestial; o final do Reino das Sombras grava seu registro antes do epílogo. Cada filme fica marcado uma vez, sem novo crédito ou desbloqueio no encerramento.
- Em duas sessões novas (Edge desktop e mobile emulado), 15/15 primeiras plataformas por controles reais, 15 vitórias por contexto, 23 colisões de pisada em chefes por contexto, portais bloqueados enquanto chefe vivo, 15 filmes de entrada, cinco formas certas, finais e Modo Livre validados. O teste reposiciona o herói nos trechos finais com instrumentação exclusiva do servidor de teste; não força vitória, HP ou save, mas não equivale a escalar todas as torres continuamente à mão.
- Teste: `tools/test-campaign-endtoend-v110.cjs`. iPhone/Safari, Android físico e publicação continuam fora deste bloco.

### 05.11 Fontes de narração exatas para crônicas

- O registro exige correspondência de personagem, traje, índice da torre e evento no identificador do filme. A biblioteca não lista material de formas/trajes inacessíveis. Um registro sem filme não toca nada.
- O player aceita uma faixa local aprovada de uma crônica quando o nome da mídia e os intervalos combinam com aquele filme. Faixa ausente, rascunho ou caminho incorreto resulta em legendas, não em áudio de outra história. A faixa canônica existente continua separada.
- Testado em fixture de contrato, que não instala mídias alternativas, e playback real do Afonso em Edge desktop e mobile emulado. O pacote possui 20 crônicas candidatas, 300 entradas e 20 fins; não foram encontrados masters de voz natural final. Primeiro piloto editorial: “O mapa perdido”, Sapo Aventureiro, na entrada da Torre 1-1. A voz-guia eSpeak não foi publicada.

### 05.11 Prévia separada: O mapa perdido

- Animatic silencioso da primeira crônica de Sapo Aventureiro, 11,245 s em 9:16. Usa o atlas oficial, arte do Salão R4 e o mapa como ação visível, com as três legendas do roteiro provisório original. Passou reprodução, pausa, reinício e enquadramento no Edge desktop e mobile emulado. Não fica acessível no jogo.
- Para revisão local, abra `tools/preview-chronicle-sapo-aventureiro.html` usando um servidor HTTP da raiz do checkout. O preview é separado do exportador do jogo.
- Para entrar no catálogo: validar narrativa e atuação, gravar a locução natural do texto correto e sincronizar por trecho. Registrar somente `chronicle:sapo:aventureiro:0:enter` (Torre 1-1) e incluir sua própria faixa, sem reaproveitar áudio canônico incompatível. As outras 19 crônicas e as vozes não foram consideradas entregues.

### Navegação e controles: replay e retorno de foco

- Corrigido o disparo de efeitos, música e tela cheia ao digitar M, N ou F no nome do perfil. Atalhos do jogo não engolem teclas de campos editáveis nem do diálogo de instalação.
- Como jogar retorna às Configurações (botão ou Esc); o foco volta ao controle de origem. Esc em traje volta para a forma anterior, depois aos detalhes e à torre no mapa. A navegação por setas preserva foco utilizável quando a aba anterior fica inerte.
- Edge desktop: save de teste avançado na torre 2-2; o replay de 1-2 mostrou o filme canônico correto, iniciou como Sapo e reiniciou na mesma torre sem mover o ponteiro da campanha nem alterar tempos, fragmentos ou saldo. Modo Livre manteve a seleção original ao retornar.
- Edge com toque emulado: tocar no campo com botões ligados não saltou; o comando Pular funcionou; desligar os botões pela pausa reativou o salto por gesto. Sem erros JavaScript no fluxo. Teste reproduzível: `tools/test-menu-replay-v110.cjs`. Não equivale a teste em iPhone/Android físico.

### 04.4/04.9: ascensão contínua a partir do save novo

- Edge desktop: Castelo e Areias completos na ordem 1-1 a 2-3 no mesmo save limpo, 26 tentativas registradas, 7 pisões reais nos dois chefes (3 + 4); ambos os reinos constam como concluídos. Os testes repetidos com configuração padrão completaram as 3 torres do Castelo.
- A subida usou os eventos do mesmo teclado do jogo e o atualizador de física de 120 Hz; o controlador leu estado, mas não modificou posição, HP, invulnerabilidade, plataformas, resultado, nem save. Medição de altura, pousos, dano e derrota por tentativa. Isso não é jogada humana nem cobre automaticamente as outras nove torres.
- Em configuração móvel com CDP de toque, sem usar a instrumentação da ascensão, salto com deslize e arraste percorreu base → p0 → p1 → p2 (zero dano); toque curto também saltou.
- Harness `tools/test-campaign-continuous-v110.cjs`: padrão valida três torres; `QA_CONTINUOUS_TOWERS=6` e `QA_CONTINUOUS_ATTEMPTS=10` reproduzem a execução ampliada; `QA_CONTINUOUS_TOUCH_SAMPLE=1` exercita gestos reais em Edge com emulação. Com `QA_SCREENSHOT_DIR`, grava JSON/PNG etiquetáveis com `QA_CONTINUOUS_TAG`. Se o controlador não terminar o total solicitado, retorna 2 e conserva o relatório. Falha do controlador por contato com inimigo não prova uma rota inalcançável.

### 04.4: campanha completa em ascensão contínua, sem reposicionamento

- Nova passagem desde save limpo: **15/15 torres**, cinco reinos na ordem, 38 tentativas, 23 pisões nos cinco chefes e 378 pousos nas vitórias. Tempo de jogo somado das 15 vitórias: 516,33 s. As tentativas registraram 46 eventos de dano; a 5-3 venceu na sexta tentativa, com seis pisões e duas perdas de coração. Nenhuma lacuna impeditiva no percurso canônico executado.
- Reproduzir no Edge: `QA_CONTINUOUS_TOWERS=15` e `QA_CONTINUOUS_ATTEMPTS=10` com `tools/test-campaign-continuous-v110.cjs`, opcionalmente definir `QA_SCREENSHOT_DIR` e etiqueta `campaign-extended`. Relatório JSON dessa execução, SHA-256 `b60940f4626a685fcbb012fb822e349972e0f8ad2ac9f860af5525048acae39b`.
- Este ensaio percorre continuamente por eventos de teclado do motor e passos a 120 Hz acelerados, não é jogada humana nem teste de campanha completa por toque, Safari/iPhone ou Android físico. A matriz analítica e o teste de checkpoints anteriores continuam complementares, não substituem homologação.

### 04.8/04.9: transferência de progresso no diálogo do atalho

- Corrigido o problema em que o botão “Instalar / transferir progresso” das Configurações era renomeado para “Criar atalho” ao entrar em tela cheia; rótulo contextual agora muda apenas no botão de atalho do Salão.
- Teste Edge: dois perfis efêmeros e independentes (desktop e emulação Android). Exportação e restauração pelo diálogo real; código de outro jogo rejeitado; cancelamento manteve progresso e ranking; confirmação preservou bytes exatos de ambos os saves anteriores e restaurou moedas, gemas, campanha, trajes, Modo Livre, perfil, filmes, marcos e dois registros da Infinita. Recarregamento preservou o resultado.
- Manifesto em modo standalone, registro e controle do service worker em loopback, ícones 192/512 decodificados e nenhum armazenamento de Cache API (este jogo exige conexão). `tools/test-pwa-transfer-v110.cjs`. Instalação real e Safari/iOS ainda dependem de aparelho físico.

### 04.5: magos comuns com lançamento de magia

- Os 24 magos comuns já existentes em 12 torres podem lançar uma esfera menor, com indicador `!` e brilho por 0,72 s, direção fixada no aviso, alcance limitado e intervalo de pelo menos 3,8 s. Nunca há duas cargas/esferas comuns simultâneas. A habilidade respeita distância, altura, visibilidade e invulnerabilidade; o retorno a um checkpoint cancela efeitos ativos.
- Teste específico no Edge desktop: sem disparo à distância; aviso precede a magia; um acerto causa exatamente uma perda de coração e retorno à base com o projétil limpo. Desvio por teclado em Areias 2-1 e por toque emulado em Floresta 3-1. Esferas de raio 8 px; 108 e 111 px/s observados. Teste `tools/test-ordinary-mage-v110.cjs`. A regressão separada `tools/test-enemy-campaign.cjs` confirmou quatro arqueiros e cinco chefes originais (HP 3/4/5/5/6, sem mudança nos ataques existentes).
- Campanha contínua pós-ajuste, desde o início: **15/15** em 41 tentativas, cinco reinos, 23 pisões nos chefes e 384 pousos nas vitórias. O relatório contabiliza três perdas de coração por esfera comum, sete por flecha e 46 por contato nas 41 tentativas, confirmando que as novas esferas podem atingir no percurso real sem bloquear a campanha. SHA-256 do JSON: `8d9389b5c88f610981e391d21b7df7b1d05444526c5a2830916dbf763aaf6a5c`. Não equivale a homologação mobile em aparelho físico.

### 04.5 / 04.8: economia pós-campanha, domínio e loja

- O painel informa explicitamente que desafios contam vitórias no Modo Livre, mostra carteira/recibo e separa renovação diária à meia-noite local, renovação semanal na segunda e domínio sem perder corações. Combinações inválidas do save local não entram no placar de domínio ou no semanal. Dourado é gratuito; Lunar continua em 1.000 gemas por personagem. Não foram alteradas taxas, prazos ou requisitos experimentais.
- Edge desktop e viewport móvel com toque: Dourado não cobra e exige o limite 4/5 correto; Lunar fica bloqueado com 9/10, sem Dourado, antes do fim da história ou com 999 gemas; com 1.000 paga exatamente uma vez. Traje escolhido, saldo e demais personagens permanecem corretos no reload. Desafios pagam 20/100 uma vez, dão recibos e mantêm os botões desabilitados no reload.
- Duas vitórias reais no portal 1-1 em Modo Livre com Raposa, partidas perto do portal por fixture exclusiva de teste: somente a primeira gerou +10 do domínio e registrou a quinta combinação semanal; Dourado desbloqueado sem cobrança. A segunda não acumulou novamente. `tools/test-economy-ui-v110.cjs`.
- A suíte `tools/test-economy-rules-v110.cjs`, agora também no CI do ZIP exportado, cobre viradas do calendário, duplicação, chaves canônicas e marcos por personagem. Uma simulação de 10 torres sem perder corações + desafios diários e cinco combinações semanais alcança 1.000 no 26º dia, partindo sem gemas; é cenário de teste, não previsão de ritmo ou aprovação dos valores.

### 04.2/04.7: recuperar fragmentos da História após zerar

- A torre concluída oferece “Jogar no Modo Livre” e “Rejogar história”. A História usa a forma original com o traje Real e o filme canônico da torre e continua na trilha canônica. O Modo Livre mantém escolha, traje e seus próprios desafios. O resultado identifica qual coleção é afetada.
- Edge desktop: três vitórias reais por colisão no portal, com aproximação de checkpoint e nove coletas; Raposa no Modo Livre ganhou domínio sem mexer no recorde de fragmentos canônicos; Sapo Real na História mostrou `prologue`, permitiu recuperar os três fragmentos apenas uma vez, não somou recompensa de Modo Livre e avançou para o filme `bridge0` e torre 1-2 sem seletor. Rota antes inexistente reproduzida; reload e save separados verificados. `tools/test-postcampaign-story-replay-v110.cjs`.
- Campanha inicial revisitada em QA de segmentos no Edge desktop e móvel emulado: 30 primeiros saltos, 30 fins de fase e 46 pisões, 15 filmes de entrada por contexto e dois epílogos sem regressão. Não foi um novo percurso contínuo integral por toque.

### 04.7 / 04.9: sincronização, pausa e voz canônica no build

- Antes, suspender a renderização com a aba oculta deixava imagem/legenda no começo do prólogo e o áudio antigo seguir de 0,36 a 6,28 s, já na fala seguinte. O filme agora pausa imagem, legenda, trilha e voz ao ocultar a aba e retoma somente em Continuar; a faixa também obedece ao fim do trecho pelo relógio do áudio, mesmo sem novos quadros. Religá-la durante a pausa não fica em “Carregando”.
- A fala **já existente de Afonso**, referenciada em `narration-source-v07.json`, foi convertida sem alterar os tempos de edição: MP3 mono, 24 kHz, 64 kbps, 1.150.464 bytes, 143,808 s no Edge, arquivo `assets/v1.1/cinema/narration-pt-br.mp3`, SHA-256 `1fb2e23650830258e2f4e0a4741f3a6b83f457482c3f4e779f5cf7ab83ba43b2`. O ZIP inclui o áudio; reprodução não depende de acessar o host externo. O jogo no navegador continua precisando de conexão com seu próprio site.
- Edge desktop e móvel emulado confirmaram áudio real da mesma origem (HTTP 206), pausa, preferência de voz, retorno à fase e corte em aproximadamente 5,41 s com a renderização suspensa. O Enter no Acesso rápido abre o menu em vez de acionar o portal embaixo do foco. Confirmado seek real na voz de `forestEnd` e Celestial continua apenas com legendas, inclusive após alternar a voz pausado. Testes `tools/test-cinema-canonical-v110.cjs` e `tools/test-chronicle-voice-contract.cjs`. A exportação roda o contrato em cima do ZIP montado; locuções inéditas/card de crônicas ainda não integradas nem verificadas em iPhone/Android físicos.

### 04.9: rotação e persistência no WebKit móvel emulado

- WebKit 27.2 no Windows, perfil iPhone 15 com toque emulado. Ao trocar de 393×659 para 659×393, o primeiro layout podia manter a torre de 657 px e esconder Pular abaixo da tela. A altura agora respeita o viewport corrente, mesmo se o viewport visual entregar a medida anterior durante a rotação, preservando recuos do aparelho.
- Confirmados eventos com `pointerType=touch`: toque curto pula; a área vazia não pula no modo Botões; Pular funciona. Em seis mudanças de orientação no runtime exportado, a torre ficou vertical e o botão visível (391 px de altura e Pular no pixel 380 em viewport de 659×393; 657 e 646 em 393×659). Guia iOS abre sem forçar fullscreen, service worker controla origem loopback e manifesto é standalone; nenhuma instalação física foi presumida.
- WebKit executou narração local de 1-2 com HTTP 206 e tempo correto de 29,8 s; ocultar pausou a faixa e não retomou sem Continuar. Exportação/importação em dois perfis descartáveis preservou backup byte a byte, moedas, perfil e ranking após reload. `tools/test-mobile-webkit-v110.cjs`, roteiro de validação real em `tools/QA-MOBILE-V1.1.md`. Safari/iPhone físico e Chrome/Android físico continuam pendentes.

### 06: publicação autorizada V1.1 no endereço oficial (03/12/2026 UTC)

- GitHub Pages publica a branch `main`. Release de runtime `1bd492557811bbda7d325bd5434f08243f593a43`, publicado como commit único `fbef8c222b4db847ff4c64c1fbfd8d68107d54f4`, sem juntar a branch de produção de artes/rascunhos. [Deploy confirmado](https://github.com/oarisoares/principe-encantado/actions/runs/47008773557) · [Jogo](https://oarisoares.github.io/principe-encantado/).
- Mesma origem e chave do save. Antes de publicar, dois perfis descartáveis migraram de código exatamente `ad444478` (v15) para a candidata v16 na mesma origem: campanha parcial e concluída, saldo, recordes, trajes, missões, bônus, histórico, ranking e backup anterior sem diferença de bytes. Nenhum save pessoal utilizado.
- Online, dois contextos descartáveis em Edge e WebKit perfil iPhone confirmaram marcador do SHA original, 15 torres, 14 entradas no salão, entrada na 1-1, áudio Afonso de mesma origem (143,808 s) e salto por teclado/toque, sem erros ou recursos ausentes. A verificação de instalação em aparelhos físicos e as novas crônicas/locuções continuam pendentes.
- Rollback de código preparado: tag remota `pages-before-v1.1-20261203` → `ad444478dc3707d67d998202e2256079c5452b50`. Se autorizado e necessário, reverter o commit de publicação sem force push e verificar no Pages. Nunca apagar nem substituir saves automaticamente. Esta publicação não autoriza próximas promoções automáticas.


### Atualização geral — 03/12/2026: produção posterior à publicação inicial

Verificação documental do GitHub nesta rodada (nenhum teste de jogo novo executado). Main em `f7235ea`, deploy Pages `47100073583` confirmado. Oito commits desde `fbef8c2`:

| Commit main | Alteração registrada |
| --- | --- |
| a7fca71 | Hotfix visual inimigos/plataformas (40 poses e 25 casos conforme mensagem). |
| 5541298 | Carregamento de torre sem flash de arte legada, fallback limitado. |
| 3dd5163 | Seta contextual do Salão e melhorias de lançamento de magia comum. |
| 6c8da04 | Limpeza de quatro atlas da Floresta. |
| eec2783 | Guardas caem quando plataformas frágeis cedem. |
| a86efdd | Coração da Sorte raro e restrito à tentativa, sem mudar save. |
| ece826d | Refresh visual: atlas Celestial/Sombras (seis inimigos e dois chefes), 18 fundos das seis torres, oito placas de cinematográficas, splash retrato/desktop. |
| f7235ea | Salão R5 contínuo nas 14 entradas; layout main status R5_hall_14_entries, largura 3929 e ground 300. |

Confirmação por leitura de layout e módulos atuais em main; os relatórios anteriores continuam sendo a evidência de testes, não uma nova homologação do commit f7235ea. A arte canônica de capítulos IV/V é fundo de cena, não nova locução. A fase 05 permanece uma lista de revisão/fechamento: 05.1 encerrada; 05.2–05.12 iniciadas com integração total ou parcial conforme bloco; 05.13 QA parcial. Não regenerar nem reimportar 753 arquivos históricos indiscriminadamente: o exportador seleciona arte em uso e candidatos rejeitados não devem sobrescrever produção. Nenhuma alteração no jogo ou publicação feita nesta atualização documental.


### 06.1 — Auditoria do Salão Real: proteção do diálogo de instalação (03/12/2026)
- Revisão direta da produção f7235ea: layout R5_hall_14_entries, 14 ações, largura lógica 3929, altura 360, apoio 300, efeitos de portais independentes. DEV tem renderer anterior sem o novo desenho de moldura R5; não substituir a versão publicada com o renderer DEV inteiro.
- Defeitos reproduzidos no código exato da main via ensaio determinístico (DOM, Canvas, Image e RAF simulados): abrir diálogo de instalação durante movimento com direção pressionada permitia deslocamento adicional de 139,54 unidades em 35 quadros; abrir diálogo durante a transição permitia executar realmPortal:0 por trás do modal. 124/128 verificações passaram antes da correção; quatro falhas nos dois formatos.
- afc08b0: DEV bloqueia teclado, direção de toque, arraste, salto e ativação enquanto o diálogo está aberto, limpa comandos, congela deslocamento vertical/horizontal e cancela a transição pendente. Retorno exige nova ação, sem disparo residual. Não modifica saves, economia, combate, geometria ou assets.
- 02e5002: teste reproduzível `node tools/test-hall-modal-contract-v110.cjs` em checkout com layout e manifesto. 140/140 verificações na DEV corrigida e 140/140 no renderer main com a mesma correção aplicada apenas em memória, usando o layout e índice R5 de produção. Todos os 14 acessos em cada formato, ações, retorno, bloqueio, toque/cancelamento e reabertura. Sete scripts inline validados em sintaxe; referência de cache atualizada.
- **Limite de QA:** DNS do site publicado indisponível no container desta sessão; testes de contrato não são navegador real nem análise dos pixels R5. Não foi possível concluir homologação visual ou de aparelhos físicos. A main permanece em f7235ea; correção ainda não publicada. Antes de promover, portar somente o patch à base R5 vigente e executar QA real com fluxo de instalação, navegação e saves.
- Próximo: inspeção visual do R5 e testes reais em celular/desktop, ou revisão do fluxo de interiores enquanto não houver acesso. Contagem formal 13/34 inalterada; 06.1 parcial.


### 06.2 — Ambientes internos: carregamento conjunto de camadas (03/12/2026)
- Inventário da main: nove salas R3, 27/27 arquivos WebP encontrados na árvore Git, com tamanhos iguais aos declarados no manifesto. Galeria dos Reinos é a tela de mapa original, não uma décima sala R3. Quarto e Cinema usavam CSS próprio; as outras sete usavam room-art-v110.js. Não há aprovação de parallax independente.
- Diagnóstico do código: as três imagens eram declaradas separadamente como fundos CSS, sem aguardar o conjunto. Isso permitia a exibição de camadas incompletas em caso de atraso/falha. Não foi reproduzido visualmente em dispositivo nesta rodada.
- a27e4f3: unifica as nove salas no carregador, preservando os slots do Quarto e Cinema; espera as três imagens de 1280×720, mantém a ordem foreground/middle/background, evita duplicação de banners e ícones, ignora respostas tardias em telas removidas, reutiliza carregamentos bem-sucedidos e oculta a decoração se faltar uma camada ou houver timeout de 12 s. Uma nova visita tenta carregar novamente o recurso que falhou. Mapa, ações, saves e arte original não alterados.
- e6d90b9: `node tools/test-room-art-v110.cjs`. 78/78 verificações de contrato com DOM e eventos de imagens simulados: nove slots, 27 referências, ordem de carga, revisitas, falha, timeout, dimensão errada, ausência de callbacks obsoletos e preservação dos botões. 2133416: atualização do cache no index; sete scripts inline válidos. Teste repetido com os arquivos refetch da DEV, aprovado.
- Limites: presença/tamanho no Git não prova integridade de pixels ou hashes; navegação completa, persistência de saves e renderização em navegador físico não foram testadas nesta etapa. Não se trata de salas exploráveis novas: mantidos os banners de menu já existentes. Main conferida em `f7235ea`; nenhuma publicação nesta rodada. 06.2 parcial, 13/34 macroentregas encerradas. Próximo: revisar os 20 atlas de skins e a seleção das poses em movimento (06.3); homologação visual dos ambientes ainda pendente.


### 06.3 — Skins: apoio dos sprites e seleção das poses (03/12/2026)
- Inventário: 20/20 atlas e 20 retratos idle0 presentes na árvore da main. Conferidos os 20 manifestos individuais da DEV: 320 registros de poses (16 por conjunto), atlas 512×512 com células 128×128, âncora declarada [64,116], apoio 116 e limite inferior exclusivo 117 em todos os registros; ordem de poses e hash declarado de cada atlas coerentes com índice de lançamento. Não equivale a recalcular hashes dos binários ou inspecionar pixels. Os 320 registros são slots nos atlas, não 320 arquivos de frames publicados separadamente.
- 97d2c86: o renderer das torres antes posicionava os sprites de lançamento com .94 da altura em relação ao chão, enquanto o Salão usa 117/128. Corrigido o apoio visível para a convenção do Salão (diferença nominal de 1,66 unidade para célula desenhada com altura 64); preservados os offsets de arte legada e a API frame de coordenadas superiores esquerdas. A bruxa passa a usar as poses de lançamento/subida/ápice/queda conforme o estado físico, sem ciclo aéreo arbitrário. A coruja mantém as quatro fases e o overlay de batida de asas, agora com apoio coerente.
- 11ab836: animação de morte usa o novo método frameAtSupport para o traje efetivamente equipado; mantém fallback legado e atualiza referência de cache. Física, colisões, balanceamento, saves, atlas e equipamentos não alterados.
- f6320d2: teste reproduzível `node tools/test-release-pose-support-v110.cjs`, executado com renderer e wrapper da coruja reais e Image/Canvas simulados: 1462/1462 verificações passaram, incluindo as 16 poses em ambas as direções nos 20 conjuntos, escalas de morte, quatro fases da coruja, retratos e fallback. Sete scripts inline válidos; teste repetido nos arquivos recuperados da DEV.
- Limite: não houve captura do jogo, inspeção de pixels, teste de física/combate ou homologação humana nesta rodada. Os efeitos de ataque por pisão e a qualidade artística de cada pose em movimento permanecem pendentes de QA real. Main conferida em f7235ea; nenhuma publicação nesta rodada. 06.3 parcial, 13/34 macroentregas encerradas. Próximo: 06.4, revisar torres e combate com foco nas regressões de guardas, arqueiros, magos, chefões e plataformas frágeis, sem sobrescrever melhorias vigentes da main.


### 06.4 — Torres e combate: recuperação segura após impacto (03/12/2026)
- Auditoria atual dos módulos de campanha/rotas da DEV: 15 torres, cinco formas, 75 combinações, 2.180 verificações de rota, 204 apoios contabilizados entre combinações e zero erros do auditor geométrico. 99 posições de inimigos comuns, 45 fragmentos e chefões com HP 3/4/5/5/6 preservados. Geometria não equivale a completar as torres jogando.
- Defeito reproduzido com funções reais do motor em estado controlado: guarda cai de plataforma frágil e ocupa checkpoint salvo, tornando-o inseguro; recuperação com coração extra retornava à base mesmo havendo plataforma segura mais próxima abaixo do checkpoint. A correção seleciona a plataforma segura inferior mais próxima, conserva o offset quando checkpoint continua válido, atualiza checkpoint ao recuperar, mantém custo de um coração, imunidade de 1,8 s e limpeza de projéteis. Sem opção segura inferior, preserva fallback anterior (não garante segurança nesse caso). Não altera física, HP, dano, recompensas, geometria ou saves.
- 10bc78f: patch cirúrgico no index da DEV. Ensaio amplo desta rodada: 36/36 verificações da DEV corrigida e 36/36 da mesma correção sobre cópia da main em memória (funções step/control/colisões e recuperação reais; estados controlados; UI e áudio simulados). Pisões e contato lateral, HP/cooldown de chefão, arqueiros horizontais e com mira, magos comuns e chefes nos dois sentidos, queda de guarda, impacto fatal em pedra e amortecimento em musgo. 5a7327c: teste reproduzível `node tools/test-checkpoint-recovery-v110.cjs` com 9/9 verificações específicas de recuperação e queda; executado também na cópia candidata de produção. Sete scripts inline válidos.
- Limites: não houve nova campanha contínua em navegador, inspeção visual, balanceamento humano nem teste em dispositivos físicos. Nenhuma publicação ou alteração na main. 06.4 parcial e contagem formal 13/34 inalterada. Próximo: 06.5, interfaces, itens e efeitos, com foco em regressões concretas e preservação dos hotfixes de produção.
