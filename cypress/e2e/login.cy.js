describe('Login' , () => {
    it('Login con credenciales de standar user', () => {
     cy.login('standard_user', 'secret_sauce')
        
    });

})