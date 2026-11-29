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

## 02 — Refinamento técnico (4/6, 1 parcial)
- [x] Separar sprites individuais: lote existente útil, 90 skins estáticas, 96 poses-base, 10 portais, 38 peças do castelo e 10 efeitos.
- [x] Corrigir transparências do lote exportado; conferência visual e verificação de alfa.
- [x] Padronizar escala e ancoragem: skins 256×256 (128,244), poses 128×128 (64,116), portais 384×384 (192,368), efeitos 192×192.
- [~] Organizar atlas de animações: seis atlas provisórios 4×4, 16 poses cada. Revisar sequência, traje Real e correspondência ao motor.
- [ ] Adaptar as 15 skins às animações de cada personagem. As 90 poses estáticas não equivalem a 90 animações. Preservar modelos e acessórios.
- [x] Otimizar PNG/WebP do lote: 257 WebP lossless, 22.613.332 bytes, todos decodificados com alfa. Otimização do carregamento fica na etapa 04.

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
11/34 concluídos (7 de arte-base + 4 de preparação), 1 parcial e 22 pendentes. Continuar na etapa 02.4: revisar os 16 frames por personagem, corrigir divergências de traje Real, depois produzir e alinhar os movimentos das skins (02.5). Só depois iniciar 03. Não criar novos catálogos, nomes ou mecânicas sem aprovação. Preservar Sapo, Coelho e Raposa originais e os 15 IDs de skins existentes. Atualizar este checklist a cada entrega com status real e próximo item. O pacote de 257 WebP foi preparado localmente; não está ainda integrado ao repositório.
