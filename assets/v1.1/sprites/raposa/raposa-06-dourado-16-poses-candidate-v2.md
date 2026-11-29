# Raposa Dourado — candidate-v2

Status: candidata preparada; não contabilizar como concluída até teste no motor.

## Referência e correção

A `study-v1` foi rejeitada por usar capa violeta. Esta candidata usa a Raposa Dourado da grade oficial (segunda linha, primeira coluna) para coroa, manto dourado/creme, ombreiras de folhas e fecho, junto da folha Real para as 16 ações.

## Entrega e QA

- Fonte RGBA 1254×1254; atlas PNG RGBA 512×512 (4×4, 128×128, âncora x=64/y=116).
- Atlas WebP lossless e 16 frames WebP lossless com nomes de estado estáveis.
- 16/16 células visíveis, zero vazias, zero duplicatas exatas e zero falhas de âncora.
- Atlas/frames WebP decodificados e comparados: pixels e alfa são idênticos aos recortes do atlas PNG.

## Pendente

Integrar sob fallback e testar os 16 estados no motor antes de aprovar ou alterar contagem oficial.
