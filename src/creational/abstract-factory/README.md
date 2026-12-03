# Abstract Factory

Implementação em TypeScript do padrão **Abstract Factory** (Fábrica Abstrata).

## O que o padrão faz

O Abstract Factory fornece uma interface para criar **famílias de objetos relacionados ou
dependentes sem especificar suas classes concretas**. O código cliente conversa apenas com
abstrações (`GUIFactory`, `Button`, `Checkbox`) e recebe, de uma fábrica concreta, um
conjunto de produtos que pertencem à mesma família.

Neste exemplo há duas famílias de produtos — botões e checkboxes — e duas fábricas
concretas, **Windows** e **Mac**:

```
GUIFactory (fábrica abstrata)
├── WindowsFactory → WindowsButton + WindowsCheckbox   (família Windows)
└── MacFactory     → MacButton + MacCheckbox           (família Mac)

Button (produto abstrato A)        Checkbox (produto abstrato B)
├── WindowsButton                  ├── WindowsCheckbox
└── MacButton                      └── MacCheckbox
```

A função `clientCode(factory)` em `Client.ts` funciona com **qualquer** `GUIFactory`,
sem conhecer a família concreta escolhida.

## Estrutura

- `GUIFactory.ts` — interface da fábrica abstrata (`createButton()`, `createCheckbox()`).
- `WindowsFactory.ts` / `MacFactory.ts` — fábricas concretas.
- `Button.ts` / `Checkbox.ts` — interfaces dos produtos abstratos.
- `WindowsButton.ts` / `WindowsCheckbox.ts` — produtos concretos da família Windows.
- `MacButton.ts` / `MacCheckbox.ts` — produtos concretos da família Mac.
- `Client.ts` — código cliente que usa apenas as abstrações.
- `index.ts` — demonstração de uso (`runDemo`).
- `abstract-factory.test.ts` — testes unitários.

## Quando usar

- Quando o sistema precisa ser independente de como seus produtos são criados, compostos
  ou representados.
- Quando você precisa de **famílias de objetos relacionados** e quer garantir que produtos
  de uma mesma família sejam usados juntos (ex.: botão Windows com checkbox Windows).
- Quando a biblioteca deve expor apenas interfaces e esconder as classes concretas do
  código cliente.
- Quando você precisa **trocar facilmente a família de produtos** (ex.: tema claro/escuro,
  Windows/Mac, provedor de pagamento A/B) sem reescrever o código cliente.

## Benefícios

- **Consistência de família:** produtos incompatíveis da mesma família não se misturam.
- **Desacoplamento:** o cliente depende de abstrações, não de classes concretas.
- **Abertura para extensão:** uma nova família é adicionada com uma nova fábrica concreta,
  sem alterar o código cliente (princípio Open/Closed).
- **Criação centralizada:** a lógica de instanciação fica em um único lugar.
- Combina bem com injeção de dependência: a fábrica pode ser fornecida externamente.

## Desvantagens

- **Mais código:** cada nova família exige uma fábrica e um conjunto completo de produtos.
- **Mais complexidade:** pode ser excessivo para sistemas com uma única família de produtos.
- Adicionar um **novo tipo de produto** exige alterar a interface da fábrica abstrata e
  todas as fábricas concretas.

## Casos de uso reais

- Kits de interface por plataforma/tema (ex.: widgets Windows/Mac/Linux, claro/escuro).
- Suporte a múltiplos bancos de dados ou drivers de conexão por ambiente.
- Temas/aparência de componentes de UI selecionados em tempo de execução.
- Suporte a múltiplos provedores de serviços (ex.: pagamento, armazenamento em nuvem,
  mensageria) com implementações por provedor.
- Portabilidade entre sistemas operacionais ou regiões (ex.: formato de data/moeda,
  layout localizado).

## Como executar

```bash
# a partir da raiz do projeto (runtime Bun)
bun run src/creational/abstract-factory/index.ts
```

## Testes

```bash
bun test src/creational/abstract-factory
```

Os testes verificam que:

- cada fábrica concreta cria os **tipos corretos de produto** e da **mesma família**;
- os produtos funcionam como esperado (`render()` / `paint()`);
- o mesmo código cliente funciona com qualquer fábrica e **trocar de fábrica troca a
  família inteira** de produtos;
- uma fábrica customizada pode ser plugada sem alterar o cliente.
