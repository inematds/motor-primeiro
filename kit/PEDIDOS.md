# Três pedidos, nesta ordem

Copie um de cada vez no Codex ou no Claude Code, dentro de uma pasta vazia. Troque o que está entre colchetes.

## 1. O motor, sem visual

> Crie só o motor de [uma fila de pedidos da minha loja], em um arquivo motor.js sem nenhuma dependência. Ele lê a minha planilha em CSV pela coluna status e avisa o número de cada linha que não entendeu. Regras: [status feito, andando e atrasado; nenhum pedido some; mesma entrada, mesmo resultado]. O motor não pode citar tela, canvas, cor ou 3D. Crie um exemplo.csv com 12 linhas inventadas e um teste que rode com `node teste.js` e prove cada regra. Não faça interface. Pare quando os testes passarem e me mostre a saída.

## 2. O visual, sem tocar no motor

> O motor em motor.js está pronto e testado. Não altere esse arquivo. Crie um visual 3D no navegador que só leia o estado dele. Faça também um mapa 2D simples do mesmo estado, com um botão para trocar e outro para abrir a minha planilha, lida só no navegador. Mostre os totais na tela. Desenhe todas as peças em uma única chamada à placa de vídeo. Prove que trocar o visual não muda o motor: compare o estado antes e depois da troca. Rode os testes do motor de novo e me mostre o resultado com 1 mil, 10 mil e 100 mil peças.

## 3. A melhoria longa, com limite

> Trabalhe por até [2 horas] melhorando só o visual. A cada rodada: abra no navegador, tire uma captura, aponte o pior defeito, corrija um por vez e compare com a versão anterior. Se piorou, volte. Os testes do motor precisam passar em toda rodada. Anote cada rodada em diario.md: o que mudou, quadros por segundo, o que ficou pior. Pare no prazo ou depois de três rodadas sem melhora. Não publique nada.
