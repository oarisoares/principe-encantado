# Raposa Tesoureiro — candidate-v2

Status: candidata preparada; não contabilizar como concluída até teste no motor.

## Referência e desenho

Construída da Raposa Tesoureiro oficial (terceira linha, segunda coluna): gola clara, manto rosa/magenta com filigrana dourada, gema magenta, monóculo dourado de corrente e bolsa lateral de moedas com medalhão de estrela. A Raposa Real define os 16 estados; os acessórios são presos ao traje, sem moedas soltas ou ações de ataque.

## Entrega e QA

- Fonte RGBA 1312×1199; atlas PNG RGBA 512×512, 4×4, células 128×128, âncora x=64/y=116.
- Atlas WebP lossless e 16 frames WebP lossless estáveis.
- 16/16 células visíveis; zero vazias, zero duplicatas exatas, zero falhas de âncora.
- Atlas e frames WebP decodificados: pixels/alfa idênticos aos recortes PNG.

## Pendente

Integração sob fallback e teste dos 16 estados no motor antes de aprovação/contagem.
