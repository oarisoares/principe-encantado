# V1.1 | Auditoria de fechamento

Ponto de partida: [main f7235ea](https://github.com/oarisoares/principe-encantado/commit/f7235ea001ae7ede9dcfe0ddf65e03a71d0b3d61), [Pages em produção](https://oarisoares.github.io/principe-encantado/) e [checklist master 31a5031](https://github.com/oarisoares/principe-encantado/blob/31a503181b8c95ffa85feb8053e0ade439a3d5b7/CHECKLIST-V1.1.md).

**Régua oficial: 13/34 completas, 21 em aberto.** Os 7 itens de arte-base e os 6 de refinamento técnico já estão formalmente encerrados. Não somar as 13 linhas de lapidação 05 nem o backlog de expansão ao denominador. Evidência em ramo candidato, homologação física e aprovação editorial não são sinônimos de publicação.

| ID | Evidência disponível | Falta aceitar |
| --- | --- | --- |
| 03.1 | Salão R5 publicado, 14 entradas e panorama contínuo. | Confirmar nitidez, legibilidade e junções no telefone; registrar aceite visual. |
| 03.2 | Nove ambientes novos mais a Galeria original, sem deslocar menus. | Conferir cada interior aberto, título, interação e arte no telefone. |
| 03.3 | Dois NPCs com 16 poses publicadas. | Aprovação de silhueta e movimento em tela pequena; não trocar design aprovado. |
| 03.4 | Fontes R1 recuperadas; iconografia agora ligada às telas reais na candidata, com fallback. | Aceitar estilo, validar os componentes restantes (molduras e estados), aprovar integração final. |
| 03.5 | Telas e fluxo reais são a referência, não os 20 protótipos com dados fictícios. | Revisar visualmente todos os menus reais e respectivos estados vazios, bloqueados e ativos. |
| 03.6 | 15 torres/45 planos/5 tilesets no público; Reinos IV/V com fundos únicos. | Conferir leitura e continuidade durante campanha real por toque. |
| 03.7 | 15 atlas implementados, famílias distintas e leitura de disparo preservada. | Validar legibilidade/antecipação e colisão por toque em aparelho. |
| 03.8 | Cinco chefes publicados, HP preservados e testados 3/4/5/5/6. | Validar as cinco lutas em campanha real; Urso está excluído desta versão. |
| 03.9 | Coleção, efeitos de coleta, impacto e checkpoint, Coração da Sorte já funcionam. | Fechar a lista aprovada de itens/efeitos restantes; checar legibilidade e níveis sonoros. |
| 03.10 | Campanha canônica publicada, oito placas IV/V, locução canônica existente até ForestEnd. | Produzir/revisar roteiro, elenco/voz com uso autorizado, encenação e faixa final das 20 crônicas. IV/V ainda são legendados se não houver faixa aprovada. |
| 03.11 | Príncipe e princesa humanos já têm rigs animados na campanha base. | Revisão de atuação, expressões, continuidade e arte no dispositivo; não gerar novos personagens sem direção. |
| 04.1 | Salão R5 no público: 14 entradas, teclado, toque emulado, posição de retorno. | Repetir no iPhone e Android físicos e verificar área segura e rotação. |
| 04.2 | Cinco formas, 20 trajes, 320 poses-fonte e QA de atlas existente. | Verificar em movimento as habilidades das cinco formas e o fluxo de troca/persistência dos trajes. |
| 04.3 | Menus/inventário/loja/recompensas/seletores usam dados reais; há uma candidata do UI Kit. | Revisar acabamento/cerimônias, todos os estados e navegação tocável em aparelho real. |
| 04.4 | 15/15 torres automatizadas, cinco chefes e 75 combinações de rota auditadas. | Campanha manual contínua por toque; anotar torre, forma e circunstância em qualquer impedimento. |
| 04.5 | Magos, arqueiros, guardas frágeis, Coração da Sorte e economia testados. | Aprovar equilíbrio de combate e requisitos de domínio sem fingir que cenário modelado é teste com jogadores. |
| 04.6 | Infinita, recordes, cinco zonas e recompensas reais, primeira prova curta/10 mil plataformas. | Arte própria do percurso e teste manual prolongado em aparelho; ver teste técnico separado. |
| 04.7 | Canon, render 4:3 com fallback, pausa/replay/legendas e seleção de áudio preservados. | Encaixar e reproduzir as crônicas finais sem compartilhar narração errada ou liberar trajetória fora das regras. |
| 04.8 | Migração v12/v15, cópia exata de teste e fluxo de exportar/importar existentes; save de atualização visual e rollback conferidos. | Teste físico em perfis descartáveis/dispositivos diferentes, sem usar save real como fixture. |
| 04.9 | Edge, Chromium móvel e WebKit perfil iPhone já testados. | Safari/iPhone e Chrome/Android físicos, instalar no início, abrir instalado, áudio após gesto, rotação, retorno e reabrir. |
| 04.10 | Publicação R5 confirmada; pós-hotfix visual já teve campanha automatizada passando. | Encerrar aceite de release só depois da homologação que restar acima, sem ocultar bloqueios nem mudar o histórico. |

## Evidências da candidata de fechamento

- Interface: dez telas reais em 320, 390, 768 e 1280 px no Edge e uma bateria no WebKit perfil iPhone, sem transbordamento ou recursos ausentes. 20 ícones distintos conferidos em uso; carteira tem fallback antigo se a arte oficial falha. Teclado e rótulos mantidos. Compras, desafios e guarda-roupa também passaram no teste de economia.
- Infinita: a câmera antiga parava em torno de Y=0 (reproduzido: jogador 1514 px acima do visor aos 100.151 m). A correção libera coordenadas negativas exclusivamente nesse modo. O teste acelerado usa as plataformas produzidas pelo motor, exige câmera e entidades limitadas até 120.000 m, salto real no final, 7 marcos/110 gemas sem duplicar e save da história intacto. O reposicionamento entre plataformas é uma fixture explícita para o estresse, não uma partida humana. Trilha visual exclusiva e teste físico longo ainda não encerrados.

## Roteiro de aceite

1. Em cada telefone, anotar aparelho, versão de SO/navegador e commit informado. Usar um perfil/teste independente, instalar pela opção nativa e reabrir pelo ícone. Não redefinir nem importar sobre um save que tenha valor.
2. Abrir Salão, caminhar de ponta a ponta, parar entre portas, usar a seta contextual perto/longe, conferir estados de desbloqueio e retorno do interior. Testar áudio após um toque, rotação e retorno do segundo plano.
3. Jogar campanha por toque até o final e reentrar no Modo Livre. Registrar impedimentos com mundo/torre, forma, traje, entrada, evento e print. Teste rápido de um reino não equivale ao aceite da campanha completa.
4. Fazer uma partida contínua da Infinita em cada aparelho, registrar altura/duração/forma e validar recorde ao sair e reabrir. Tentar confirmar pelo menos a primeira transição de zona com áudio e navegação fluidos. Relatar altura real, não aproximar números à força.
5. Exportar backup descartável num aparelho e importar no outro, checar fase, forma/traje, carteira e recordes sem duplicação. Preservar original. Não é possível marcar iPhone/Android físicos por emulação.
6. Aprovação editorial separada: repertório de 20 crônicas, vozes autorizadas, revisão final por cena e atenção à atuação de Príncipe/Princesa. Não usar o piloto nem vídeos de lançamento passados como substitutos desses aceites.

Nenhuma voz definitiva gerada ou presumida aprovada. Esta branch não muda publicação automática nem faz alterações no save de Ari.
