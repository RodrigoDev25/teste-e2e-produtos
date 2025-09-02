describe("Tela de login", () => {
    beforeEach(() => {
        cy.visit("http://127.0.0.1:5500/index.html")
    })

    it("Cadastro de Produtos", () => {
        cy.get("#nome").type("nome")
        cy.get("#descricao").type("descricao")
        cy.get("#categoria").type("categoria")

        cy.get("#bSubmit").click()
        cy.get("#mensagem").should("contain", "Produto cadastrado com sucesso")
    })

})