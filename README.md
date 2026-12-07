# Prova 02 - Cypress

Automação de testes E2E com Cypress (Mocha: `describe`, `context`, `it`) no site **SauceDemo** (https://www.saucedemo.com).

## Funcionalidades testadas (8 testes)

**Login** (`cypress/e2e/login.cy.js`)
1. Logar com usuário e senha válidos
2. Erro com senha inválida
3. Erro com usuário bloqueado
4. Erro com campos vazios

**Carrinho** (`cypress/e2e/carrinho.cy.js`)
5. Adicionar um produto ao carrinho
6. Adicionar dois produtos ao carrinho
7. Remover um produto do carrinho
8. Finalizar a compra com sucesso

Sem `cy.wait()` fixo: os testes usam o retry nativo do Cypress com asserções (`should`) e seletores `data-test`.

## Como rodar

```bash
npm install
npx cypress open   # modo interativo
npx cypress run    # modo headless
```
