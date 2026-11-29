# Raposa Rubi — candidate-v2

Status: candidata preparada; não contabilizar como concluída até teste no motor.

## Referência e correção

A `study-v1` foi rejeitada por coroa de cristal e materiais divergentes. A candidata v2 usa a Raposa Rubi da grade oficial (segunda linha, segunda coluna): coroa dourada com gemas, veludo magenta/rubro, filigrana dourada e fechos rosa/vermelhos; a folha Real define as 16 ações.

## Entrega e QA

- Fonte RGBA 1254×1254; atlas PNG RGBA 512×512, grade 4×4, células 128×128, âncora x=64/y=116.
- Atlas WebP lossless e 16 frames WebP lossless por estado.
- 16/16 células visíveis; zero vazias, zero duplicatas exatas e zero falhas de âncora.
- Exportações WebP decodificadas: pixels e alfa idênticos aos recortes do atlas PNG.

## Pendente

Integrar sob fallback e testar todos os estados no motor antes de aprovar ou contabilizar.
