describe('test suite', () => {
    it('test case', () => {
        cy.visit('https://the-internet.herokuapp.com/checkboxes')
        cy.get('input[type="checkbox"]').eq([0]).check()
    });

})