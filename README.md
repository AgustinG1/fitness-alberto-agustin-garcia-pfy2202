# Ritmo · Seguimiento de entrenamientos

Desarrollo Frontend II (PFY2202) · Duoc UC · Semana 8 · Evaluación sumativa 3

Alberto Agustín García · [Abrir Ritmo](https://agusting1.github.io/fitness-alberto-agustin-garcia-pfy2202/) · [Repositorio en GitHub](https://github.com/AgustinG1/fitness-alberto-agustin-garcia-pfy2202)

Ritmo permite organizar entrenamientos por semana y registrar el avance de cada rutina. El catálogo incluye diez rutinas de fuerza, resistencia, cardio y movilidad. La aplicación está hecha con React, JavaScript, HTML y CSS. Usa React Router para la navegación y Vite para el desarrollo y la compilación.

## Instalación y ejecución

Se necesita Node.js 22.13 o superior, npm y un navegador compatible con Service Workers. Si descargaste el ZIP, descomprímelo y abre una terminal en la carpeta que contiene `package.json`. También puedes clonar el repositorio con Git.

```sh
git clone https://github.com/AgustinG1/fitness-alberto-agustin-garcia-pfy2202.git
cd fitness-alberto-agustin-garcia-pfy2202
```

Desde la carpeta del proyecto, instala las dependencias e inicia Vite.

```sh
npm ci
npm run dev
```

Abre [Ritmo en el navegador](http://127.0.0.1:4173/). Vite y Cypress usan el puerto `4173`. Si está ocupado, cierra el proceso que lo utiliza antes de iniciar la aplicación.

## Uso

- **Entrenamientos** (`#/`). Filtra por categoría y selecciona una rutina para ver su detalle. Al volver al catálogo se conserva el filtro.
- **Detalle** (`#/detalle/:id`). Revisa los ejercicios en orden, las series, las repeticiones o el tiempo y los descansos. Puedes pulsar **Agregar a mi plan** o marcar el primer ejercicio para guardar la rutina.
- **Mi plan** (`#/plan`). Elige una semana, asigna un día a cada rutina y revisa tu avance. Puedes completar una rutina, volver a dejarla pendiente o quitarla del plan.

Los planes de fuerza y resistencia proponen entrenar lunes, miércoles y viernes. Puedes cambiar esos días. Si ya agregaste una de las rutinas, el plan respeta el día asignado y los ejercicios marcados.

Cada semana va de lunes a domingo y guarda su avance en `localStorage` del navegador. El total semanal suma las calorías de referencia de las rutinas completas. Si una vuelve a estar pendiente o se elimina, sus calorías se descuentan.

## REST y GraphQL

[Mock Service Worker (MSW)](src/mocks/handlers.js) intercepta las solicitudes en el navegador y en las pruebas de integración. Los datos provienen del [catálogo de rutinas](src/domain.js), por lo que basta con iniciar Vite para usar la aplicación.

| Consulta | Datos que recibe la interfaz |
| --- | --- |
| REST · `GET /api/entrenamientos` | Identificador, título, duración, categoría y descripción de cada rutina. |
| GraphQL · `POST /graphql` | La consulta `Detalle` recibe el identificador de la rutina y devuelve los ejercicios, series, repeticiones, descansos y calorías de referencia. |

El [cliente de la aplicación](src/services.js) usa `fetch` para el listado y Apollo Client para el detalle. Si falla una consulta, la pantalla muestra un mensaje y permite **Reintentar**.

## Pruebas y evidencias

| Herramienta | Comando | Resultado de la ejecución |
| --- | --- | --- |
| Jest y React Testing Library | `npm run test:coverage -- --verbose` | [32 pruebas aprobadas en 6 archivos](evidencias/jest.txt) |
| Cypress | `npm run test:e2e` | [8 pruebas aprobadas](evidencias/cypress.txt) |
| ESLint | `npm run lint -- --max-warnings 0` | [0 errores y 0 advertencias](evidencias/eslint-vite.txt) |
| Vite | `npm run build` | [Compilación correcta](evidencias/eslint-vite.txt) |

### Pruebas unitarias y de integración

Ejecuta `npm test` para correr las pruebas o `npm run test:coverage` para generar el informe de cobertura en `coverage/lcov-report/index.html`. Jest usa jsdom y [MSW en Node.js](tests/setup.js), así que estas pruebas se pueden ejecutar con Vite detenido.

| Archivo | Casos que verifica |
| --- | --- |
| [Inicio](tests/inicio.test.jsx) | La aplicación espera a que MSW esté listo y avisa si falla el registro. |
| [Catálogo](tests/catalogo.test.jsx) | Carga por REST, filtros, listado vacío, reintentos y rutas desconocidas. |
| [Detalle](tests/detalle.test.jsx) | Orden de los ejercicios, avance en las diez rutinas, identificadores inexistentes y errores de GraphQL. |
| [Plan](tests/plan.test.jsx) | Asignación de días, planes de tres días, avance semanal y suma de calorías. |
| [Persistencia](tests/persistencia.test.jsx) | Recuperación de planes anteriores y manejo de datos incompletos o dañados. |
| [Semana](tests/semana.test.jsx) | Inicio de la semana, numeración y cambio de año. |

La [configuración de Jest](jest.config.cjs) incluye todos los archivos `.js` y `.jsx` de `src/`. El mínimo de la actividad es 70 % en sentencias, funciones y líneas. El proyecto exige 90 % en cada uno de esos indicadores.

| Sentencias | Funciones | Líneas | Ramas |
| ---: | ---: | ---: | ---: |
| 100 % | 100 % | 100 % | 97,72 % |

### Pruebas de extremo a extremo

Deja `npm run dev` activo en una terminal. En otra, dentro de la misma carpeta, ejecuta los siguientes comandos. El primero instala el ejecutable de Cypress si npm omitió su descarga.

```sh
npx cypress install
npx cypress verify
npm run test:e2e
```

Los [ocho recorridos de Cypress](cypress/e2e/entrenamientos.cy.js) comprueban el listado y los filtros, la navegación entre rutinas, el registro de ejercicios y la planificación semanal. Incluyen pruebas en vista móvil y recargas de la página para comprobar que se conserva el avance.

## Revisión de código y compilación

La [configuración de ESLint](eslint.config.mjs) detecta variables sin uso, llamadas incorrectas a los Hooks de React y dependencias faltantes en los efectos. Ejecuta `npm run lint` para revisar el código.

Para probar la versión de producción, detén el servidor de desarrollo y ejecuta los dos comandos en orden. Vite genera los archivos en `dist/` y muestra la dirección de la vista previa en la terminal.

```sh
npm run build
npm run preview
```

## Publicación

Cada actualización de `main` ejecuta el [flujo de GitHub Actions](.github/workflows/pages.yml). Primero se revisa el código con ESLint, se ejecutan las pruebas de Jest y se compila la aplicación. Cypress prueba esa compilación antes de que GitHub Pages publique el contenido de `dist/`.

[Ver las ejecuciones y sus resultados](https://github.com/AgustinG1/fitness-alberto-agustin-garcia-pfy2202/actions/workflows/pages.yml)
