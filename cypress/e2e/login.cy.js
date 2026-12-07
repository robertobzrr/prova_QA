/// <reference types="cypress" />

describe('Funcionalidade: Login', () => {

    beforeEach(() => {
        cy.visit('/')
    });

    context('Login com sucesso', () => {

        it('Deve logar com usuário e senha válidos', () => {
            cy.get('[data-test="username"]').type('standard_user')
            cy.get('[data-test="password"]').type('secret_sauce')
            cy.get('[data-test="login-button"]').click()
            cy.url().should('include', '/inventory.html')
            cy.get('[data-test="title"]').should('have.text', 'Products')
        });

    });

    context('Login com falha', () => {

        it('Deve mostrar erro com senha inválida', () => {
            cy.get('[data-test="username"]').type('standard_user')
            cy.get('[data-test="password"]').type('senha_errada')
            cy.get('[data-test="login-button"]').click()
            cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username and password do not match any user in this service')
        });

        it('Deve mostrar erro com usuário bloqueado', () => {
            cy.get('[data-test="username"]').type('locked_out_user')
            cy.get('[data-test="password"]').type('secret_sauce')
            cy.get('[data-test="login-button"]').click()
            cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Sorry, this user has been locked out.')
        });

        it('Deve mostrar erro com campos vazios', () => {
            cy.get('[data-test="login-button"]').click()
            cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username is required')
        });

    });

});
