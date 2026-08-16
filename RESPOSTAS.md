# Respostas do LAB 01

Nome: 
Matricula:
Dupla (M2 em diante):

---

## M2 - Quem quebrou o painel

**Hash curto do commit que introduziu o erro:**
01ef93b

**Autor:**
Tarcisio Melo

**Data:**
15 de junho de junho

**Linha alterada (antes e depois):**

```
antes: return (leitura - 32) * 5 / 9;
depois: return leitura * 9 / 5 + 32;
```

---

## M3 - O segredo vazado

**O que voce esperava ver no `git status` e o que apareceu:**
Esperava que o arquivo deixasse de aparecer, porém ele continuou na lista de rastreados.

**Depois do push, alguem que clonar o repositorio ainda consegue ler a chave? Responda em duas linhas, explicando o motivo:**
Sim, ainda é possível ler a chave ao clonar o repositório, pois o Git baixa todo o histórico de commits, não apenas o estado atual. Então basta acessar o commit anterior à remoção para ver o arquivo com a chave ainda intacta.

---

## M4 - Colisao

**O que significavam os marcadores que apareceram dentro do arquivo:**

- `<<<<<<<` : marca o início do trecho conflitante e mostra a versão que já estava na branch atual (HEAD), no caso, a `main`, que já tinha recebido o merge da `painel-a`.
- `=======` : : é o divisor entre as duas versões em conflito — tudo antes dele é o lado de HEAD, tudo depois é o lado da branch que está sendo mesclada.
- `>>>>>>>` : marca o fim do trecho conflitante e mostra de qual branch veio a segunda versão, no caso a `painel-b`.

**Qual pedaco veio de quem, e qual titulo voces decidiram manter:**
O trecho acima do `=======` (HEAD) veio da branch `painel-a`, com o título "Painel da Linha 3 - Pessoa A editando o Título". O trecho abaixo veio da branch `painel-b`, com o título "Painel da Linha 3 - Pessoa B editando o Título". Decidi manter o título "Painel da Linha 3 - Conflito resolvido", combinando as duas versões e deixando explícito que o conflito foi tratado manualmente.
---

## Casa - Incidente na linha 3

**Hash do commit que quebrou o painel:**
47ce44b

**Hash do commit de revert:**
bfead71

**Por que `git revert` e nao `git reset` neste caso:**
Porque o `git revert` cria um novo commit que desfaz as mudanças problemáticas, preservando todo o histórico — importante porque o painel já está em produção e o commit já pode ter sido publicado ou puxado por outra pessoa. O `git reset` reescreveria o histórico (apagando o commit), o que é arriscado em uma branch compartilhada: pode causar divergência entre o repositório local e o remoto, ou até perda de rastreabilidade do que quebrou o painel.
