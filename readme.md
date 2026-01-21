# Decorator (Design Pattern) — Node.js + TypeScript

O **Decorator** é um padrão estrutural que permite **adicionar comportamentos/recursos a um objeto dinamicamente**, “embrulhando” (wrapping) esse objeto com camadas extras — **sem** alterar a classe original e **sem** explodir herança.

---

## Ideia central

Em vez de criar várias subclasses:

- `Coffee`
- `CoffeeWithMilk`
- `CoffeeWithMilkAndSugar`
- `CoffeeWithMilkSugarCinnamon`…

…você cria decorators que podem ser **combinados**:

`MilkDecorator(Coffee)` → `SugarDecorator(MilkDecorator(Coffee))` → etc.

---

## Quando usar

Use Decorator quando:

- Você tem **várias combinações** de “extras” (features) que seriam difíceis com herança.
- Você quer adicionar comportamento de forma **componível** (pipeline).
- Você quer seguir **Open/Closed Principle**: estender sem modificar.

Exemplos:

- Cobranças: frete, embalagem, seguro, cupom, taxa de serviço
- Logs/telemetria/caching em serviços
- Middleware em HTTP (conceito parecido)

---

## Vantagens e desvantagens

### Vantagens
- Composição flexível (combinações “infinitas”)
- Evita “árvore de herança” gigante
- Fácil adicionar novos extras (novo decorator)

### Desvantagens
- Mais objetos/camadas para debugar
- Pode ficar confuso se você encadear demais sem padronizar

---
