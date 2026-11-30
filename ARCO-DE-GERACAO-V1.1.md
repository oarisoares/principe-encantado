# Arcos de geração — V1.1

> **Revisão de escopo de 30/11/2026:** a ordem vigente e o checklist de lançamento estão em [CHECKLIST-V1.1.md](CHECKLIST-V1.1.md). As 90 combinações abaixo representam o inventário histórico e o potencial das expansões, não uma exigência da V1.1. Para lançar, revisar somente os 20 conjuntos Real/Aventureiro/Dourado/Lunar de Sapo, Coelho, Raposa, Coruja e Bruxa (todos já localizados), sem gerar Tatu nem skins adicionais. Depois avançar ao Salão Real, ambientes/UI, cinco reinos, inimigos, chefões, itens e cinematográficas. A revelação pós-final e as crônicas dos trajes iniciais fazem parte da nova direção narrativa; consultar o cânone no checklist. A extensão do arco da princesa-urso permanece a definir. Instruções históricas abaixo que exigem concluir todos os 90 conjuntos antes de avançar estão revogadas.


Data da triagem: 29/11/2026
Base de evidência: `principe-v11-handoff-codex` extraído, manifesto com 58/58 hashes SHA-256 conferidos, três pacotes técnicos extraídos (516 arquivos) e referências estáticas abertas.
Regra: **não contar** estudo, catálogo, atlas parcial ou arte visualmente divergente como entrega final.

## Legenda de decisão

| Decisão | Significa |
| --- | --- |
| Aproveitar e testar | Arte/atlas completo existe; falta validação no motor, não redesenho. |
| Corrigir/preparar | Arte-base existe e a lacuna é técnica ou localizada; manter o desenho aprovado. |
| Refazer | Há conflito de identidade visual, frames semânticos errados, lacuna estrutural ou duplicação que não se resolve com recorte. |
| Gerar novo | Não há folha V1.1 utilizável. |
| Referência reutilizável | Material ajuda a compor a entrega, mas não é asset final. |

## Arco 0 — triagem e preservação (concluído)

- [x] ZIP mestre e pasta extraída conferidos; 60 entradas no ZIP externo.
- [x] 58/58 arquivos declarados no manifesto existem e correspondem ao SHA-256.
- [x] Pacotes R2, Coelho e Raposa extraídos fora da pasta pública do jogo.
- [x] A grade oficial `referencias/modelos/raposa-15-skins.png` foi comparada visualmente às criações locais recentes.
- [x] Estudos locais Raposa Gelado/Dourado/Rubi foram reclassificados: tecnicamente válidos, mas visualmente divergentes da referência oficial; **não integrar e não contabilizar**.
- [x] O Esmeralda local foi gerado antes da comparação oficial e não foi incorporado ao repositório; descartado como candidato de produção.

## Arco 1 — concluir o que existe para Raposa

### Atualização do arco

- [x] Referência oficial da Raposa aberta e usada como regra de comparação.
- [x] Real oficial V1.1 preservada, normalizada e exportada: 16 slots e WebPs validados.
- [x] Aventureiro v2 substituiu a folha parcial: 16 estados distintos, atlas e WebPs validados.
- [x] Ninja v2 substituiu a folha parcial: 16 estados distintos, atlas e WebPs validados.
- [x] Mago v2 substituiu a folha parcial: 16 estados distintos, atlas e WebPs validados.
- [x] Gelado v2 criada com referência de traje + folha Real de 16 poses.
- [x] Gelado v2 normalizada: 16/16 slots, zero duplicatas exatas, âncora y=116.
- [x] Gelado v2 exportada: atlas WebP lossless + 16 frames WebP lossless, com pixels validados contra o atlas PNG.
- [x] Dourado v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [x] Rubi v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [x] Esmeralda v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [x] Lunar v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [x] Solar v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [x] Nebulosa v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [x] Tesoureiro v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [x] Sentinela v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [x] Conquistador v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [x] Lenda v2 criada, normalizada e exportada com a referência oficial; 16 slots e WebPs validados.
- [ ] Gelado v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Real oficial V1.1 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Aventureiro v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Ninja v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Mago v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Dourado v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Rubi v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Esmeralda v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Lunar v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Solar v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Nebulosa v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Tesoureiro v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Sentinela v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Conquistador v2 integrada e testada no motor; portanto não conta como concluída ainda.
- [ ] Lenda v2 integrada e testada no motor; portanto não conta como concluída ainda.

| Skin/intervalo | Evidência no pacote | Decisão | Trabalho concreto |
| --- | --- | --- | --- |
| 01 Real | Fonte oficial V1.1 de 16 poses, atlas PNG/WebP e 16 frames WebP preparados | Testar no motor | Fonte com hash oficial preservado; 16/16 slots QA; ainda não integrada. |
| 02 Aventureiro | Pacote oficial parcial preservado; candidate-v2 completa com referência direta | Testar candidata v2 no motor | 16 estados distintos (inclusive descida, recuperação e dano), atlas PNG/WebP e 16 frames WebP QA; ainda não integrada. |
| 03 Ninja | Pacote oficial parcial preservado; candidate-v2 completa com referência direta | Testar candidata v2 no motor | 16 estados distintos, sem shuriken/pergaminho; atlas PNG/WebP e 16 frames WebP QA; ainda não integrada. |
| 04 Mago | Pacote oficial parcial preservado; candidate-v2 completa com referência direta | Testar candidata v2 no motor | 16 estados distintos, sem cajado/livro/feitiço; atlas PNG/WebP e 16 frames WebP QA; ainda não integrada. |
| 05 Gelado | Referência estática oficial existe; study-v1 rejeitada; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 06 Dourado | Referência estática oficial existe; study-v1 rejeitada; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 07 Rubi | Referência estática oficial existe; study-v1 rejeitada; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 08 Esmeralda | Referência estática oficial existe; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 09 Lunar | Referência estática oficial existe; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 10 Solar | Referência estática oficial existe; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 11 Nebulosa | Referência estática oficial existe; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 12 Tesoureiro | Referência estática oficial existe; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 13 Sentinela | Referência estática oficial existe; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 14 Conquistador | Referência estática oficial existe; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |
| 15 Lenda | Referência estática oficial existe; candidate-v2 preparada com referência direta | Testar candidata v2 no motor | Fonte, atlas PNG/WebP e 16 frames WebP foram QA; ainda não integrada. |

**Saída do arco:** 15/15 folhas de Raposa preparadas: Real oficial preservada e 14 candidate-v2 completas. São 15 atlas PNG/WebP e 240 frames WebP (255 arquivos de runtime), todos com 16/16 slots QA. A integração e o teste no motor continuam pendentes para todas as skins; portanto esta preparação não altera a contagem oficial.

## Arco 2 — recuperar e completar Sapo/Coelho

| Grupo | Evidência | Decisão | Trabalho concreto |
| --- | --- | --- | --- |
| Sapo 01–10 | Dez folhas individuais com hash conferido, marcadas `art-base; sequence, identity and technical QA pending` | Corrigir/preparar após inspeção por folha | Auditar os 16 estados, aprovar ou listar correções localizadas, recortar/normalizar/exportar. Não redesenhar sem uma divergência demonstrada. |
| Sapo 11–15 Nebulosa–Lenda | Sem folhas individuais | Gerar novo | Cinco folhas completas guiadas pela grade estática oficial. |
| Coelho 01–05 | Cinco atlas completos preparados e 80 frames preservados | Aproveitar e testar | Inspeção de semântica/alinhamento e teste de motor antes de integração. |
| Coelho 06–15 | Dez estudos preservados; checklist e auditoria já registram magia/escudo/chapéu e poses erradas | Refazer folha completa | Corrigir a partir das referências estáticas, não “consertar” por duplicação/recorte. |

### Atualização do Coelho

- [x] Real e Aventureiro novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Ninja e Mago novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Gelado e Dourado novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Rubi e Esmeralda novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Lunar e Solar novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Nebulosa e Tesoureiro novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Sentinela e Conquistador novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Lenda nova: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [ ] Integrar e testar no motor as 15 candidate-v2 do Coelho; a geração e QA técnico estão fechados.

### Atualização do Sapo

- [x] As folhas atuais foram auditadas: têm 16 células, porém apoio y=125 e não atendem à âncora V1.1.
- [x] Novo modelo Real e Aventureiro gerado em prancha dupla 8×4; cada skin foi separada em folha 4×4, normalizada e exportada.
- [x] Real e Aventureiro novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Ninja e Mago novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Gelado e Dourado novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Rubi e Esmeralda novos: 16/16 slots, zero duplicatas exatas e âncora y=116; exportação lossless concluída.
- [x] Lunar e Solar novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Nebulosa e Tesoureiro novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Sentinela e Conquistador novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Lenda nova: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [ ] Integrar e testar no motor as 15 candidate-v2 do Sapo; a geração e QA técnico estão fechados.

## Arco 3 — personagens ainda inexistentes

| Personagem | Estado V1.1 | Decisão | Volume |
| --- | --- | --- | ---: |
| Coruja | Só visual estático/referência; runtime tem repetição de estados | Gerar novo | 15 folhas comuns + conjuntos suplementares de bater asas/planar conforme código. |
| Bruxa | Só visual estático/referência; runtime tem cinco silhuetas efetivas | Gerar novo | 15 folhas comuns + levitação suplementar quando o estado real exigir. |
| Tatu | Só visual estático/referência; runtime repete vários estados | Gerar novo | 15 folhas comuns + enrolamento/defesa suplementar. |

### Atualização da Coruja

- [x] Real e Aventureiro novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Ninja e Mago novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Gelado e Dourado novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Rubi e Esmeralda novos: 16/16 slots, zero duplicatas exatas, âncora y=116 e WebP lossless de pixels/alfa idênticos.
- [x] Lunar–Lenda geradas e validadas no mesmo contrato de 16 poses; as 15 skins possuem atlas e WebPs QA.
- [ ] Integrar e testar no motor as 15 candidate-v2, incluindo o estado suplementar de bater asas.

**Saída do arco:** 45 folhas comuns, 720 slots únicos, mais conjuntos suplementares que não substituem os 16 estados do motor.

## Arco 4 — reaproveitar R2 e construir o Salão/portais

| Material existente | Classificação | O que ainda precisa gerar/corrigir |
| --- | --- | --- |
| 38 peças de castelo R2 | Referência reutilizável | Inspecionar recortes e organizar camadas modulares; criar planos contínuos do salão, piso/tapete, luz, partículas e parallax. |
| 10 portais R2 (abertos/fechados) | Referência reutilizável | Conferir pivôs e gerar loops de abertura, vórtice, teleporte e fechamento. |
| 10 efeitos mágicos R2 | Referência reutilizável | Separar por uso cosmético/teleporte e completar sequências necessárias. |
| Conceito de Salão/tileset | Referência reutilizável | Não integrar como tela achatada; produzir tiles/camadas finais após o Arco 3. |

## Arco 5 — espaços, UI e telas (ainda sem assets finais)

| Frente | Material disponível | Decisão |
| --- | --- | --- |
| Dez ambientes internos | Capturas e conceitos; nenhuma composição final modular | Gerar novo depois do Salão base. |
| NPCs | Nenhum lote final identificado | Gerar novo somente para funções existentes no código. |
| UI kit | Um conceito, não modular nem final | Gerar novo: nine-slice, estados de botão, HUD, ícones, slots, raridade, diálogos e indicadores sem texto gravado. |
| Telas do jogo | Conceito não canônico + UI runtime atual | Gerar layouts/layers separados, não imagens achatadas; integração só após os assets. |

## Arco 6 — reinos, inimigos, chefes, itens e cinematográficas (ainda sem pacote V1.1)

- [ ] Auditar IDs/ações reais no código antes de desenhar inimigos e chefes.
- [ ] Gerar parallax e tiles colidíveis separados para Castelo, Areias, Floresta, Celestial e Sombras.
- [ ] Gerar inimigos por tipo real, com ações implementadas, dano/derrota e efeitos separados.
- [ ] Gerar cinco chefes pelos IDs e comportamentos reais.
- [ ] Gerar moedas, gemas, corações, cofres, medalhas, selos e recompensas já existentes.
- [ ] Gerar cenários/rigs/poses de cada capítulo cinematográfico e o Príncipe/Princesa humanos para narrativa.

## Ordem de produção vigente (revisão de 30/11/2026)

1. Concluir QA dos 20 conjuntos selecionados na etapa 02.5; não produzir outras skins ou Tatu agora.
2. Iniciar Salão Real, ambientes, portais, NPCs e interfaces (etapa 03).
3. Produzir cinco reinos, 15 torres, inimigos, chefões, itens e recompensas.
4. Produzir roteiro, artes, cinematográficas e locuções conforme o cânone e as crônicas de lançamento.
5. Integrar, implementar progressão, testar saves/dispositivos e publicar mediante autorização (etapa 04).
6. Retomar os demais 70 conjuntos e respectivos conteúdos somente em expansões.

## Regra de acompanhamento

Cada item recebe quatro marcas independentes: referência conferida, arte aprovada visualmente, atlas/frame QA, teste no motor. “Concluído” só será usado quando as quatro condições aplicáveis forem verdadeiras.
