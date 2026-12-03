# Homologação em iPhone e Android — Príncipe Encantado V1.1

## Preparação

1. Baixe o ZIP `prince-v11-integration-runtime` do GitHub Actions e confira a revisão em `SOURCE-COMMIT.txt`. Anote a revisão, modelo do aparelho e versão do sistema/navegador.
2. Sirva os arquivos descompactados por HTTPS em uma **origem de teste separada** da versão pública. Outro caminho no mesmo domínio não isola o save. Não faça upload para o site público nem use o save real.
3. Abra no Safari do iPhone e no Chrome do Android, não no visualizador interno do ChatGPT. Comece sem save de teste. Se o aparelho tem restrição de mídia, anote modo silencioso, volume e saída (alto-falante ou Bluetooth) antes de interpretar o resultado.
4. A interface foi validada no Edge e no Playwright WebKit em Windows. **Isso não substitui estes passos em aparelho físico, inclusive a confirmação de instalação.**

## Roteiro por aparelho (10–15 minutos)

| Passo | Faça | Esperado |
| --- | --- | --- |
| 1. Entrar | No Salão Real, caminhe por gesto e abra a primeira torre. Gire o telefone durante o jogo e retorne ao retrato. | Salão responde; torre volta ao enquadramento vertical, sem tela preta, corte de controles ou salto involuntário. |
| 2. Filme e saída temporária | No prólogo, confira legenda e locução. Envie o app ao fundo por 5 segundos e volte. | Locução e quadro pausam; não entra a fala seguinte. A reprodução só retoma ao tocar em Continuar. |
| 3. Narração e som | Pause, desligue e religue a narração. Retome, escute uma fala, pule o filme e faça um salto. | Quando pausado não fica “Carregando”. No retorno, fala e legenda correspondem; som da torre não compete com voz após pular. Se mudo, compare alto-falante/Bluetooth e os estados do botão e volume do aparelho. |
| 4. Dois controles | Faça um salto por toque e um arraste horizontal. Pause, ligue “Botões”, toque na área vazia e depois em Pular. | Arrastar não dispara salto; com Botões ligado o campo não salta, só Pular; soltar esquerda/direita para o movimento. |
| 5. Persistência | Conclua uma primeira torre ou altere a preferência de controle; recarregue e depois feche/abra o navegador. | A preferência e o progresso de teste permanecem. A continuação mostra a torre e filme corretos; não precisa tocar de novo na introdução errada. |
| 6. Instalar | Safari: Compartilhar → Adicionar à Tela de Início → Abrir como App da Web (se aparecer). Android: menu do Chrome → Instalar ou Adicionar à tela inicial. Abra pelo ícone e repita o passo 2. | Atalho abre o jogo sem tela preta; mostra fluxo correto na versão instalada. Anote se o sistema isolou a storage do app instalado da aba. |
| 7. Transferir | Em **Instalar / transferir progresso**, exporte o progresso de teste, copie-o e restaure no outro contexto de teste. Primeiro cancele a confirmação, depois aceite. | Cancelar preserva o progresso anterior; aceitar restaura sem apagar o backup, com mesmo saldo, torre e recorde da Infinita (se houver). |
| 8. Reload sob atualização | Em uma atualização de teste no mesmo host HTTPS privado, abra a nova revisão e volte ao Salão. | O jogo usa a versão nova sem misturar arquivos antigos e o save permanece. Sem internet, não use este teste de atualização para concluir que o jogo roda offline. |

Se algo falhar, registre aparelho, versão, passo, resultado, console se disponível e um print ou clipe curto do estado. Não marque como homologado apenas porque o link abriu. Nenhuma promoção para `main` ou publicação faz parte deste QA.

## Repetir o teste automático WebKit

Com Node e Playwright instalados, rode `npx playwright install webkit` e `node tools/test-mobile-webkit-v110.cjs <pasta-do-runtime-descompactada>`. Se o projeto usar `playwright-core` fora do checkout, a variável `PLAYWRIGHT_MODULE` pode apontar para ele. `QA_SCREENSHOT_DIR` é opcional. O teste sobe um servidor de loopback e usa somente saves descartáveis; não usa a conta, a aba ou o progresso pessoal de ninguém.
