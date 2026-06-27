# Cinema Seat Manager

<!-- hide -->
> By [@ehiber](https://github.com/ehiber) and contributors at [4Geeks Academy](https://4geeksacademy.com/)

[![build by developers](https://img.shields.io/badge/build_by-Developers-blue)](https://4geeks.com)
[![twitter](https://img.shields.io/twitter/follow/4geeksacademy?style=social&logo=twitter)](https://twitter.com/4geeksacademy)

*Estas instrucciones estan disponibles en [espanol](./README.es.md).*
<!-- endhide -->
Seat reservation prototype for a small cinema room with 8 rows and 10 seats per row.

The project ships the same matrix-based business logic in two forms:

- a TypeScript console demo that prints the room, reserves seats, counts availability, and finds the first contiguous pair of free seats;
- a Vite + Tailwind web interface that lets staff reserve seats by clicking and highlight the first contiguous pair available.

## Before you begin

Install the packages by typing:

```bash
npm install
```

## How do I run the web interface?

Type on the command line:

```bash
npm run start
```

Then open your local URL in the browser (usually `http://localhost:5173`).

## How do I run this in GitHub Codespaces?

Run the same development server:

```bash
npm run start
```

Vite is configured to listen on `0.0.0.0`, so Codespaces can detect and forward port `5173` automatically.

## How do I run only the TypeScript check?

Use this command to validate only TypeScript without starting Vite:

```bash
npm run typecheck
```

## How do I run the console demo?

If you want to execute `./src/main.ts` directly and see the four required challenge scenarios in the terminal, run:

```bash
npm run console
```

This command is already wired to `./src/main.ts`.

The console flow demonstrates:

- a completely empty room;
- a partially occupied room;
- an almost full room with only isolated seats left;
- a completely full room.

## Implemented features

- 8x10 room initialization with `0` for free seats and `1` for occupied seats;
- console rendering with row and column indexes;
- seat reservation with bounds validation and occupied-seat checks;
- occupied and available seat counting;
- first horizontal contiguous free-pair search;
- interactive web UI for reservations and contiguous-seat highlighting.

## Where is the code?

It depends on the language:

- `./src/main.ts` contains the challenge logic, console demo, and web rendering.
- `./src/style.css` imports Tailwind CSS v4.
- `./index.html` loads the web application.

You can split the logic into more files later as long as you import them from `main.ts`.

## Troubleshooting

### I don't see my changes...

Every time you change any file inside `./src`, the website refreshes automatically (hot reload).

If changes still don't appear, refresh clearing cache:

- Mac: `Cmd + Shift + R`
- Windows/Linux: `Ctrl + Shift + R`

## How do I validate the project?

Run this command for the TypeScript check:

```bash
npm run typecheck
```

Run this command for a production build:

```bash
npm run build
```

<!-- hide -->
## Contributors

This template was built as part of the [4Geeks Academy Coding Bootcamp](https://4geeksacademy.com/us/coding-bootcamp) by [ehiber](https://github.com/ehiber) and contributors. Find out more about our [AI Engineering Course](https://4geeksacademy.com/us/coding-bootcamps/ai-engineering), [Full Stack Developer Course](https://4geeksacademy.com/us/coding-bootcamps/part-time-full-stack-developer), and [Data Science Bootcamp](https://4geeksacademy.com/us/coding-bootcamps/datascience-machine-learning).

You can find other templates and resources like this at the [school's GitHub page](https://github.com/4geeksacademy/).
<!-- endhide -->
