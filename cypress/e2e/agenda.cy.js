describe('Agenda de Contatos - Testes E2E', () => {
    const nome = 'Teste Cypress'
    const telefone = '999999999'
    const novoTelefone = '888888888'
    const email = 'teste@cypress.com'

    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')

        // Limpa contatos duplicados do mesmo nome, se existirem
        cy.get('body').then(($body) => {
            if ($body.find('.contato').length > 0) {
                cy.get('.contato').each(($el) => {
                    if ($el.text().includes(nome)) {
                        cy.wrap($el).find('button.delete').click()
                    }
                })
            }
        })
    })

    it('Deve adicionar um novo contato', () => {
        cy.get('input[placeholder="Nome"]').type(nome)
        cy.get('input[placeholder="Telefone"]').type(telefone)
        cy.get('input[placeholder="E-mail"]').type(email)
        cy.get('button.adicionar').click()

        // Verifica se o contato foi adicionado corretamente
        cy.contains(nome).should('exist')
        cy.contains(telefone).should('exist')
        cy.contains(email).should('exist')
    })

    it('Deve editar um contato existente', () => {
        // Adiciona o contato antes de editar (para garantir que ele existe)
        cy.get('input[placeholder="Nome"]').type(nome)
        cy.get('input[placeholder="Telefone"]').type(telefone)
        cy.get('input[placeholder="E-mail"]').type(email)
        cy.get('button.adicionar').click()

        // Aguarda o contato aparecer e clica no botão de editar
        cy.contains(nome)
            .parents('.contato')
            .find('button.edit')
            .click()

        // Altera o telefone e salva
        cy.get('input[placeholder="Telefone"]').clear().type(novoTelefone)
        cy.get('button.alterar').click()

        // Valida a alteração
        cy.contains(novoTelefone).should('exist')
    })

    it('Deve remover um contato', () => {
        // Garante que pelo menos um contato com o nome exista
        cy.contains(nome).should('exist')

        // Percorre todos os contatos renderizados na tela
        cy.get('.contato').each(($el) => {
            // Se o texto do contato contiver o nome desejado, deleta
            if ($el.text().includes(nome)) {
                cy.wrap($el).find('button.delete').click()
            }
        })

        // Agora espera que não exista mais nenhum contato com esse nome
        cy.contains(nome).should('not.exist')
    })
})
