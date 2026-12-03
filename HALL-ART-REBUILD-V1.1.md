# Salão Real | Guia de remontagem visual

**Plano, não substituição.** O jogo continua usando o Salão Real atual. Esta prancha serve à montagem de uma futura revisão consistente com a abertura, sem trocar tudo por uma imagem curta de três arcos.

## Escala e alinhamento

- Master 7858 × 720 px, desenhado em 3929 × 360 unidades (2:1). Linha dos pés e da soleira em Y600 px (Y300 no jogo). Cada módulo deve entregar espaço suficiente para a porta oficial por cima. Nenhuma palavra, trava ou personagem é pintado no panorama.
- A câmera escala o palco proporcionalmente pela altura, recorta horizontalmente e desliza na mesma coordenada de mundo. O panorama não deve ser esticado para preencher em desktop. Layout retrato no telefone e janela expandida no desktop permanecem.
- Cinco planos exigidos pelo manifesto: far-wall, stained-glass, near-architecture, walkway e foreground. Começar por uma parede única montada a partir dos módulos abaixo; manter planos transparentes se sem função. Não reintroduzir corrimão, névoa entre teto e parede ou borda que esconda o personagem.
- Emenda alinhada a uma pilastra fora da porta; preparar pelo menos 48 px de sangria para cada lado (exceto pontas), usar mesmas guias horizontais e luz, preservar perspectiva/força do tapete em todos os módulos. Os intervalos abaixo se encostam; x final de um módulo = x inicial do próximo. As camadas podem ser montadas como um WebP estático por plano, sem trocar o renderizador.

| Entrada (ação) | x no jogo | centro na arte (px) | âncora na peça | faixa do módulo (x px) |
| --- | ---: | ---: | --- | --- |
| Loja Real (`ward:shop`) | 200 | 400 | [120,204] | 0–670 |
| Tesouro diário (`daily`) | 470 | 940 | [120,204] | 670–1210 |
| Cinema Real (`story`) | 740 | 1480 | [120,204] | 1210–1750 |
| Galeria de troféus (`collection`) | 1010 | 2020 | [120,204] | 1750–2290 |
| Quarto Real (`profile`) | 1280 | 2560 | [120,204] | 2290–2830 |
| Salão dos heróis (`ward:characters`) | 1550 | 3100 | [120,204] | 2830–3370 |
| Pátio de treinamento (`training`) | 1820 | 3640 | [120,204] | 3370–3910 |
| Torre Infinita (`infinite`) | 2090 | 4180 | [120,204] | 3910–4450 |
| Salão de jogos (`minigames`) | 2360 | 4720 | [120,204] | 4450–4999 |
| Castelo Encantado (`realmPortal:0`) | 2621 | 5242 | [102,204] | 4999–5494 |
| Reino das Areias (`realmPortal:1`) | 2873 | 5746 | [102,204] | 5494–5998 |
| Floresta Encantada (`realmPortal:2`) | 3125 | 6250 | [102,204] | 5998–6502 |
| Reino Celestial (`realmPortal:3`) | 3377 | 6754 | [102,204] | 6502–7006 |
| Reino das Sombras (`realmPortal:4`) | 3629 | 7258 | [102,204] | 7006–7858 |


## Ordem de integração

1. Travar amostra de parede/teto/tapete em três módulos adjacentes (incluindo um portal). Usar os 14 módulos da tabela na versão final. O corpo dos arcos é moldura de fundo; portas, estados disponíveis/bloqueados, máscaras de abertura, efeitos de vórtice e de teleporte mantêm os ativos e âncoras definidos em layout.json.
2. Montar master, verificar alinhamento Y600 e seam de cada uma das 13 junções. Interação permanece ±65 unidades e só no chão/alcance; não mexer nas coordenadas, colisão, câmara, save, acessibilidade ou ↑ contextual.
3. Validar caminho inteiro da esquerda à direita no Edge desktop e WebKit iPhone, screenshot em cada módulo, portas abertas/bloqueadas em contexto descartável, ação de todas as 14 no teclado e/toque, botões/efeitos, zoom e orientação, retorno do interior e posição. Arquivos atuais permanecem até aprovação.
