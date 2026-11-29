# Raposa Dourado — study-v1

Status: estudo técnico rejeitado visualmente; não contabilizar como concluído.
Ferramenta: geração de imagem integrada (`image_gen`).
Referência direta: Raposa Gelado `study-v1`, derivada do atlas original extraído do motor.

## Arquivos

- `raposa-06-dourado-16-poses-study-v1-source.png`: fonte RGBA 1254×1254.
- `raposa-06-dourado-16-poses-study-v1-atlas.png`: atlas RGBA 512×512.

## Validação técnica

- 16/16 células com pixels visíveis, em grade 4×4.
- Células de 128×128; escala uniforme `0,35987261146496813`.
- Apoio x=64, y=116 nos 16 quadros.
- 0 quadros vazios, 0 falhas de âncora e 0 grupos de duplicatas exatas.
- Transparência preservada; nenhum cenário, texto, arma, magia ou objeto de gameplay.

## Direção visual

Coroa dourada com gema âmbar, capa roxa real com acabamento dourado e símbolo solar; pelagem, anatomia e ações da Raposa preservadas.

## Resultado da comparação oficial

A grade oficial `referencias/modelos/raposa-15-skins.png` foi aberta após a geração. Esta folha usa capa roxa e tratamento de coroa incompatíveis com o manto dourado aprovado; ela não será integrada nem contada.

## Pendências para refazer

- comparar com a referência oficial `Raposa Dourado` do ZIP;
- testar os 16 estados no motor;
- revisar continuidade com os trajes Real, Gelado, Rubi e Esmeralda;
- aprovar ou corrigir antes de alterar a contagem oficial.
