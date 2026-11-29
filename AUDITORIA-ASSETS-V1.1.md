# O Príncipe Encantado — Auditoria de assets V1.1

Data: 29/11/2026
Branch de trabalho: `codex/v1.1-raposa-gelado`
Base auditada: commit `199a03ba71a1c07179cc227bf4083737bba71645`

## Objetivo

Separar o que o motor atual consegue desenhar do que já existe como arte V1.1 aprovada. Um sprite renderizar no jogo não significa que ele possui movimento próprio, continuidade visual ou qualidade suficiente para a atualização.

## Contrato obrigatório das folhas

- Uma folha por personagem e por skin.
- Exatamente 16 poses em grade 4×4.
- Célula técnica: 128×128.
- Atlas técnico: 512×512.
- Âncora do apoio: `(64,116)`.
- Ordem:
  - `0–3`: repouso;
  - `4–7`: corrida;
  - `8`: impulso;
  - `9`: subida;
  - `10`: ápice/transição;
  - `11`: queda;
  - `12–13`: pouso;
  - `14`: reação de repouso/olhar;
  - `15`: dano/atordoamento.
- Nenhum estado pode ser substituído por ataque, magia, escudo, mapa, cajado ou projétil quando essa ação não existe no motor.

## Inventário do motor atual

Foram renderizadas internamente as 90 combinações atuais — seis personagens por 15 skins — totalizando 1.440 slots. Todos os slots produzem pixels, mas a maior parte das skins é construída em tempo de execução por recoloração e acessórios procedurais.

| Personagem | Fonte atual | Slots renderizados | Slots vazios | Duplicações exatas observadas | Apoio atual | Resultado |
| --- | --- | ---: | ---: | ---: | --- | --- |
| Sapo | atlas PNG embutido | 240 | 0 | 0 | y=125 | 16 movimentos-base distintos; 15 skins ainda procedurais; normalizar para y=116 |
| Coelho | atlas PNG embutido | 240 | 0 | 0 | y=125 | 16 movimentos-base distintos; 15 skins ainda procedurais; normalizar para y=116 |
| Raposa | atlas PNG embutido | 240 | 0 | 0 | y=125 | 16 movimentos-base distintos; 15 skins ainda procedurais; normalizar para y=116 |
| Coruja | desenho procedural | 240 | 0 | 55 | y=122–127 | reutiliza estados; repouso/corrida/impulso e pousos precisam de movimentos próprios |
| Bruxa | desenho procedural | 240 | 0 | 165 | y=117 | apenas cinco silhuetas efetivamente distintas por skin; prioridade de correção estrutural |
| Tatu | desenho procedural | 240 | 0 | 86 | y=122–127 | reutiliza repouso, corrida, salto/queda e pouso; precisa de ciclo completo |

As contagens de duplicação acima consideram os pixels finais das 15 skins. Acessórios animados podem tornar dois quadros tecnicamente diferentes sem corrigir a repetição do corpo; portanto, a inspeção visual continua obrigatória.

## Continuidade observada

### Sapo, Coelho e Raposa

- Anatomia-base consistente dentro de cada personagem.
- Quatro poses de repouso, quatro de corrida e quatro de salto/queda legíveis.
- Pouso, olhar e dano distinguíveis.
- As skins atuais não são folhas autorais independentes: o motor pinta a pelagem/capa e desenha acessórios sobre o mesmo corpo.
- Elmos, coroas, chapéus, bolsas e escudos mudam de posição entre quadros por regras aproximadas; isso é aceitável como fallback, não como arte final V1.1.
- Todos os atlas-base usam apoio y=125 quando ampliados para 128×128; a produção V1.1 exige y=116.

### Coruja

- Silhueta e paleta são coerentes, mas vários estados reaproveitam o mesmo corpo.
- Os quadros `0,2,4,6,8` compartilham a mesma base em várias skins.
- Os quadros `12` e `13` são idênticos em várias skins.
- A batida de asas precisa separar impulso, subida, ápice e queda.

### Bruxa

- É o maior desvio técnico atual.
- Os quadros `0,1,2,3,4,6,14,15` reutilizam a mesma silhueta.
- Os quadros `8–11` reutilizam uma única pose aérea.
- Os quadros `12–13` são iguais.
- Corrida, dano, reação, salto e queda precisam ser redesenhados; recoloração não resolve.

### Tatu

- Casco e anatomia permanecem reconhecíveis.
- Muitos quadros de repouso, corrida e ar são repetidos.
- O peso do casco precisa aparecer em impulso, queda, impacto e recuperação.

## Situação do pacote local descrita no checklist

- Oficialmente contabilizado: 29/90 folhas de arte-base.
- Atlas preparados: 6/90.
- Atlas parciais: 3/90.
- Validados no motor: 0/90.
- Coelho: 15 folhas-base; cinco preparadas e dez estudos pendentes.
- Sapo: dez folhas-base, ainda pendentes de tratamento.
- Raposa: Real preparado; Aventureiro, Ninja e Mago parciais; Gelado era o próximo item.
- Coruja, Bruxa e Tatu: sem folhas V1.1 contabilizadas.

O arquivo `principe-v11-handoff-codex.zip` foi localizado e extraído fora da pasta pública do jogo em 29/11/2026. O manifesto foi conferido: 58/58 entradas existem e coincidem com seus SHA-256. Os três pacotes internos foram extraídos (516 arquivos). A triagem operacional por arco está em `ARCO-DE-GERACAO-V1.1.md`.

## Primeira produção Codex

`Raposa Gelado — study-v1`:

- fonte: 1254×1254, RGBA;
- 16/16 poses presentes;
- sem armas, cajados, escudos, mapas ou magia;
- atlas técnico derivado: 512×512;
- escala única: `0,35987261146496813`;
- 16/16 quadros ancorados em y=116;
- status: **rejeitado por divergência visual após comparação com a referência oficial**, não contabilizado e não integrado ao motor. A preparação técnica continua útil somente como evidência de pipeline; a folha artística deve ser refeita.

## Critérios de classificação ao importar o ZIP

1. `aprovada`: 16 estados corretos, fidelidade visual, alfa, escala e âncora válidos.
2. `correta mas não preparada`: arte consistente, porém ainda sem recorte/atlas/manifesto técnico.
3. `estudo a corrigir`: personagem e skin reconhecíveis, mas sequência, acessórios, anatomia, alfa ou alinhamento falham.
4. `rejeitada`: personagem/skin errados, catálogo agrupado, estados incompatíveis ou perda de identidade.
5. `faltante`: nenhuma fonte válida localizada.

## Próxima validação obrigatória

Importar e verificar o ZIP, reconciliar hashes e imagens com esta auditoria, classificar cada uma das 90 folhas e só então avançar a contagem oficial.
