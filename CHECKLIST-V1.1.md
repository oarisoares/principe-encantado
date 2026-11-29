# O Príncipe Encantado — A Jornada das Torres
## Checklist master V1.1 · 29/11/2026
Versão do código: V1.0.1 Beta. Etapa 02 parcialmente executada em pacote local. Nenhuma mudança no motor nesta etapa.
Legenda: [x] concluído no escopo indicado; [~] parcial; [ ] pendente. Arte conceitual não significa integração.

## 01 — Assets gráficos existentes (7/7 arte-base)
- [x] Conceito do Salão Real
- [x] Tileset de arquitetura
- [x] Portais dos cinco reinos
- [x] Efeitos de teletransporte
- [x] Seis personagens principais
- [x] Fichas dos 90 visuais de skins
- [x] UI Kit conceitual

## 02 — Refinamento técnico (5/6 concluídos no escopo técnico)
- [x] Separar sprites individuais: lote existente útil, 90 skins estáticas, 96 poses-base, 10 portais, 38 peças do castelo e 10 efeitos.
- [x] Corrigir transparências do lote exportado; conferência visual e verificação de alfa.
- [x] Padronizar escala e ancoragem: skins 256×256 (128,244), poses 128×128 (64,116), portais 384×384 (192,368), efeitos 192×192.
- [x] Organizar atlas de animações (R2): 6 atlas 4×4, 96 slots, 90 poses de origem distintas no total. Ordem de 16 estados conferida com costumes-v083.js, escala uniforme por personagem, y=116 verificado em todos os frames. Seis GIFs de prévia local. Capa do sapo e coelho ajustada para violeta; bruxa com cabelo prateado e 6 slots reutilizados. Fidelidade artística final na adaptação das skins; teste no motor na etapa 04.
- [ ] Adaptar as 15 skins às animações de cada personagem. Os 90 visuais estáticos foram preservados; produzir movimentos próprios por traje, completar as poses insuficientes da bruxa e revisar fidelidade entre Real e os movimentos. Começar pelo Sapo Real e Aventureiro, seguindo a ordem oficial dos 15 IDs; depois Coelho, Raposa, Coruja, Bruxa e Tatu. Não aprovar simples recoloração ou balanço de imagem estática.
- [x] Otimizar PNG/WebP do lote: 257 WebP lossless, 22.507.954 bytes, todos decodificados com alfa. Otimização do carregamento fica na etapa 04.

## 03 — Novas artes (0/11)
- [ ] Fundos em parallax do salão
- [ ] Dez ambientes internos do castelo
- [ ] NPCs e suas animações
- [ ] Componentes definitivos da interface
- [ ] Telas individuais do jogo
- [ ] Tilesets dos cinco reinos
- [ ] Inimigos dos cinco reinos
- [ ] Cinco chefões
- [ ] Itens e recompensas
- [ ] Cenários cinematográficos
- [ ] Príncipe e princesa em forma humana

## 04 — Implementação e validação (0/10)
- [ ] Integrar novos gráficos ao salão
- [ ] Integrar personagens e skins
- [ ] Reformular interfaces
- [ ] Atualizar as 15 torres
- [ ] Refinar habilidades e combate
- [ ] Atualizar Torre Infinita
- [ ] Atualizar cinematográficas
- [ ] Testar saves existentes
- [ ] Testar no iOS, Android e PC
- [ ] Publicar e validar V1.1

## Ponto de retomada único
12/34 concluídos no escopo indicado (7 arte-base + 5 preparação), 22 pendentes. Próximo: etapa 02.5 — animações das 15 skins por personagem, começando pelo Sapo Real e Aventureiro, na ordem oficial do catálogo; revisar fidelidade e completar poses faltantes. Só avançar à 03 quando a 02 estiver finalizada. Preservar os modelos originais e os 15 IDs: real, aventureiro, ninja, mago, gelado, dourado, rubi, esmeralda, lunar, solar, nebulosa, tesoureiro, sentinela, conquistador, lenda. Não criar catálogos, nomes ou mecânicas paralelas. Atualizar este checklist a cada entrega. O pacote R2 foi preparado localmente: 257 WebP, 6 GIFs, preview.html e manifesto. Nenhum asset novo foi aplicado ao jogo, que permanece V1.0.1 Beta.
