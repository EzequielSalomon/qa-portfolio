# QA Portfolio - Ezequiel Salomon

![Playwright Tests](https://github.com/EzequielSalomon/qa-portfolio/actions/workflows/playwright.yml/badge.svg)

Tests automatizados de [Sauce Demo](https://www.saucedemo.com), una tienda de práctica.

## Tecnologías
- Playwright con TypeScript
- GitHub Actions (integración continua)

## Casos cubiertos
| Caso | Tipo |
|---|---|
| Login correcto muestra los productos | Positivo |
| Usuario bloqueado ve un mensaje de error | Negativo |

Cada test corre en Chromium, Firefox y WebKit.

## Cómo ejecutarlo
```
npm ci
npx playwright install
npx playwright test
```