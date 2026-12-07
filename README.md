# Angular Exercises

**An interactive catalogue of frontend development exercises.**

![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vitest](https://img.shields.io/badge/Tests-Vitest-729B1B?logo=vitest&logoColor=white)

Created during my IT studies, this project groups practical Angular exercises into a navigable single-page application. It explores component design, interaction, routing and shared services through small, focused examples.

## Exercise catalogue

| Module | Topics and examples |
| --- | --- |
| Angular introduction | Components, data binding, events, counter and profile |
| Independent exercises | Character creator, product cart and cinema reservations |
| Advanced directives | Conditional rendering and parent-child communication |
| Routing | Nested routes, redirects, route guards and fallback pages |
| Service injection | Dependency injection and shared services |

## Getting started

Use Git, npm and a Node.js version compatible with the project's Angular CLI: ^22.22.3, ^24.15.0 or >=26.0.0.

```bash
git clone https://github.com/BluesOctopus01/AngularIntroducution.git
cd AngularIntroducution
npm ci
npm start
```

Open [the exercise catalogue](http://localhost:4200/exercices). The user interface is in French.

To explore the route guard, use the simulated sign-in control and navigate to the routing exercise's dashboard. This is a frontend demonstration, not real authentication.

## Architecture

```text
src/app/
├── exercices/    # Feature modules and exercise catalogue
├── guard/        # Route protection
├── pages/        # Application pages
├── services/     # Shared services
└── shared/       # Reusable UI components
public/           # Static assets
```

## Development commands

| Command | Purpose |
| --- | --- |
| npm ci | Install locked dependencies |
| npm start | Start the development server |
| npm test -- --watch=false | Run tests once |
| npm run build | Build the application into dist/ |

The repository includes Vitest specification files for components, routing, guards and services. Passing results are not claimed until the tests are executed.

## Project status

Academic learning project. Next improvements: add visual previews of selected exercises, expand behavioural test coverage and automate build verification.

## Author

[Thomas Métens](https://github.com/BluesOctopus01) — junior full-stack developer, backend focus.
