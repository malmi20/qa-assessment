describe('QA Assessment - eight25media.com Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.eight25media.com/');
  });

  it('1. Homepage Test - Page title contains "eight25"', () => {
    cy.title().should('include', 'eight25');
  });

  it('2. Navigation Test - Click "Work" and verify "Our Work" text', () => {
    cy.contains('a.mega-menu-link', 'Work').click({ force: true });
    cy.get('h1').should('contain.text', 'Our Work');
  });

  it('3. Form Interaction - Fill out the Contact form', () => {
    cy.contains('a.mega-menu-link', 'Let’s talk').click();
    
    // Fill in the Name field
    cy.get('input[name="your-name"]').type('Test User');
    cy.get('input[name="your-name"]').should('have.value', 'Test User');
    
    // Fill in the Email field
    cy.get('input[name="your-email"]').type('testuser@example.com');
    cy.get('input[name="your-email"]').should('have.value', 'testuser@example.com');
    
    // Fill in the Message textarea
    cy.get('textarea[name="your-message"]').type('This is a test message');
    cy.get('textarea[name="your-message"]').should('have.value', 'This is a test message');
  });

  it('4. Responsive Check - Mobile viewport and hamburger menu (Bonus)', () => {
    cy.viewport(375, 667);
    
    // Verify the hamburger menu button is visible on mobile
    cy.get('.menu-toggle').should('be.visible');
  });

});