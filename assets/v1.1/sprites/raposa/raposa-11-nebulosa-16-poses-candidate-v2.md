# Raposa Nebulosa — candidate-v2

Status: candidata preparada; não contabilizar como concluída até teste no motor.

## Referência e desenho

Construída da Raposa Nebulosa oficial (terceira linha, primeira coluna): capa galáctica azul-violeta com galáxia e estrelas, fecho magenta, coroa dourada e anéis orbitais decorativos presos ao manto. A Raposa Real define os 16 estados; os anéis não são projéteis nem ações de magia.

## Entrega e QA

- Fonte RGBA 1312×1199; atlas PNG RGBA 512×512, 4×4, células 128×128, âncora x=64/y=116.
- Atlas WebP lossless e 16 frames WebP lossless estáveis.
- 16/16 células visíveis; zero vazias, zero duplicatas exatas, zero falhas de âncora.
- Atlas e frames WebP decodificados: pixels/alfa idênticos aos recortes PNG.

## Pendente

Integração sob fallback e teste dos 16 estados no motor antes de aprovação/contagem.
