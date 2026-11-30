# O Príncipe Encantado — A Jornada das Torres
## Checklist master V1.1 · 30/11/2026
Versão do código: V1.0.1 Beta. Etapa 02.5 em produção na branch do Codex; inventário auditado em 30/11/2026. Nenhum novo atlas integrado ao motor.
Legenda: [x] concluído no escopo indicado; [~] parcial; [ ] pendente. Arte conceitual não significa integração.

## 01 — Assets gráficos existentes (7/7 arte-base)
- [x] Conceito do Salão Real
- [x] Tileset de arquitetura
- [x] Portais dos cinco reinos
- [x] Efeitos de teletransporte
- [x] Seis personagens principais
- [x] Fichas dos 90 visuais de skins
- [x] UI Kit conceitual

## 02 — Refinamento técnico (5/6 concluídos no escopo técnico)
- [x] Separar sprites individuais: lote existente útil, 90 skins estáticas, 96 poses-base, 10 portais, 38 peças do castelo e 10 efeitos.
- [x] Corrigir transparências do lote exportado; conferência visual e verificação de alfa.
- [x] Padronizar escala e ancoragem: skins 256×256 (128,244), poses 128×128 (64,116), portais 384×384 (192,368), efeitos 192×192.
- [x] Organizar atlas de animações (R2): 6 atlas 4×4, 96 slots, 90 poses de origem distintas no total. Ordem de 16 estados conferida com costumes-v083.js, escala uniforme por personagem, y=116 verificado em todos os frames. Seis GIFs de prévia local. Capa do sapo e coelho ajustada para violeta; bruxa com cabelo prateado e 6 slots reutilizados. Fidelidade artística final na adaptação das skins; teste no motor na etapa 04.
- [~] Preparar e revisar os atlas das skins selecionadas para a primeira versão; os 90 visuais e 70 candidatos anteriores permanecem arquivados para expansões. Ver ponto de retomada.
- [x] Otimizar PNG/WebP do lote: 257 WebP lossless, 22.507.954 bytes, todos decodificados com alfa. Otimização do carregamento fica na etapa 04.

## 03 — Novas artes (0/11)
- [ ] Fundos em parallax do salão
- [ ] Dez ambientes internos do castelo
- [ ] NPCs e suas animações
- [ ] Componentes definitivos da interface
- [ ] Telas individuais do jogo
- [ ] Tilesets dos cinco reinos
- [ ] Inimigos dos cinco reinos
- [ ] Cinco chefões
- [ ] Itens e recompensas
- [ ] Cenários cinematográficos
- [ ] Príncipe e princesa em forma humana

## 04 — Implementação e validação (0/10)
- [ ] Integrar novos gráficos ao salão
- [ ] Integrar personagens e skins
- [ ] Reformular interfaces
- [ ] Atualizar as 15 torres
- [ ] Refinar habilidades e combate
- [ ] Atualizar Torre Infinita
- [ ] Atualizar cinematográficas
- [ ] Testar saves existentes
- [ ] Testar no iOS, Android e PC
- [ ] Publicar e validar V1.1

## Economia de skins — proposta histórica (substituída pelo novo escopo; não implementar automaticamente)
Preservar todos os trajes já possuídos e os 15 IDs. Compra continua compartilhada entre formas e exclusivamente cosmética. Preços propostos para balanceamento, ainda não aplicados ao motor:
- Real: gratuito.
- Aventureiro: 180 moedas; Ninja: 450 moedas; Mago: 850 moedas.
- Gelado: 1.600 moedas OU 18 gemas; Dourado: 2.400 moedas OU 28 gemas; Rubi: 3.500 moedas OU 40 gemas; Esmeralda: 5.000 moedas OU 55 gemas.
- Lunar: 65 gemas; Solar: 95 gemas; Nebulosa: 150 gemas (exclusivas por gemas).
- Tesoureiro, Sentinela, Conquistador e Lenda: exclusivas de conquistas. Preservar recompensas já obtidas; revisar desafios novos e metas de 15 torres antes da publicação.
- Mostrar raridade, preço e opção de moeda na prévia; confirmar compra e descontar somente a moeda escolhida. Gemas obtidas por jogo, não dinheiro real. Balancear com 45 fragmentos únicos e 4 gemas por ciclo diário de sete dias; verificar tempo de obtenção. Não alterar física nem propriedade das skins.
 
## Ponto de retomada único — revisão de escopo da primeira versão (30/11/2026)

**Progresso master: 12/34 concluídos no escopo anterior; etapa 02.5 em andamento, replanejada para o lançamento inicial.** Código publicado V1.0.1 Beta. Trabalhar na branch `codex/v1.1-raposa-gelado`; não publicar nem integrar assets na main sem autorização. Esta seção substitui todas as instruções históricas de completar 90 conjuntos antes de lançar.

### Escopo confirmado pelo usuário

- Cinco personagens na primeira versão: Sapo, Coelho, Raposa, Coruja e Bruxa. Tatu e suas 15 skins ficam para expansão, sem bloquear a entrega inicial.
- Encerrar por agora a geração de skins da Bruxa: 10 candidatos técnicos no GitHub, Nebulosa preparada localmente e Tesoureira como arte-base local de 16 poses (último estado de dano ainda a revisar). Sentinela, Conquistadora e Lenda adiadas. Não considerar as duas artes locais como integradas.
- No máximo três skins nesta primeira versão por personagem. Interpretação proposta, a confirmar: visual original Real separado de até três trajes desbloqueáveis. Preservar os demais IDs, artes e referências para expansões; ocultá-los no catálogo do lançamento, não apagar arquivos.
- Primeira campanha: exclusivamente a forma da história em cada reino (1 Sapo, 2 Coelho, 3 Raposa, 4 Coruja, 5 Bruxa). Cada forma é desbloqueada ao chegar ao seu reino, mas não pode substituir a forma narrativa nas torres antes de zerar a campanha.
- Ao concluir as 15 torres da história pela primeira vez, desbloquear Modo Livre para refazer as fases com qualquer um dos cinco personagens e conceder a primeira skin do Sapo. A primeira skin de cada outro personagem exige concluir todas as fases com esse personagem. Contabilizar progressão por forma e torre, preservando os saves existentes.
- A antiga regra de compras compartilhadas entre formas e o catálogo completo deixam de ser a regra do lançamento. Novos critérios e valores serão definidos; preservar propriedade já conquistada e IDs antigos no save, mesmo que os trajes fiquem temporariamente ocultos.

### Proposta de catálogo inicial — ainda não aprovada

Real (visual padrão) + 01 Aventureiro (recompensa por conclusão), 02 Dourado (domínio e desafios), 03 Lunar (domínio avançado e 1.000 gemas por personagem, preço definido pelo usuário em 30/11/2026). Manter IDs técnicos atuais `real`, `aventureiro`, `dourado`, `lunar` (ordens de produção 01, 02, 06, 09; não renumerar os IDs existentes). A conferência de diretórios da branch localizou manifestos e pastas runtime para todas as 20 combinações dessa proposta (5 personagens × 4 visuais). Isso não substitui QA de pixels, inspeção de fidelidade ou teste no motor. Se o limite de três incluir o Real, reservar Lunar para expansão e reduzir a seleção inicial a 15 combinações.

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

- [ ] Confirmar quais três trajes entram no lançamento e suas condições de desbloqueio.
- [ ] Consolidar apenas os atlas selecionados (20 combinações/320 slots se Real + três trajes), escolher exportações runtime por manifesto e executar QA visual/técnico. Manter demais 70 combinações no backlog, sem obrigar sua conclusão.
- [ ] Continuar as artes do salão, ambientes, UI, cinco reinos, inimigos, chefes, itens e cinematográficas da etapa 03; planejar roteiros, assets e locuções da revelação pós-campanha e das crônicas alternativas por personagem e traje, respeitando a princesa-urso e o cânone narrativo. Tatu e skins extras não são bloqueios.
- [ ] Etapa 04: implementar progressão narrativa, Modo Livre pós-final, desbloqueios por forma, desafios e economia individual; integrar seleção e progresso das crônicas alternativas e Cinema Real; validar rotas de todas as formas nas 15 torres (especialmente Reino Celestial), saves legados, iOS/Android/PC. Só publicar com autorização.

**Próxima ação única: fechar o catálogo e as regras de progressão da primeira versão; depois auditar os atlas selecionados e avançar para a etapa 03.** Não gerar Tatu ou as três skins finais da Bruxa agora.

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
