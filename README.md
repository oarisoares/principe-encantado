# O Príncipe Encantado — A Jornada das Torres

Jogo de plataforma 2D vertical para mobile e desktop.

**Jogar:** https://oarisoares.github.io/principe-encantado/

## V0.2 — Aprimoramento gráfico e controles

- Toque/clique curto e solte para saltar. Arraste horizontalmente para andar sem pular. Deslize para cima para saltar mantendo o controle direcional.
- Botões opcionais: setas e botão de salto na tela, ativáveis no menu ou pausa.
- Teclado: setas ou A/D para andar, Espaço ou seta para cima para saltar, Esc para pausar, R para reiniciar, M para efeitos e F para tela cheia.
- Cenário com profundidade, pedras detalhadas, janelas góticas, iluminação de tochas, partículas ambientais e sombras.
- Animações de salto e aterrissagem com squash/stretch, partículas de movimento e destaque no objetivo.
- Trilha original sintetizada em Web Audio, com alternância independente dos efeitos sonoros.
- Interface renovada; mantém os 59 recursos de imagem incorporados e o progresso local da v0.1.

## Escopo atual

Primeira torre com 44 plataformas, guardas, moedas, três fragmentos, câmera bidirecional, impacto de queda, cutscenes e salvamento local. A segunda e a terceira torres estão previstas para a v0.3.

## Publicação

GitHub Pages: branch `main`, pasta `/(root)`. O `index.html` é independente de servidor, CDN ou instalação.

## Validação

Sintaxe dos scripts e 17 verificações automatizadas de controles, estados, persistência e estrutura passaram em ambiente simulado de DOM/Canvas/AudioContext. A validação gráfica e de áudio em Safari e Chrome físicos permanece pendente.
