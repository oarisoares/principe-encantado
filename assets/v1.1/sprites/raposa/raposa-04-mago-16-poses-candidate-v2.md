# Raposa Mago — candidate-v2

Status: candidata completa preparada; não contabilizar como concluída até teste no motor.

## Referência e desenho

Construída da Raposa Mago oficial (primeira linha, quarta coluna): chapéu largo índigo/violeta com estrelas douradas, manto estrelado, coroa e gema magenta. Substitui para produção a folha oficial parcial; os 16 estados da Raposa Real são mantidos sem cajado, livro, orbe ou conjuração.

## Entrega e QA

- Fonte RGBA 1312×1199; atlas PNG RGBA 512×512, 4×4, células 128×128, âncora x=64/y=116.
- Atlas WebP lossless e 16 frames WebP lossless estáveis.
- 16/16 células visíveis; zero vazias, zero duplicatas exatas, zero falhas de âncora.
- Atlas e frames WebP decodificados: pixels/alfa idênticos aos recortes PNG.

## Pendente

Integração sob fallback e teste dos 16 estados no motor antes de aprovação/contagem.
