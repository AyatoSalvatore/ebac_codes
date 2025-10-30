describe('Agenda de Contatos - Testes E2E', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve incluir um novo contato', () => {
        cy.contains('button', /Adicionar|\+/i, { timeout: 8000 }).click()

        cy.get('input[placeholder="Nome"]').type('Teste Cypress')
        cy.get('input[placeholder="E-mail"]').type('teste@cypress.com')
        cy.get('input[placeholder="Telefone"]').type('11999999999')

        cy.get('input[placeholder="Telefone"]').type('{enter}')

        cy.contains('Teste Cypress').should('exist')
        cy.contains('11999999999').should('exist')
    })

    it('Deve remover um contato específico', () => {
        cy.contains('Teste Cypress', { timeout: 10000 })
            .should('exist')
            .then(($el) => {
                cy.wrap($el)
                    .parentsUntil('body')
                    .find('button.delete')
                    .first()
                    .click()
            })

        cy.wait(500)

        cy.contains('Teste Cypress').should('not.exist')
    })
})