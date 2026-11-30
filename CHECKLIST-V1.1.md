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
- [~] Adaptar as 15 skins às animações de cada personagem (68/90 conjuntos candidatos exportados, 66 manifestos localizados; ver ponto de retomada). Os 90 visuais estáticos foram preservados; produzir movimentos próprios por traje, completar as poses insuficientes da bruxa e revisar fidelidade entre Real e os movimentos. Começar pelo Sapo Real e Aventureiro, seguindo a ordem oficial dos 15 IDs; depois Coelho, Raposa, Coruja, Bruxa e Tatu. Não aprovar simples recoloração ou balanço de imagem estática.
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

## Economia de skins — ajuste solicitado (para implementação na etapa 04)
Preservar todos os trajes já possuídos e os 15 IDs. Compra continua compartilhada entre formas e exclusivamente cosmética. Preços propostos para balanceamento, ainda não aplicados ao motor:
- Real: gratuito.
- Aventureiro: 180 moedas; Ninja: 450 moedas; Mago: 850 moedas.
- Gelado: 1.600 moedas OU 18 gemas; Dourado: 2.400 moedas OU 28 gemas; Rubi: 3.500 moedas OU 40 gemas; Esmeralda: 5.000 moedas OU 55 gemas.
- Lunar: 65 gemas; Solar: 95 gemas; Nebulosa: 150 gemas (exclusivas por gemas).
- Tesoureiro, Sentinela, Conquistador e Lenda: exclusivas de conquistas. Preservar recompensas já obtidas; revisar desafios novos e metas de 15 torres antes da publicação.
- Mostrar raridade, preço e opção de moeda na prévia; confirmar compra e descontar somente a moeda escolhida. Gemas obtidas por jogo, não dinheiro real. Balancear com 45 fragmentos únicos e 4 gemas por ciclo diário de sete dias; verificar tempo de obtenção. Não alterar física nem propriedade das skins.
 
## Ponto de retomada único — auditoria GitHub de 30/11/2026

**Progresso master: 12/34 concluídos no escopo indicado; 02.5 em andamento; 21 outras demandas pendentes.** Main permanece V1.0.1 Beta. O trabalho gráfico do Codex está na branch `codex/v1.1-raposa-gelado`, auditada no commit [1e6a06c](https://github.com/oarisoares/principe-encantado/commit/1e6a06cf777d13361c75c3c76400bf192053592c) (57 commits à frente da main antes desta atualização documental). O código de index.html e costumes-v083.js não incorporou os novos atlas; nenhum merge/publicação autorizado ou efetuado.

### Inventário atual — 90 combinações, 1.440 slots de animação

| Personagem | Conjuntos candidatos/exportados localizados no GitHub | Manifestos localizados | Faltam produzir | Testados no motor V1.1 |
| --- | ---: | ---: | ---: | ---: |
| Sapo | 15/15 | 15 | 0 | 0 |
| Coelho | 15/15 | 15 | 0 | 0 |
| Raposa | 15/15 | 15 | 0 | 0 |
| Coruja | 15/15 | 13 | 0 | 0 |
| Bruxa | 8/15 | 8 | 7 | 0 |
| Tatu | 0/15 | 0 | 15 | 0 |
| **Total** | **68/90** | **66/90** | **22** | **0/90** |

68 conjuntos correspondem a 1.088 slots previstos no contrato; 22 restantes correspondem a 352 slots. Os números são inventário de candidatos/pastas de exportação e manifestos, não aprovação visual independente nem validação integral em execução. 29/90 folhas-base, seis atlas preparados e três parciais eram o ponto histórico de transferência, substituído por esta auditoria; não somar os lotes anteriores aos novos candidatos. O Codex relata QA técnico de 16 estados por conjunto e exportação lossless; esta auditoria verificou diretórios e manifestos disponíveis (incluindo os oito da Bruxa), não reexecutou o QA de todos os pixels nem testou o jogo.

### Pendências imediatas e ordem única

- [ ] Bruxa 07 Rubi e 08 Esmeralda: não foram encontrados conjuntos/manifestos nas pastas auditadas. Retomar pela Rubi (07/15) e depois Esmeralda (08/15), antes de dar baixa na coleção.
- [ ] Bruxa 11 Nebulosa, 12 Tesoureiro, 13 Sentinela, 14 Conquistador, 15 Lenda: produzir e validar tecnicamente.
- [ ] Tatu: 15 skins, Real até Lenda, com anatomia/peso do casco e estados suplementares de enrolamento/defesa quando exigidos pelo motor.
- [ ] Coruja 07 Rubi e 08 Esmeralda: atlas.webp e 16 frames por skin estão presentes em runtime-final, mas os manifestos próprios não constam da pasta auditada. Recuperar/criar manifestos e reconferir QA; não duplicar arte existente.
- [ ] Consolidar os 90 conjuntos em inventário canônico com referência visual, caminho da exportação correta, manifesto e prévia; distinguir runtime-final, runtime-recovery, runtime-release, runtime-exact e runtime-export. Não escolher por sufixo apenas; preservar estudos rejeitados como arquivo histórico, nunca como runtime ativo.
- [ ] Revisar fidelidade aos seis personagens originais e os 16 estados (128×128, atlas 512×512, âncora 64,116; 0–3 repouso, 4–7 corrida, 8 impulso, 9 subida, 10 ápice, 11 queda, 12–13 pouso, 14 repouso/reação, 15 dano). Validar conjuntos suplementares de bater asas/planagem da Coruja, levitação da Bruxa e enrolamento do Tatu. Não confundir QA de arquivo com teste no motor.
- [ ] Etapa 03 continua pendente; produzir todos os assets previstos após fechar a preparação da 02.5. Etapa 04 continua pendente, incluindo integração, teste no motor e dispositivos, economia, saves e autorização de publicação.

**Próxima ação única: Bruxa Rubi (07/15), na branch `codex/v1.1-raposa-gelado`.** Última entrega anterior à auditoria: Bruxa Lunar e Solar, commit 1e6a06c. Não criar nova branch ou checklist paralelo. Atualizar esta seção a cada lote real e manter a main informada por documentação, sem mesclar os assets antes da autorização.

Fontes: [branch de produção](https://github.com/oarisoares/principe-encantado/tree/codex/v1.1-raposa-gelado), [arcos de geração](https://github.com/oarisoares/principe-encantado/blob/codex/v1.1-raposa-gelado/ARCO-DE-GERACAO-V1.1.md), [auditoria Codex](https://github.com/oarisoares/principe-encantado/blob/codex/v1.1-raposa-gelado/AUDITORIA-ASSETS-V1.1.md), [inventário de sprites](https://github.com/oarisoares/principe-encantado/tree/codex/v1.1-raposa-gelado/assets/v1.1/sprites). As notas históricas abaixo preservam os estados anteriores e não substituem este ponto de retomada.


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
