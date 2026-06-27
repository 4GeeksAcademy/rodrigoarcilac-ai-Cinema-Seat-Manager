# Cinema Seat Manager

<!-- hide -->
> Por [@ehiber](https://github.com/ehiber) y contribuidores de [4Geeks Academy](https://4geeksacademy.com/)

[![build by developers](https://img.shields.io/badge/build_by-Developers-blue)](https://4geeks.com)
[![twitter](https://img.shields.io/twitter/follow/4geeksacademy?style=social&logo=twitter)](https://twitter.com/4geeksacademy)

*These instructions are available in [english](./README.md).*
<!-- endhide -->

Prototipo de gestion de asientos para una sala de cine de 8 filas por 10 columnas.

El proyecto incluye dos entregables sobre la misma logica basada en una matriz bidimensional:

- una demo de consola en TypeScript que imprime la sala, reserva asientos, cuenta disponibilidad y busca el primer par contiguo libre;
- una interfaz web con Vite y Tailwind CSS para reservar con clics y resaltar el primer par contiguo disponible.

## Antes de empezar

Instala los paquetes escribiendo:

```bash
npm install
```

## Como ejecuto la interfaz web?

Escribe en la linea de comandos:

```bash
npm run start
```

Luego abre la URL local en el navegador (normalmente `http://localhost:5173`).

## Como ejecuto esto en GitHub Codespaces?

Usa el mismo servidor de desarrollo:

```bash
npm run start
```

Vite esta configurado para escuchar en `0.0.0.0`, asi que Codespaces puede detectar y redirigir automaticamente el puerto `5173`.

## Como ejecuto solo la validacion de TypeScript?

Usa este comando para validar solo TypeScript sin iniciar Vite:

```bash
npm run typecheck
```

## Como ejecuto la demo de consola?

Si quieres ejecutar `./src/main.ts` directamente y ver los cuatro escenarios automáticos del reto en la terminal, usa:

```bash
npm run console
```

Este comando ya viene conectado por defecto a `./src/main.ts`.

La demo de consola cubre estos escenarios:

- sala completamente vacia;
- sala parcialmente ocupada;
- sala casi llena con asientos sueltos;
- sala completamente llena.

## Funcionalidades implementadas

- inicializacion de una matriz de 8x10 con `0` para asientos libres y `1` para ocupados;
- visualizacion por consola con indices de filas y columnas;
- reserva con validacion de posicion y deteccion de asiento ya ocupado;
- conteo total de asientos ocupados y disponibles;
- busqueda del primer par horizontal de asientos contiguos libres;
- interfaz web interactiva para reservar y resaltar asientos contiguos.

## Donde esta el codigo?

Depende del lenguaje:

- `./src/main.ts` contiene la logica del reto, la demo de consola y el render de la interfaz web.
- `./src/style.css` importa Tailwind CSS v4.
- `./index.html` carga la aplicacion web.

Puedes separar la logica en mas archivos si quieres ampliar el proyecto, siempre que los importes desde `main.ts`.

## Solucion de problemas

### No veo mis cambios...

Cada vez que cambias cualquier archivo dentro de `./src`, el sitio se refresca automaticamente (hot reload).

Si aun no ves cambios, recarga limpiando cache:

- Mac: `Cmd + Shift + R`
- Windows/Linux: `Ctrl + Shift + R`

## Como valido el proyecto?

Usa este comando para validar TypeScript:

```bash
npm run typecheck
```

Usa este comando para generar el build de produccion:

```bash
npm run build
```

## Contribuidores

Esta plantilla fue creada como parte del [Coding Bootcamp de 4Geeks Academy](https://4geeksacademy.com/us/coding-bootcamp) por [ehiber](https://github.com/ehiber) y otros contribuidores. Conoce mas sobre nuestro [AI Engineering Course](https://4geeksacademy.com/us/coding-bootcamps/ai-engineering), [Full Stack Developer Course](https://4geeksacademy.com/us/coding-bootcamps/part-time-full-stack-developer), y [Data Science Bootcamp](https://4geeksacademy.com/us/coding-bootcamps/datascience-machine-learning).

Puedes encontrar otras plantillas y recursos como este en la [pagina de GitHub de la escuela](https://github.com/4geeksacademy/).
