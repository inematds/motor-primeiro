# PLAYBOOK: Motor primeiro, da pasta vazia ao painel com teste

Guia (o que é e por que importa): https://inematds.github.io/motor-primeiro/guia/ · Kit pronto: https://github.com/inematds/motor-primeiro

## 1. O que você vai construir

Um painel que mostra até 100 mil pedidos em mapa 2D e em 3D, no navegador. As contas ficam num arquivo separado e testado, que a tela só lê. Assim a IA pode refazer o visual sem estragar os números.

```text
planilha CSV ──> motor.js (regras e contas) ──> teste.js prova cada regra
                     │ estado, só leitura
                     ├──> visual2d (mapa)
                     └──> visual3d (3D)  ──> index.html (botões e totais)
```

## 2. Antes de começar

- Node.js 18 ou mais novo, para o teste. Um navegador atual, para a tela.
- O 3D usa WebGL2, a parte do navegador que desenha em 3D.
- Claude Code ou Codex, se você quiser que a IA escreva o código. Você usa o plano que já tem. Copiar os arquivos prontos não custa nada.
- Testado em Linux com Chromium, em 12/12/2026.

## 3. A árvore final

```text
meu-painel/
├── motor.js      # regras e contas; não cita tela, cor nem 3D
├── teste.js      # 7 conferências do motor
├── exemplo.csv   # 12 pedidos para testar
├── visual.js     # mapa 2D e visual 3D; só leem o motor
└── index.html    # o painel: botões, totais e planilha
```

## 4. Passos

Quem faz: 🧠 você · ⚙️ script · 🤖 Claude Code ou Codex.

Cada passo tem dois caminhos: colar o pedido na IA ou copiar o arquivo pronto. Com a IA, o código sai diferente do nosso. O que precisa bater é a conferência.

### Passo 1: criar a pasta (🧠)

```bash
mkdir -p ~/projetos/meu-painel
cd ~/projetos/meu-painel
```

Conferência: `pwd` → termina em `meu-painel`.

### Passo 2: o motor e o teste (🤖 ou cópia)

Pedido para a IA. Troque o que está entre colchetes:

```text
Crie só o motor de [uma fila de pedidos da minha loja], em um arquivo motor.js sem nenhuma dependência. Ele lê a minha planilha em CSV pela coluna status e avisa o número de cada linha que não entendeu. Regras: [status feito, andando e atrasado; nenhum pedido some; mesma entrada, mesmo resultado]. O motor não pode citar tela, canvas, cor ou 3D. Crie um exemplo.csv com 12 linhas inventadas e um teste que rode com `node teste.js` e prove cada regra. Não faça interface. Pare quando os testes passarem e me mostre a saída.
```

Ou copie os arquivos do kit:

```bash
BASE=https://raw.githubusercontent.com/inematds/motor-primeiro/main/kit
curl -fsSLO "$BASE/motor.js"
curl -fsSLO "$BASE/teste.js"
curl -fsSLO "$BASE/exemplo.csv"
```

A regra que impede um pedido de sumir em silêncio, em `motor.js`:

```js
const g = GRUPOS.indexOf((campos(l, sep)[col] || '').trim().toLowerCase());
if (g < 0) recusadas.push(i + 2); else itens.push(g);
```

Conferência:

```bash
node teste.js
```

Saída esperada: pela cópia, sete linhas que começam com `ok` e uma linha `info` com o tempo do motor na sua máquina. Pela IA, um aviso de sucesso para cada regra que você pediu.

### Passo 3: o visual, sem tocar no motor (🤖 ou cópia)

Primeiro, nos dois caminhos, guarde uma cópia do motor e a impressão digital do arquivo:

```bash
cp motor.js motor.copia.js
sha256sum motor.js > motor.sha256
```

No Mac, use `shasum -a 256` no lugar de `sha256sum`, aqui e na conferência.

Pedido para a IA:

```text
O motor em motor.js está pronto e testado. Não altere esse arquivo. Crie um visual 3D no navegador que só leia o estado dele. Faça também um mapa 2D simples do mesmo estado, com um botão para trocar e outro para abrir a minha planilha, lida só no navegador. Mostre os totais na tela. Desenhe todas as peças em uma única chamada à placa de vídeo. Prove que trocar o visual não muda o motor: compare o estado antes e depois da troca. Rode os testes do motor de novo e me mostre o resultado com 1 mil, 10 mil e 100 mil peças.
```

Ou copie os arquivos do kit:

```bash
BASE=https://raw.githubusercontent.com/inematds/motor-primeiro/main/kit
curl -fsSLO "$BASE/visual.js"
curl -fsSLO "$BASE/index.html"
```

Conferência, parte 1, no terminal:

```bash
sha256sum -c motor.sha256
node teste.js
```

Saída esperada: `motor.js: OK` (ou `motor.js: SUCESSO`, em sistema em português) e o teste passando de novo, como no passo 2.

### Passo 4: abrir e provar a troca (🧠)

Abra `index.html` no navegador. Clique em **Pausar**, depois em **Mapa 2D** e em **Visual 3D**.

Conferência: os totais não mudam. Pela IA, os botões podem ter outro nome, e a prova é a que ela mostrou no pedido 2. Para a prova completa dos arquivos do kit, com o painel pausado, abra o console do navegador (F12) e cole:

```js
const antes = Motor.digital(m); ver('2'); ver('3'); antes === Motor.digital(m)
```

Saída esperada: `true`.

### Passo 5: usar a sua planilha (🧠)

Clique em **Abrir minha planilha** e escolha `exemplo.csv`.

Conferência: pela cópia, aparece "12 linhas lidas", com 7 feitos, 3 andando e 2 atrasados. Pela IA, o total tem de ser igual ao número de linhas do `exemplo.csv` que ela criou. Depois troque pela sua, com uma coluna `status`.

### Passo 6: a melhoria longa, com limite (🤖, opcional)

Pedido para a IA:

```text
Trabalhe por até [2 horas] melhorando só o visual. A cada rodada: abra no navegador, tire uma captura, aponte o pior defeito, corrija um por vez e compare com a versão anterior. Se piorou, volte. Os testes do motor precisam passar em toda rodada. Anote cada rodada em diario.md: o que mudou, quadros por segundo, o que ficou pior. Pare no prazo ou depois de três rodadas sem melhora. Não publique nada.
```

Conferência: `sha256sum -c motor.sha256` e `node teste.js` → o motor continua igual e o teste passa; `diario.md` tem uma entrada por rodada.

## 5. Agendamento e monitoramento

O kit não tem tarefa agendada nem serviço ligado. O painel roda só enquanto a página está aberta. No passo 6, o controle é o prazo do pedido e o `diario.md`. Para parar antes, interrompa a sessão da IA.

## 6. Quando der errado

| O que aparece | O que fazer |
|---|---|
| "Este navegador não tem WebGL2" | use o mapa 2D, ou abra em outro navegador com a aceleração de vídeo ligada |
| "Falta a coluna "status"" | o cabeçalho da planilha precisa ter uma coluna com esse nome exato |
| "Fora por status desconhecido: linhas…" | corrija essas linhas para `feito`, `andando` ou `atrasado` |
| Movimento travado | escolha 1000 peças, ou use o mapa 2D |
| A IA alterou `motor.js` no passo 3 | volte com `cp motor.copia.js motor.js` e repita o pedido 2, citando a regra |

## 7. Próximos passos

- Trocar os status: mude `GRUPOS` no motor, ajuste o teste e só depois as cores e os rótulos do visual.
- Trocar o assunto: chamados, entregas, vagas. O pedido 1 muda, o 2 e o 3 continuam iguais.
- Mostrar qual ponto é qual pedido: isso é regra nova. Comece pelo motor e por um teste.

Os arquivos, os comandos e as conferências dos passos 1 a 5 foram rodados numa pasta vazia em 12/12/2026, pelo caminho da cópia. O resultado dos pedidos feitos à IA pode variar.
