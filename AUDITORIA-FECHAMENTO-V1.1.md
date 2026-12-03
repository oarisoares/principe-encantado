# V1.1 | Auditoria de fechamento

Ponto de partida: [main f7235ea](https://github.com/oarisoares/principe-encantado/commit/f7235ea001ae7ede9dcfe0ddf65e03a71d0b3d61), [Pages em produção](https://oarisoares.github.io/principe-encantado/) e [checklist master 31a5031](https://github.com/oarisoares/principe-encantado/blob/31a503181b8c95ffa85feb8053e0ade439a3d5b7/CHECKLIST-V1.1.md).

**Régua oficial: 13/34 completas, 21 em aberto.** Os 7 itens de arte-base e os 6 de refinamento técnico já estão formalmente encerrados. Não somar as 13 linhas de lapidação 05 nem o backlog de expansão ao denominador. Evidência em ramo candidato, homologação física e aprovação editorial não são sinônimos de publicação.

| ID | Evidência disponível | Falta aceitar |
| --- | --- | --- |
| 03.1 | Salão R5 publicado, 14 entradas e panorama contínuo. | Confirmar nitidez, legibilidade e junções no telefone; registrar aceite visual. |
| 03.2 | Nove ambientes novos mais a Galeria original, sem deslocar menus. | Conferir cada interior aberto, título, interação e arte no telefone. |
| 03.3 | Dois NPCs com 16 poses publicadas. | Aprovação de silhueta e movimento em tela pequena; não trocar design aprovado. |
| 03.4 | Iconografia e acabamento do UI Kit no candidato: molduras e estados reais ativo, bloqueado e vazio. | Aceitar estilo, validar os componentes restantes (molduras e estados), aprovar integração final. |
| 03.5 | Cinco perfis de navegador validaram o fluxo real do Salão até guarda-roupa, coleção e loja; botões e foco foram ajustados. | Revisar visualmente todos os menus reais e respectivos estados vazios, bloqueados e ativos. |
| 03.6 | 15 torres/45 planos/5 tilesets no público; Reinos IV/V com fundos únicos. | Conferir leitura e continuidade durante campanha real por toque. |
| 03.7 | 15 atlas implementados, famílias distintas e leitura de disparo preservada. | Validar legibilidade/antecipação e colisão por toque em aparelho. |
| 03.8 | Cinco chefes publicados, HP preservados e testados 3/4/5/5/6. | Validar as cinco lutas em campanha real; Urso está excluído desta versão. |
| 03.9 | Coleta, impacto e checkpoint usam atlases originais na candidata, com fallback; Coração da Sorte preservado. | Fechar a lista aprovada de itens/efeitos restantes; checar legibilidade e níveis sonoros. |
| 03.10 | Campanha canônica publicada, oito placas IV/V, locução canônica existente até ForestEnd. | Pré-produção R2 privada pronta (20 roteiros, 320 eventos e dois animáticos mudos); faltam elenco/voz, animação e faixa final. IV/V ainda são legendados se não houver faixa aprovada. |
| 03.11 | Príncipe e princesa humanos já têm rigs animados na campanha base. | Revisão de atuação, expressões, continuidade e arte no dispositivo; não gerar novos personagens sem direção. |
| 04.1 | Salão R5 no público: 14 entradas, teclado, toque emulado, posição de retorno. | Repetir no iPhone e Android físicos e verificar área segura e rotação. |
| 04.2 | Cinco formas, 20 trajes, 320 poses-fonte e QA de atlas existente. | Verificar em movimento as habilidades das cinco formas e o fluxo de troca/persistência dos trajes. |
| 04.3 | Menus/inventário/loja validaram débito Lunar de 1.000 gemas sem repetição, foco, contraste e estados, na candidata. | Revisar acabamento/cerimônias, todos os estados e navegação tocável em aparelho real. |
| 04.4 | 15/15 torres automatizadas, cinco chefes e 75 combinações de rota auditadas. | Campanha manual contínua por toque; anotar torre, forma e circunstância em qualquer impedimento. |
| 04.5 | Magos, arqueiros, guardas frágeis, Coração da Sorte e economia testados. | Aprovar equilíbrio de combate e requisitos de domínio sem fingir que cenário modelado é teste com jogadores. |
| 04.6 | Arte exclusiva das cinco zonas integrada na candidata, com transições e fallback; recordes e câmera testados separadamente. | Teste manual prolongado em iPhone e Android, com leitura de plataformas e transições. |
| 04.7 | Canon, render 4:3 com fallback, pausa/replay/legendas e seleção de áudio preservados. | Encaixar e reproduzir as crônicas finais sem compartilhar narração errada ou liberar trajetória fora das regras. |
| 04.8 | Exportação/restauração pela interface real passou do Chromium para WebKit com perfil iPhone; cancelamento, backup anterior, carteira, trajes e recordes preservados. | Teste físico em perfis descartáveis/dispositivos diferentes, sem usar save real como fixture. |
| 04.9 | Edge, Chromium móvel e WebKit perfil iPhone já testados. | Safari/iPhone e Chrome/Android físicos, instalar no início, abrir instalado, áudio após gesto, rotação, retorno e reabrir. |
| 04.10 | Publicação R5 confirmada; pós-hotfix visual já teve campanha automatizada passando. | Encerrar aceite de release só depois da homologação que restar acima, sem ocultar bloqueios nem mudar o histórico. |

## Evidências da candidata de fechamento

- Interface: dez telas reais em 320, 390, 768 e 1280 px no Edge e uma bateria no WebKit perfil iPhone, sem transbordamento ou recursos ausentes. 20 ícones distintos conferidos em uso; carteira tem fallback antigo se a arte oficial falha. Teclado e rótulos mantidos. Compras, desafios e guarda-roupa também passaram no teste de economia.
- Infinita: a câmera antiga parava em torno de Y=0 (reproduzido: jogador 1514 px acima do visor aos 100.151 m). A correção libera coordenadas negativas exclusivamente nesse modo. O teste acelerado usa as plataformas produzidas pelo motor, exige câmera e entidades limitadas até 120.000 m, salto real no final, 7 marcos/110 gemas sem duplicar e save da história intacto. O reposicionamento entre plataformas é uma fixture explícita para o estresse, não uma partida humana. Trilha visual exclusiva e teste físico longo ainda não encerrados.

### Lote seguinte integrado na candidata

[Teste conjunto em Chromium e WebKit](https://github.com/oarisoares/principe-encantado/actions/runs/47118621717) passou sem publicar. `node tools/test-release-poses-v110.cjs` valida as 320 poses dos 20 atlas e 200 escolhas de estado do renderizador, com Canvas simulado.

- Interface e inventário: [teste do lote em cinco perfis](https://github.com/oarisoares/principe-encantado/actions/runs/47111900266).
- Infinita: [teste do lote no Chromium e WebKit](https://github.com/oarisoares/principe-encantado/actions/runs/47112231789), fluxo real pelo Salão, salto/pausa/saída, inclusive recurso bloqueado ou atrasado. Emulação não equivale a telefone físico.
- Casos locais repetíveis no candidato: `node tools/test-campaign-forms-v110.cjs`, `node tools/test-progress-transfer-v110.cjs` e `node tools/test-reward-cues-v110.cjs`. Testam módulos reais com perfis descartáveis e Canvas/DOM simulados, não uma partida humana.
- Crônicas: mapa editorial privado com 300 entradas e 20 desfechos, dois animáticos sem voz. Os rascunhos narrativos não foram incluídos na branch pública. Adaptador do personagem/traje exatos integrado e testado com 20 combinações neutras em VM, sem registrar cenas nem vozes provisórias. [Piloto neutro no Cinema Real](https://github.com/oarisoares/principe-encantado/actions/runs/47121511712) exibiu Raposa/Lunar e registrou o fim em Chromium e WebKit; na falha simulada, retornou sem marcar. Próximo passo: cena editorial com encenação e voz aprovadas. Uma falha de mídia não marca a cena como assistida e não interrompe o jogo, verificado no teste de estado.

- **Primeiro piloto editorial:** render separado de 11,2 s em 4:3, com atlas do traje exato, dois enquadramentos, movimento próprio e legendas. Validado por decodificação e revisão de quadros. Sem faixa de voz aprovada e sem registro no jogo. O material de revisão não está no repositório e a régua oficial não muda.

- **Encenação em jogo (candidata):** dois planos no mesmo eixo, fundo existente e traje exato precedem a reprodução; não há quadro neutro intermediário. A ausência de cenário e o salto voluntário retornam sem marcar a crônica como assistida. Teste de navegação com diálogos neutros; legenda editorial, voz aprovada e registro de produção ficam fora da candidata.

## Roteiro de aceite

1. Em cada telefone, anotar aparelho, versão de SO/navegador e commit informado. Usar um perfil/teste independente, instalar pela opção nativa e reabrir pelo ícone. Não redefinir nem importar sobre um save que tenha valor.
2. Abrir Salão, caminhar de ponta a ponta, parar entre portas, usar a seta contextual perto/longe, conferir estados de desbloqueio e retorno do interior. Testar áudio após um toque, rotação e retorno do segundo plano.
3. Jogar campanha por toque até o final e reentrar no Modo Livre. Registrar impedimentos com mundo/torre, forma, traje, entrada, evento e print. Teste rápido de um reino não equivale ao aceite da campanha completa.
4. Fazer uma partida contínua da Infinita em cada aparelho, registrar altura/duração/forma e validar recorde ao sair e reabrir. Tentar confirmar pelo menos a primeira transição de zona com áudio e navegação fluidos. Relatar altura real, não aproximar números à força.
5. Exportar backup descartável num aparelho e importar no outro, checar fase, forma/traje, carteira e recordes sem duplicação. Preservar original. Não é possível marcar iPhone/Android físicos por emulação.
6. Aprovação editorial separada: repertório de 20 crônicas, vozes autorizadas, revisão final por cena e atenção à atuação de Príncipe/Princesa. Não usar o piloto nem vídeos de lançamento passados como substitutos desses aceites.

Nenhuma voz definitiva gerada ou presumida aprovada. Esta branch não muda publicação automática nem faz alterações no save de Ari.
