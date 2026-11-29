# O Príncipe Encantado — A Jornada das Torres

Jogo de plataforma vertical para navegador, mobile e desktop.

**Jogar:** https://oarisoares.github.io/principe-encantado/

## V0.6 — A coragem da princesa

- Nove torres em três reinos: Castelo Encantado, Reino das Areias e Floresta Encantada. As rotas do deserto foram refeitas.
- O príncipe é o sapo ou coelho; a princesa é a raposa. As primeiras conclusões acompanham a forma narrativa, e as fases concluídas aceitam formas desbloqueadas.
- Atlas originais de personagens, inimigos, plataformas, cenário e ícones, com animações de repouso, corrida, salto, queda e aterrissagem; skins recolorem a capa.
- Arqueiros disparam flechas horizontais no deserto e miram a posição do jogador nas etapas avançadas da floresta. As flechas não perseguem o personagem.
- Filmes animados em tempo real com novas ilustrações, poses, efeitos e trilha; narração começa desligada. Prólogo antes da opção Jogar.
- Seletor por mundo com capas ilustradas, cartas de fases e personagens. Progresso anterior migrado para nove fases.

## Controles

Gestos: toque curto para pular, arraste para andar e deslize para cima para saltar. O modo Botões desativa os gestos do cenário. Mouse replica gestos. Teclado: setas ou A/D, Espaço ou seta para cima, Esc para pausa. M e N alternam efeitos e música.

## Estrutura para expansão

- `campaign-v06.js`: catálogo de mundos, rotas, inimigos, chefões e validação de dados. `registerWorld()` permite acrescentar mundos com três torres.
- `art-v06.js`, `visual-v06.js`: atlas originais e renderização, capas e skins.
- `cinema-art-v06.js`, `cinema-v06.js`: ilustrações e roteiro animado. Novos mundos precisam de seus próprios assets e filmes.
- `index.html`: motor, UI, configuração de protagonistas e formas, migração local.
- Oficina interna: `?dev=1`. As fases de teste não alteram a campanha.

## Publicação e validação

GitHub Pages, branch `main`, pasta raiz. Módulos locais, sem CDN ou instalação. Foram aprovadas 45 verificações automatizadas em ambiente simulado, incluindo progressão, migração, sprites, filmes e flechas. A validação visual, áudio, desempenho e travessia integral das torres em dispositivos reais permanece pendente.
