# Raposa Esmeralda — candidate-v2

Status: candidata preparada; não contabilizar como concluída até teste no motor.

## Referência e desenho

Não havia candidata persistida após a triagem. Esta folha usa a Raposa Esmeralda da grade oficial (segunda linha, terceira coluna): coroa dourada/gema verde, manto esmeralda com filigrana dourada, folhagens assimétricas e fechos de esmeralda; a folha Real define os estados.

## Entrega e QA

- Fonte RGBA 1254×1254; atlas PNG RGBA 512×512, 4×4, células 128×128, âncora x=64/y=116.
- Atlas WebP lossless e 16 frames WebP lossless estáveis.
- 16/16 células visíveis; zero vazias, zero duplicatas exatas e zero falhas de âncora.
- Atlas e frames WebP decodificados: pixels/alfa idênticos aos recortes do atlas PNG.

## Pendente

Integração sob fallback e teste dos 16 estados no motor antes de aprovação/contagem.
