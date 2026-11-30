# O Príncipe Encantado — Lista mestra de imagens V1.1

> **Revisão de escopo de 30/11/2026:** a ordem vigente e o checklist de lançamento estão em [CHECKLIST-V1.1.md](CHECKLIST-V1.1.md). As 90 combinações abaixo representam o inventário histórico e o potencial das expansões, não uma exigência da V1.1. Para lançar, revisar somente os 20 conjuntos Real/Aventureiro/Dourado/Lunar de Sapo, Coelho, Raposa, Coruja e Bruxa (todos já localizados), sem gerar Tatu nem skins adicionais. Depois avançar ao Salão Real, ambientes/UI, cinco reinos, inimigos, chefões, itens e cinematográficas. A revelação pós-final e as crônicas dos trajes iniciais fazem parte da nova direção narrativa; consultar o cânone no checklist. A extensão do arco da princesa-urso permanece a definir. Instruções históricas abaixo que exigem concluir todos os 90 conjuntos antes de avançar estão revogadas.


Esta lista organiza a produção sem transformar estimativas em conclusão. Quantidades marcadas como provisórias devem ser reconciliadas com `PROMPT-CODEX-PRINCIPE-V1.1.md` quando o ZIP estiver disponível no workspace.

## 1. Personagens e skins — inventário de 90 folhas (20 para o lançamento)

Ordem oficial das skins:

1. Real
2. Aventureiro
3. Ninja
4. Mago
5. Gelado
6. Dourado
7. Rubi
8. Esmeralda
9. Lunar
10. Solar
11. Nebulosa
12. Tesoureiro
13. Sentinela
14. Conquistador
15. Lenda

Cada item requer:

- uma fonte PNG com as 16 poses;
- um atlas PNG técnico de 512×512;
- 16 quadros individuais WebP lossless de 128×128;
- um manifesto com hashes, dimensões, âncora e ordem;
- uma prévia animada para inspeção visual;
- teste no motor antes da aprovação.

### Situação por personagem

| Personagem | 01–05 | 06–10 | 11–15 | Situação oficial antes da auditoria do ZIP |
| --- | --- | --- | --- | --- |
| Sapo | pacote: bases 01–05 | pacote: bases 06–10 | faltantes 11–15 | 10/15 arte-base; tratamento pendente |
| Coelho | preparados 01–05 | estudos 06–10 | estudos 11–15 | 15/15 arte-base; 5/15 preparados |
| Raposa | 01 preparado; 02–04 parciais; 05 study-v1 Codex | faltantes 06–10 | faltantes 11–15 | oficial permanece 4/15 até auditoria do Gelado |
| Coruja | faltantes | faltantes | faltantes | 0/15 |
| Bruxa | faltantes | faltantes | faltantes | 0/15 |
| Tatu | faltantes | faltantes | faltantes | 0/15 |

Padrão de pasta proposto:

```text
assets/v1.1/sprites/<personagem>/<nn>-<skin>/
  source.png
  atlas.png
  frames/00.webp ... 15.webp
  preview.gif
  manifest.json
```

## 2. Salão Real e exploração lateral

Planejamento mínimo provisório:

- 6 camadas contínuas de parallax: céu/luz, castelo distante, arquitetura intermediária, parede principal, piso/colisão visual e primeiro plano.
- 1 máscara/guia de colisão e pontos de encaixe, mantida como arquivo técnico.
- 5 conjuntos visuais de portal integrados ao salão.
- 1 conjunto de iluminação e partículas reutilizáveis.

## 3. Dez ambientes internos do castelo

Os espaços devem corresponder às funcionalidades existentes, sem criar mecânicas paralelas:

1. Perfil real.
2. Mapa/aventura.
3. Guarda-roupa e loja.
4. Salão de conquistas.
5. Recompensa diária.
6. Área de minigames.
7. Cinema/história.
8. Treinamento/oficina.
9. Torre infinita.
10. Configurações, ajuda e instalação.

Cada ambiente requer, no mínimo, fundo, camada intermediária e primeiro plano: 30 imagens provisórias.

## 4. Portais

- 5 portais, um por reino.
- 3 estados por portal: bloqueado, disponível e ativo: 15 imagens.
- 1 folha de abertura/teletransporte por reino: 5 folhas.
- Total provisório: 20 assets.

## 5. NPCs

A quantidade e a identidade final dependem das referências do ZIP. Não criar nomes ou personagens substitutos. Para cada NPC aprovado serão necessários:

- folha de design;
- atlas de repouso/movimento/reação;
- retrato de diálogo, quando a função existir no jogo.

## 6. UI Kit definitivo

Planejamento mínimo provisório:

- 12 painéis/molduras escaláveis;
- 8 famílias de botão com estados normal, foco, pressionado e desabilitado;
- 32 ícones funcionais existentes no jogo;
- barras de vida, progresso, moedas, gemas, corações e missões;
- cursores, cadeados, marcadores, selos e medalhas.

Não converter texto em imagem. Elementos simples e escaláveis devem permanecer SVG/CSS quando isso preservar nitidez e acessibilidade.

## 7. Telas do jogo

Ilustrações/fundos necessários para as telas reais:

1. Abertura.
2. Menu inicial.
3. Perfil.
4. Mapa de reinos.
5. Detalhe de torre.
6. Escolha de forma.
7. Guarda-roupa — Heróis.
8. Guarda-roupa — Loja.
9. Guarda-roupa — Conquistas.
10. Recompensa diária.
11. Hub de minigames.
12. Memória das Runas.
13. Caça ao Tesouro.
14. Cinema/história.
15. Vitória.
16. Derrota.
17. Pausa.
18. Configurações.
19. Instalação/backup.
20. Ajuda.

## 8. Cinco reinos e quinze torres

- 5 atlas-base de tileset: Encantado, Areias, Floresta, Celestial e Sombras.
- 15 variações de torre, preservando três torres por reino.
- 15 fundos de fase em camadas.
- 15 capas/miniaturas de torre.
- Elementos de colisão devem continuar separados do cenário visual.

## 9. Inimigos

Planejamento mínimo provisório:

- três arquétipos já suportados pelo motor — guarda, arqueiro e mago — adaptados aos cinco reinos: 15 folhas.
- Cada folha precisa dos estados realmente usados pelo motor; não introduzir ataques sem implementação.

## 10. Chefões

- 5 folhas, uma identidade visual por reino.
- Incluir repouso, antecipação, ataque suportado, reação, dano e derrota.
- HP e comportamento continuam no motor; a arte não cria novas regras.

## 11. Itens e recompensas

Lista mínima:

- moeda, gema, coração, fragmento e coração temporário;
- baú, selo, medalha e recompensa diária;
- quatro capas de conquista;
- indicadores de missão, check-in, bônus e raridade;
- partículas de coleta, desbloqueio, dano, cura e teletransporte.

## 12. Cinemáticas

- 25 trechos narrativos já registrados em `narration-source-v07.json` precisam de placas/cenários coerentes.
- Personagens devem reutilizar os modelos oficiais; não criar versões alternativas sem referência.
- Movimentos, transições, luz e câmera podem permanecer em código quando isso garantir continuidade.

## 13. Príncipe e princesa humanos

- 2 folhas de design finais.
- 2 atlas de 16 poses para os estados exigidos pela história.
- Retratos/cutouts de cinema somente quando não puderem ser derivados dos modelos finais.

## 14. Arcos de geração e ordem de execução vigente

A ordem única está no [checklist master](CHECKLIST-V1.1.md). Fechar somente os 20 conjuntos selecionados em 02.5, depois produzir Salão Real e demais artes em 03, e integrar/testar em 04. As outras skins e Tatu estão no backlog pós-lançamento. As cinematográficas incluem a revelação e as crônicas próprias do personagem/traje, conforme o cânone e o escopo do master. Não usar a ordem histórica das 90 folhas como condição para avançar.
