# Motor primeiro

[![Motor primeiro: a IA muda só a tela](guia/assets/banner.jpg)](https://inematds.github.io/motor-primeiro/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

**A IA muda a tela, não as contas.** Você quer um painel bonito para os seus pedidos, tarefas ou fila, sem medo de a IA estragar os números. O motor é a parte que guarda as regras e faz as contas. O visual é só o que aparece na tela. Este kit grátis separa os dois. Ele traz um painel de teste com os mesmos pedidos em mapa 2D e em 3D, três pedidos prontos para colar na IA e um teste que confere as regras. Para ver o painel, basta o navegador. Para fazer o seu, use o Claude Code ou o Codex.

## 📖 Guia de uso

Guia completo, sem nada técnico: **https://inematds.github.io/motor-primeiro/guia/**

- Painel de teste no navegador: https://inematds.github.io/motor-primeiro/kit/
- Os três pedidos: [kit/PEDIDOS.md](kit/PEDIDOS.md)
- Construir do zero: [PLAYBOOK.md](PLAYBOOK.md)

## Para começar sem programar

Crie uma pasta vazia, abra nela o Claude Code ou o Codex e cole:

```text
Leia o repositório https://github.com/inematds/motor-primeiro (o README, o PLAYBOOK.md e o kit/PEDIDOS.md). Me explique em linguagem simples a ideia de fazer o motor primeiro e o visual depois. Não crie nada antes do meu sim.

Depois me pergunte, uma coisa de cada vez: o que eu quero acompanhar (pedidos, tarefas, fila), quais são os status e quais regras nunca podem quebrar.

Com o meu sim, siga os pedidos do kit/PEDIDOS.md na ordem, com as minhas respostas:
1) crie só o motor, que lê a minha planilha pela coluna status e avisa as linhas que não entendeu, e um teste para cada regra; não faça nenhuma tela; rode o teste, me mostre a saída e espere o meu sim;
2) crie o visual em 2D e em 3D, com os totais e um botão para eu abrir a minha planilha, sem alterar o motor; prove que trocar de visual não muda os números e rode o teste de novo;
3) só se eu pedir, melhore o visual por um prazo que eu escolher e pare quando não melhorar mais.

Não publique nada e não envie os meus dados para nenhum serviço.
```

## De onde vem

A ordem de trabalho vem do [vídeo em que o Wes Roth](https://www.youtube.com/watch?v=KuKJjWeTKxw) testa o GPT-6.3 Astra num jogo espacial. Segundo o relato dele:

- de manhã, o jogo era um mapa 2D; cerca de 30 minutos depois do pedido, estava em 3D;
- a cena do porta-drones levou de 10 a 15 minutos e pôs 100 mil drones na tela, que não são controlados um a um;
- o motor e parte das artes já existiam, e o jogo é um protótipo.

O código deste kit é do INEMA. Não usamos código nem imagens do jogo dele.

## O que o kit não faz

- Não é um sistema de pedidos: mostra quantos há em cada status, mas não edita, não salva e não diz qual ponto é qual cliente.
- Não promete a mesma velocidade em todo aparelho. As medidas abaixo são da nossa máquina.
- Só aceita os status `feito`, `andando` e `atrasado`. Linha com outro valor fica fora da conta e é avisada pelo número.

## Quanto custa

O guia, o kit e o painel de teste são grátis e abrem no navegador. Para criar o seu painel, você usa o Claude Code ou o Codex, que podem exigir plano pago: confira o preço no site oficial. O kit não chama nenhum serviço que cobre por uso.

- **🧠 IA:** O Claude Code ou o Codex escreve o motor, o teste e o visual a partir dos pedidos prontos. Isso gasta o limite do seu plano.
- **⚙️ Programa, sem IA:** O painel abre no navegador e lê a sua planilha ali mesmo, sem enviar. O teste roda no Node.js, que é grátis. Nada disso gasta IA.

## O que vem no kit

Este kit serve para você ver seus pedidos ou tarefas num painel em 2D e 3D e fazer o seu com a IA, com as contas separadas da tela e conferidas por um teste. Para isso, você recebe:

**As peças principais**

- **[Painel de teste](kit/index.html)**: mostra cada pedido como um ponto colorido, com os totais de feitos, andando e atrasados, e deixa pausar o movimento.
- **[Mapa 2D e visual 3D](kit/visual.js)**: desenha os mesmos pedidos de dois jeitos; você troca com um clique e os totais continuam iguais.
- **[Motor das contas](kit/motor.js)**: lê a coluna status da planilha, conta os pedidos e separa o número das linhas que não entendeu.
- **[Três pedidos prontos para a IA](kit/PEDIDOS.md)**: dizem o que pedir, em ordem: primeiro o motor, depois o visual e, se quiser, uma melhoria com prazo.

**O que vem junto**

- **[Teste do motor](kit/teste.js)**: faz 7 conferências das regras do motor e mede a velocidade dele; precisa do Node.js, um programa grátis.
- **[Planilha de exemplo](kit/exemplo.csv)**: traz 12 pedidos inventados para você testar o painel e ver como montar a sua planilha.
- **[Playbook, o passo a passo](PLAYBOOK.md)**: ensina a ir da pasta vazia ao painel pronto, com uma conferência por passo e o que fazer quando der errado.

---

## Instalação técnica

### Pré-requisitos

- Painel: um navegador atual. O visual 3D usa WebGL2, a parte do navegador que desenha em 3D. Sem ela, o mapa 2D continua funcionando.
- Testes: Node.js 18 ou mais novo. Nenhuma dependência.
- Testado em Linux com Chromium, em 12/12/2026.

### Baixar, testar e abrir

```bash
git clone https://github.com/inematds/motor-primeiro.git
cd motor-primeiro
node kit/teste.js
```

Depois abra `kit/index.html` no navegador. Não precisa de servidor.

### Sua planilha

CSV com cabeçalho e uma coluna `status`, separado por vírgula ou ponto e vírgula, com até 100 mil linhas. Modelo: [kit/exemplo.csv](kit/exemplo.csv). O arquivo é lido dentro do navegador e não é enviado.

### Como funciona por dentro

1. `lerCSV` lê a planilha e separa as linhas com status desconhecido.
2. `criar` monta o estado: status, posição e velocidade de cada peça. A mesma semente dá sempre o mesmo resultado.
3. `passo` avança o movimento. `contar` devolve os totais.
4. `visual2d` e `visual3d` recebem o estado e só desenham. O 3D desenha todas as peças numa chamada só à placa de vídeo.
5. `digital` resume as posições num código curto. Comparar o código antes e depois da troca prova que o visual não mexeu no motor.

### Testes

`node kit/teste.js` faz 7 conferências: mesma semente dá o mesmo resultado; semente diferente dá resultado diferente; nenhuma peça some; status desconhecido é avisado; planilha sem a coluna `status` é recusada; a planilha de exemplo é lida; o motor não cita a tela. A última linha mede o tempo do motor com 100 mil peças.

### Medido

Em 12/12/2026, num computador com chip NVIDIA GB10 e navegador Chromium:

| Medida | Resultado |
|---|---|
| 100 mil peças em 3D | 60 quadros por segundo |
| Um passo do motor com 100 mil peças | 3,2 ms |
| Trocar 3D → 2D → 3D com o motor pausado | impressão digital igual |

### Arquivos

| Arquivo | O que é |
|---|---|
| `kit/motor.js` | as regras e as contas; não conhece a tela |
| `kit/visual.js` | o mapa 2D e o visual 3D; só leem o motor |
| `kit/index.html` | o painel de teste |
| `kit/teste.js` | as 7 conferências |
| `kit/exemplo.csv` | planilha de exemplo com 12 pedidos |
| `kit/PEDIDOS.md` | os três pedidos para colar na IA |
| `PLAYBOOK.md` | da pasta vazia ao painel funcionando |
| `guia/` | a página do guia em PT, EN e ES |

## O processo, do início ao fim

Quem faz: 🧠 você numa sessão com a IA · ⚙️ script · 🤖 `claude -p` (não usado neste kit).

| # | Passo | Comando | Quem |
|---|---|---|---|
| 1 | Ver a ideia funcionando | abrir https://inematds.github.io/motor-primeiro/kit/ | 🧠 |
| 2 | Baixar o kit | `git clone https://github.com/inematds/motor-primeiro.git` | ⚙️ |
| 3 | Conferir o motor | `node kit/teste.js` | ⚙️ |
| 4 | Pedir o seu motor, com as suas regras | pedido 1 de `kit/PEDIDOS.md` | 🧠 |
| 5 | Pedir o visual, sem tocar no motor | pedido 2 de `kit/PEDIDOS.md` | 🧠 |
| 6 | (opcional) Melhorar o visual com prazo | pedido 3 de `kit/PEDIDOS.md` | 🧠 |
| 7 | (manutenção) Publicar mudança | `git push` → o GitHub Pages publica `guia/` e `kit/` | ⚙️ |

**INEMA.CLUB** · https://inema.club
