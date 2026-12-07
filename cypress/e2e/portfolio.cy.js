
describe('Portfolio E2E', () => {

  it('loads the home page and navigates to projects', () => {
    cy.visit('/');
    cy.contains('h1', 'Ting-Yang Chou').should('be.visible');
    cy.wait(1500);

    cy.contains('a', 'View My Projects').click();
    cy.location('pathname').should('eq', '/projects');
    cy.wait(1500);
  });

  it('opens account and contact pages', () => {
    cy.visit('/account');
    cy.contains(/Sign In|Sign Up/i).should('exist');
    cy.wait(1500);

    cy.visit('/contact');
    cy.get('main, form, .contact-page').should('exist');
    cy.wait(1500);
  });

  it('displays the About page', () => {
    cy.visit('/about');
    cy.get('main').should('be.visible');
    cy.wait(1500);
  });

  it('displays the Education page', () => {
    cy.visit('/education');
    cy.get('main').should('be.visible');
    cy.wait(1500);
  });

  it('displays the Contact page', () => {
    cy.visit('/contact');
    cy.contains('Contact Me').should('be.visible');
    cy.wait(1500);
  });

});

