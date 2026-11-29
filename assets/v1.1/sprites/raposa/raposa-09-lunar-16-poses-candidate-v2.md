# Raposa Lunar — candidate-v2

Status: candidata preparada; não contabilizar como concluída até teste no motor.

## Referência e desenho

Construída da Raposa Lunar oficial (segunda linha, quarta coluna): capa índigo/violeta estrelada, gola prata/clara, lua crescente de ombro e fecho de pedra lunar azul. A Raposa Real define os 16 estados.

## Entrega e QA

- Fonte RGBA 1254×1254; atlas PNG RGBA 512×512, 4×4, células 128×128, âncora x=64/y=116.
- Atlas WebP lossless e 16 frames WebP lossless estáveis.
- 16/16 células visíveis; zero vazias, zero duplicatas exatas, zero falhas de âncora.
- Atlas e frames WebP decodificados: pixels/alfa idênticos aos recortes PNG.

## Pendente

Integração sob fallback e teste dos 16 estados no motor antes de aprovação/contagem.
