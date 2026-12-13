describe('Seguimiento de entrenamientos', () => {
  it('filtra por categoría y vuelve a todas las rutinas', () => {
    cy.viewport(375, 812);
    cy.visit('/');
    cy.contains('button', 'Movilidad').click();
    cy.get('.cards li').should('have.length', 1);
    cy.contains('a', 'Movilidad de cuerpo completo').click();
    cy.contains('a', 'Volver a entrenamientos').click();
    cy.contains('button', 'Movilidad').should('have.attr', 'aria-pressed', 'true');
    cy.contains('button', 'Resistencia').click();
    cy.get('.cards li').should('have.length', 3);
    cy.contains('a', 'Resistencia 2').click();
    cy.get('input[type=checkbox]').should('have.length', 5);
    cy.contains('tr', 'Plancha lateral').find('td[data-label="Tiempo"]').should('have.text', '20–30 s por lado');
    cy.contains('label', 'Plancha lateral').click();
    cy.contains('1 de 5 · 20 %');
    cy.contains('a', 'Volver a entrenamientos').click();
    cy.contains('button', 'Todas').click();
    cy.get('.cards li').should('have.length', 10);
    cy.contains('a', 'Piernas y abdomen').should('exist');
  });

  it('guarda el día y separa el avance de dos semanas', () => {
    cy.viewport(375, 812);
    cy.visit('/#/plan');
    cy.contains('button', 'Agregar plan de fuerza').click();
    cy.get('select[aria-label^="Día de Empuje"]').select('Martes');
    cy.get('button[aria-label^="Completar Empuje"]').click();
    cy.get('button[aria-label="Semana siguiente"]').click();
    cy.contains('button', 'Agregar plan de fuerza').click();
    cy.contains('0 de 3 completados');
    cy.reload();
    cy.get('select[aria-label^="Día de Empuje"]').should('have.value', 'Lunes');
    cy.get('button[aria-label="Semana anterior"]').click();
    cy.get('select[aria-label^="Día de Empuje"]').should('have.value', 'Martes');
    cy.contains('1 de 3 completados');
  });

  it('permite elegir tres días de resistencia desde el celular', () => {
    cy.viewport(375, 812);
    cy.visit('/#/plan');
    cy.contains('button', 'Agregar plan de fuerza').should('exist');
    cy.contains('button', 'Agregar plan de resistencia').click();
    cy.get('.plan-entries li').should('have.length', 3);
    cy.get('select[aria-label^="Día de Resistencia 1"]').should('have.value', 'Lunes');
    cy.get('select[aria-label^="Día de Resistencia 2"]').should('have.value', 'Miércoles');
    cy.get('select[aria-label^="Día de Resistencia 3"]').should('have.value', 'Viernes');
    cy.contains('a', 'Resistencia 3').click();
    cy.contains('label', 'Zancadas búlgaras').click();
    cy.contains('a', 'Ver mi plan').click();
    cy.reload();
    cy.contains('1 de 6 ejercicios');
    cy.get('.week-summary').should('contain.text', '0 kcal');
    cy.get('button[aria-label^="Completar Resistencia 3"]').click();
    cy.get('.week-summary').should('contain.text', '150 kcal');
    cy.get('button[aria-label="Semana siguiente"]').click();
    cy.get('.week-summary').should('contain.text', '0 kcal');
    cy.contains('button', 'Agregar plan de fuerza').click();
    cy.get('.plan-entries li').should('have.length', 3);
    cy.contains('a', 'Resistencia 3').should('not.exist');
  });

  it('carga el catálogo con tipo y duración', () => {
    cy.visit('/');
    cy.contains('h1', 'Elige tu entrenamiento');
    cy.contains('a', 'Circuito de cuerpo completo').parents('li').should('contain.text', '30 min').and('contain.text', 'Fuerza');
    cy.contains('a', 'Cardio por intervalos').should('be.visible');
  });

  it('abre un detalle con repeticiones y calorías', () => {
    cy.visit('/');
    cy.contains('a', 'Circuito de cuerpo completo').click();
    cy.location('hash').should('eq', '#/detalle/circuito');
    cy.contains('tr', 'Sentadillas').find('td[data-label="Reps."]').should('have.text', '12');
    cy.contains('150 kcal de referencia').should('be.visible');
  });

  it('guarda los ejercicios marcados y completa la rutina en el celular', () => {
    cy.viewport(375, 812);
    cy.visit('/#/detalle/brazos-hombros');
    cy.contains('label', 'Curl martillo').click();
    cy.contains('1 de 6 · 17 %');
    cy.reload();
    cy.contains('label', 'Curl martillo').find('input').should('be.checked');
    cy.get('input[type=checkbox]').should('have.length', 6).check();
    cy.get('input:checked').should('have.length', 6);
    cy.contains('¡Rutina completada!');
    cy.contains('110 kcal de referencia');
    cy.contains('a', 'Ver mi plan').click();
    cy.contains('6 de 6 ejercicios');
    cy.contains('1 de 1 completados');
    cy.contains('a', 'Brazos y hombros').click();
    cy.contains('label', 'Curl martillo').click();
    cy.contains('a', 'Ver mi plan').click();
    cy.contains('5 de 6 ejercicios');
    cy.contains('En curso');
  });

  it('agrega un entrenamiento al plan, lo completa y conserva el avance', () => {
    cy.visit('/#/detalle/circuito');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('[role=status]', 'Entrenamiento en tu plan.');
    cy.contains('a', 'Ver mi plan').click();
    cy.contains('h1', 'Mi plan');
    cy.contains('[role=status]', '0 de 1 completados');
    cy.contains('button', 'Completar').click();
    cy.contains('[role=status]', '1 de 1 completados');
    cy.reload();
    cy.contains('[role=status]', '1 de 1 completados');
    cy.contains('button', 'Volver a pendiente').click();
    cy.contains('[role=status]', '0 de 1 completados');
    cy.reload();
    cy.contains('[role=status]', '0 de 1 completados');
    cy.contains('button', 'Completar').should('be.visible');
    cy.contains('a', 'Circuito de cuerpo completo').should('be.visible');
  });

  it('vuelve al listado desde un detalle y puede seleccionar otra rutina', () => {
    cy.visit('/#/detalle/circuito');
    cy.contains('a', 'Volver a entrenamientos').click();
    cy.contains('a', 'Movilidad de cuerpo completo').click();
    cy.contains('h1', 'Movilidad de cuerpo completo');
    cy.contains('tr', 'Rotación de hombros').should('be.visible');
  });
});
