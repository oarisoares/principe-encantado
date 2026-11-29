# Raposa Gelado — study-v1

Status: estudo técnico rejeitado visualmente; não contabilizar como concluído.
Ferramenta: geração de imagem integrada (`image_gen`).
Referência direta: atlas original da Raposa extraído de `art-v06.js`.

## Arquivos

- `raposa-05-gelado-16-poses-study-v1-source.png`: fonte RGBA 1254×1254.
- `raposa-05-gelado-16-poses-study-v1-atlas.png`: preparação técnica RGBA 512×512.

## Validação técnica

- 16/16 células com pixels visíveis.
- Grade 4×4.
- Células de 128×128.
- Escala uniforme: `0,35987261146496813`.
- Âncora: x=64, y=116.
- Largura final por quadro: 109–113 px.
- Altura final por quadro: 88–113 px.
- 0 quadros vazios, 0 falhas de âncora e 0 grupos de duplicatas exatas.
- Sem texto, cenário, borda ou fundo opaco.
- Sem arma, cajado, escudo, mapa, projétil ou estado de magia.

## Prompt final usado

```text
Use case: precise-object-edit
Asset type: 2D platform game sprite sheet, one character skin
Primary request: Transform the attached Raposa original sprite sheet into the Gelado skin while preserving the exact same fox character, anatomy, silhouette, scale, facing direction, pose timing, facial identity, tail shape, and 4×4 layout.
Input images: Image 1 is the edit target and mandatory direct character/pose reference.
Subject: the same orange anthropomorphic fox princess from Image 1, wearing a coherent glacial costume: pale ice-blue and white cape, faceted frost crystals, compact ice armor accents, and a small crystalline royal headpiece. Keep the orange fur, white muzzle, white chest and tail tip recognizable; costume only, no species or body redesign.
Style/medium: match Image 1 exactly: polished hand-painted 2D game sprite, crisp dark outline, compact proportions, warm expressive face, transparent pixels outside the character.
Composition/framing: exactly 16 isolated poses in a strict evenly spaced 4 columns × 4 rows grid, no border and no visible grid lines. Keep one complete character per cell and generous transparent separation. Preserve the original pose sequence: row 1 four idle poses; row 2 four running poses; row 3 takeoff, rising jump, apex/fall transition, falling; row 4 landing pose 1, landing pose 2, long-idle look/reaction, hurt/stunned pose.
Constraints: change only the royal outfit/headwear into the Gelado costume; retain all 16 original motions and cell positions; coherent outfit across every frame; genuine transparent background; no text; no labels; no watermark.
Avoid: extra or missing frames, duplicated poses, merged cells, weapons, staffs, magic attacks, projectiles, maps, shields, catalogs, checkerboard backgrounds, scenery, shadows outside each sprite, pose order changes, cropping any ears/tail/feet.
```

## Resultado da comparação oficial

A grade oficial `referencias/modelos/raposa-15-skins.png` foi aberta após a geração. A tiara/cristais, a construção da capa e a silhueta desta versão não reproduzem o Gelado aprovado; portanto, ela é evidência do pipeline, não candidata de runtime.

## Pendências para refazer

- comparar com a referência oficial `Raposa Gelado` do ZIP;
- verificar continuidade de cor, cristal, capa e coroa com as outras skins corretas;
- testar todos os 16 estados no motor;
- aprovar ou corrigir antes de atualizar a contagem 29/90.
