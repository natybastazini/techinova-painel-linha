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

- `<<<<<<<` :
- `=======` :
- `>>>>>>>` :

**Qual pedaco veio de quem, e qual titulo voces decidiram manter:**

---

## Casa - Incidente na linha 3

**Hash do commit que quebrou o painel:**

**Hash do commit de revert:**

**Por que `git revert` e nao `git reset` neste caso:**
