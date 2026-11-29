# Raposa Gelado — candidate-v2

Status: candidata preparada; não contabilizar como concluída até teste no motor.

## Referências diretas usadas

1. Grade oficial `raposa-15-skins.png`, Gelado na primeira linha/quinta coluna, para tiara, capa, gola e materiais.
2. Folha oficial da Raposa Real, para a anatomia e os 16 estados.

A candidata v2 substitui o caminho de produção da `study-v1`, que foi preservada e rejeitada por divergência visual.

## Entrega

- Fonte RGBA 1254×1254.
- Atlas PNG RGBA 512×512, 4×4, células 128×128, âncora x=64/y=116.
- `runtime/atlas.webp` lossless e 16 frames WebP lossless, com nomes de estado estáveis.
- 16/16 células visíveis; zero vazias, zero duplicatas exatas e zero falhas de âncora.
- A decodificação confirmou que atlas e frames WebP têm pixels idênticos aos respectivos recortes PNG, incluindo alfa.

## Qualidade visual conferida

- Tiara cristalina baixa e larga, distribuída em torno das orelhas; não é a coroa alta da study-v1.
- Gola de pelo branco, capa azul-gelo e fecho azul reproduzem a identidade Gelado da grade oficial.
- Estados comuns mantidos: idle, caminhada, impulso, subida, ápice, queda, pousos, repouso e dano.

## Pendente

- integrar em fallback isolado e testar os 16 estados no motor;
- conferir a leitura a escala real de gameplay;
- só então promover a candidata e alterar qualquer contagem oficial.
