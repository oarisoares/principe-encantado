# Raposa Rubi — study-v1

Status: estudo técnico rejeitado visualmente; não contabilizar como concluído.
Ferramenta: geração de imagem integrada (`image_gen`).
Referência direta: Raposa Dourado `study-v1`, preservando a grade e a continuidade de poses.

## Arquivos e validação

- Fonte RGBA `1254×1254`; atlas RGBA `512×512`, grade 4×4 e células `128×128`.
- Escala uniforme `0,35987261146496813`; âncora x=64, y=116.
- 16/16 células visíveis, 0 vazias, 0 falhas de âncora e 0 grupos de duplicatas exatas.
- Transparência preservada; sem arma, magia, texto, cenário, sombra externa ou objeto de gameplay.

## Direção visual

Coroa de rubi, capa vinho/crimson com cristais rubi e fecho vermelho; a Raposa e as ações originais permanecem reconhecíveis.

## Resultado da comparação oficial

A grade oficial `referencias/modelos/raposa-15-skins.png` foi aberta após a geração. Coroa e tratamento do veludo/capa divergem do Rubi aprovado; a folha fica preservada apenas como estudo técnico rejeitado.

## Pendências para refazer

Comparar com a referência oficial do ZIP, conferir continuidade de material e cor com as skins adjacentes e testar os 16 estados no motor antes da aprovação oficial.
