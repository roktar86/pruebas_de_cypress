describe('Pruebas de la pagina TODO', () => {

  it('Comprobar que se pueden crear tareas', () => {
      cy.visit('https://todomvc.com/examples/react/dist/#/')
      cy.get('[data-testid="text-input"]').type("Sacar el perro{enter}")

  })

    it('Comprobar que se puede crear tarea y marcar como completada', () => {
      cy.visit('https://todomvc.com/examples/react/dist/#/')
      cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
      cy.get('[data-testid="todo-item-toggle"]').click()
    
  })

    it('Comprobar que se puede crear tarea, marcar como completada y eliminar', () => {
      cy.visit('https://todomvc.com/examples/react/dist/#/')
      cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
      cy.get('[data-testid="todo-item-toggle"]').click()
      cy.get('.clear-completed').click()
    
  })
    
    it('Comprobar que se pueden crear varias tareas y marcar una como completada', () => {
      cy.visit('https://todomvc.com/examples/react/dist/#/')
      cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
      cy.get('[data-testid="todo-item-toggle"]').click()    
      cy.get('[data-testid="text-input"]').type("Sacar la basura{enter}")
    
  })

    it('Comprobar que se pueden crear varias tareas y marcar una como completada y ver tareas activas', () => {
      cy.visit('https://todomvc.com/examples/react/dist/#/')
      cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
      cy.get('[data-testid="todo-item-toggle"]').click()    
      cy.get('[data-testid="text-input"]').type("Sacar la basura{enter}")
      cy.get('[data-testid="footer-navigation"] > :nth-child(2) > a').click()
    
  })
    it('Comprobar que se pueden crear varias tareas y marcar una como completada y ver tareas completadas', () => {
      cy.visit('https://todomvc.com/examples/react/dist/#/')
      cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
      cy.get('[data-testid="todo-item-toggle"]').click()    
      cy.get('[data-testid="text-input"]').type("Sacar la basura{enter}")
      cy.get('[data-testid="footer-navigation"] > :nth-child(3) > a').click()
  })

    it('Comprobar que se pueden crear varias tareas y marcar una como completada y desmarcarla', () => {
      cy.visit('https://todomvc.com/examples/react/dist/#/')
      cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
      cy.get('[data-testid="todo-item-toggle"]').click()    
      cy.get('[data-testid="text-input"]').type("Sacar la basura{enter}")   
      cy.get('[data-testid="text-input"]').type("Recoger al niño{enter}")
      cy.get('.completed > .view > [data-testid="todo-item-toggle"]').click()
    
  })

    it('Comprobar que se pueden crear varias tareas y editar una tarea pendiente', () => {
      cy.visit('https://todomvc.com/examples/react/dist/#/')
      cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
      cy.get('[data-testid="text-input"]').type("Sacar la basura{enter}")
      cy.get('[data-testid="text-input"]').type("Recoger al niño{enter}")
      cy.get(':nth-child(1) > .view > [data-testid="todo-item-label"]').dblclick()    
      cy.get('input:visible').last().clear().type('Comprar leche{enter}')

  })

    it('Comprobar que se pueden crear varias tareas y editar una tarea pendiente', () => {
      cy.visit('https://todomvc.com/examples/react/dist/#/')
      cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
      cy.get('[data-testid="todo-item-toggle"]').click()
      cy.get('[data-testid="text-input"]').type("Sacar la basura{enter}")
      cy.get('[data-testid="text-input"]').type("Recoger al niño{enter}")
      cy.get(':nth-child(3) > .view > [data-testid="todo-item-toggle"]').click()
      cy.get('[data-testid="text-input"]').type("Pasear el perro{enter}")
      cy.get('[data-testid="text-input"]').type("Limpiar la casa{enter}")
      cy.get('[data-testid="footer-navigation"] > :nth-child(2) > a').click()
      cy.get('[data-testid="footer-navigation"] > :nth-child(3) > a').click()
      cy.get('[data-testid="footer-navigation"] > :nth-child(1) > a').click()
  
  })

    it('Filtrar tarea', () => {
      cy.visit('https://todomvc.com/examples/react/dist/')
      cy.get('.new-todo').type('tarea 1{enter}')
      cy.get('.new-todo').type('tarea 2{enter}')
      cy.get('.new-todo').type('tarea 3{enter}')
      cy.get('.todo-list li', { timeout: 5000 }).should('have.length', 3)
      cy.get('.todo-list li').eq(0).find('.toggle').click()
      cy.get('.todo-list li').eq(2).find('.toggle').click()
      cy.get('.todo-list li.completed', { timeout: 5000 }).should('have.length', 2)
      cy.contains('Completed').click({ force: true })
      cy.get('.todo-list li', { timeout: 5000 }).should('have.length', 2)
      cy.get('.todo-list li').each($el => cy.wrap($el).should('have.class', 'completed'))
      cy.contains('Active').click({ force: true })
      cy.get('.todo-list li', { timeout: 5000 }).should('have.length', 1)
      cy.get('.todo-list li').each($el => cy.wrap($el).should('not.have.class', 'completed'))
      cy.contains('All').click({ force: true })
 
    
  })


})

