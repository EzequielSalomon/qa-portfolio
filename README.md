# QA Portfolio - Ezequiel Salomon

![Playwright Tests](https://github.com/EzequielSalomon/qa-portfolio/actions/workflows/playwright.yml/badge.svg)
![Tests en Docker](https://github.com/EzequielSalomon/qa-portfolio/actions/workflows/docker.yml/badge.svg)

Tests automatizados de interfaz y de API sobre sitios públicos de práctica.

## Tecnologías
- Playwright con TypeScript
- Integración continua con GitHub Actions y Azure DevOps
- Docker
- Resultados publicados en formato JUnit

## Tests de interfaz: [Sauce Demo](https://www.saucedemo.com)
Corren en Chromium, Firefox y WebKit.

| Caso | Tipo |
|---|---|
| Login correcto muestra los productos | Positivo |
| Usuario bloqueado ve un mensaje de error | Negativo |
| Login sin contraseña muestra un mensaje de error | Negativo |
| Agregar un producto lo muestra en el carrito | Positivo |
| Quitar un producto lo elimina del carrito | Positivo |
| Completar una compra muestra la confirmación | Positivo (E2E) |
| No permite continuar la compra sin código postal | Negativo |

## Tests de API: [Restful Booker](https://restful-booker.herokuapp.com)

| Caso | Tipo |
|---|---|
| Crear una reserva devuelve los datos enviados | Positivo |
| Consultar una reserva creada devuelve sus datos | Positivo |
| Consultar una reserva inexistente devuelve 404 | Negativo |

## Cómo ejecutarlo
```
npm ci
npx playwright install
npx playwright test
```

Con Docker:
```
docker build -t qa-portfolio .
docker run --rm --init --ipc=host qa-portfolio
```