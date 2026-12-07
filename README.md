# Prova 02 - Cypress

Automação de testes E2E com Cypress (Mocha: `describe`, `context`, `it`) no site **SauceDemo** (https://www.saucedemo.com).

## Regras de negócio

**Login**
- RN01: Usuário com credenciais válidas (`standard_user` / `secret_sauce`) deve acessar a página de produtos (`/inventory.html`).
- RN02: Usuário e senha que não correspondem a um usuário cadastrado devem exibir a mensagem `Epic sadface: Username and password do not match any user in this service`.
- RN03: Usuário bloqueado (`locked_out_user`) não pode acessar o sistema e deve ver a mensagem `Epic sadface: Sorry, this user has been locked out.`
- RN04: O campo de usuário é obrigatório; ao enviar o formulário vazio deve ser exibida a mensagem `Epic sadface: Username is required`.

**Carrinho**
- RN05: Ao adicionar um produto, o ícone do carrinho deve exibir a quantidade de itens adicionados.
- RN06: Ao remover um produto do carrinho, ele deve deixar de ser listado e o contador do carrinho deve ser atualizado (desaparecendo quando o carrinho fica vazio).
- RN07: Para finalizar a compra, o usuário deve informar nome, sobrenome e CEP; ao concluir, deve ser exibida a mensagem `Thank you for your order!`.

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
