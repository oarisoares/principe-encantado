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

## Economia de skins — ajuste solicitado (para implementação na etapa 04)
Preservar todos os trajes já possuídos e os 15 IDs. Compra continua compartilhada entre formas e exclusivamente cosmética. Preços propostos para balanceamento, ainda não aplicados ao motor:
- Real: gratuito.
- Aventureiro: 180 moedas; Ninja: 450 moedas; Mago: 850 moedas.
- Gelado: 1.600 moedas OU 18 gemas; Dourado: 2.400 moedas OU 28 gemas; Rubi: 3.500 moedas OU 40 gemas; Esmeralda: 5.000 moedas OU 55 gemas.
- Lunar: 65 gemas; Solar: 95 gemas; Nebulosa: 150 gemas (exclusivas por gemas).
- Tesoureiro, Sentinela, Conquistador e Lenda: exclusivas de conquistas. Preservar recompensas já obtidas; revisar desafios novos e metas de 15 torres antes da publicação.
- Mostrar raridade, preço e opção de moeda na prévia; confirmar compra e descontar somente a moeda escolhida. Gemas obtidas por jogo, não dinheiro real. Balancear com 45 fragmentos únicos e 4 gemas por ciclo diário de sete dias; verificar tempo de obtenção. Não alterar física nem propriedade das skins.
 
## Ponto de retomada único
12/34 concluídos no escopo indicado (7 arte-base + 5 preparação); 02.5 em andamento, demais 21 pendentes. Progresso das folhas individuais de 16 poses: Sapo 10/15 (Real até Solar; recorte técnico pendente); Coelho 4/15 (Real, Aventureiro, Ninja e Mago; 64 frames WebP de 128x128 e quatro atlas 512x512 preparados, alfa e ancoragem verificados, teste no motor pendente); Raposa 0/15; Coruja 0/15; Bruxa 0/15; Tatu 0/15. Total de 14/90 folhas individuais geradas, quatro preparadas tecnicamente. Catálogos compostos e duplicatas descartados. Próximo lote: Coelho Gelado, Dourado, Rubi, Esmeralda, Lunar, Solar, Nebulosa, Tesoureiro, Sentinela, Conquistador e Lenda; depois completar os demais personagens e as cinco folhas faltantes do Sapo. Não alterar modelos originais. Coruja exige poses de batida de asas e planagem, Bruxa levitação e Tatu enrolamento; conferir correspondência com motor. Só avançar à 03 quando 02.5 estiver finalizada. Economia entra no balanceamento da etapa 04. Pacotes R2 e Coelho lote 1 preparados localmente; nenhum asset novo foi aplicado ao jogo, que permanece V1.0.1 Beta.
