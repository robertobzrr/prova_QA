/// <reference types="cypress" />

describe('Funcionalidade: Carrinho', () => {

    beforeEach(() => {
        cy.visit('/')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
    });

    context('Adicionar e remover produtos', () => {

        it('Deve adicionar um produto ao carrinho', () => {
            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
            cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
        });

        it('Deve adicionar dois produtos ao carrinho', () => {
            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
            cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
            cy.get('[data-test="shopping-cart-badge"]').should('have.text', '2')
        });

        it('Deve remover um produto do carrinho', () => {
            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
            cy.get('[data-test="shopping-cart-link"]').click()
            cy.get('[data-test="inventory-item"]').should('have.length', 1)
            cy.get('[data-test="remove-sauce-labs-backpack"]').click()
            cy.get('[data-test="inventory-item"]').should('not.exist')
            cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
        });

    });

    context('Finalizar compra', () => {

        it('Deve finalizar a compra com sucesso', () => {
            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
            cy.get('[data-test="shopping-cart-link"]').click()
            cy.get('[data-test="checkout"]').click()
            cy.get('[data-test="firstName"]').type('Joao')
            cy.get('[data-test="lastName"]').type('Silva')
            cy.get('[data-test="postalCode"]').type('60000000')
            cy.get('[data-test="continue"]').click()
            cy.get('[data-test="finish"]').click()
            cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!')
        });

    });

});
