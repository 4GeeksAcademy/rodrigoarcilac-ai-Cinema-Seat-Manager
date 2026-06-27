type SeatValue = 0 | 1;
type CinemaRoom = SeatValue[][];
type SeatPosition = [number, number];
type ContiguousPair = [SeatPosition, SeatPosition] | null;

const TOTAL_ROWS = 8;
const TOTAL_COLUMNS = 10;

/*
 * Crea la sala base del cine como una matriz de 8x10.
 * Cada posicion comienza en 0 para indicar que el asiento esta libre.
 */
function createCinemaRoom(rows: number = TOTAL_ROWS, columns: number = TOTAL_COLUMNS): CinemaRoom {
  return Array.from({ length: rows }, () => Array.from({ length: columns }, () => 0 as SeatValue));
}

/*
 * Duplica la matriz para poder preparar escenarios sin reutilizar referencias.
 * Esto facilita las pruebas porque cada caso parte de un estado controlado.
 */
function cloneCinemaRoom(room: CinemaRoom): CinemaRoom {
  return room.map((row) => [...row] as SeatValue[]);
}

/*
 * Verifica si una fila y una columna existen dentro de la sala.
 * Sirve para evitar reservas fuera del rango valido de la matriz.
 */
function isValidSeat(room: CinemaRoom, row: number, column: number): boolean {
  return row >= 0 && row < room.length && column >= 0 && column < room[0].length;
}

/*
 * Recorre la matriz y produce una vista legible por consola.
 * Muestra indices en bordes y traduce 0 a L (libre) y 1 a X (ocupado).
 */
function printCinemaRoom(room: CinemaRoom, title: string): void {
  const columnHeader = Array.from({ length: room[0].length }, (_, column) => column.toString().padStart(2, " ")).join(" ");

  console.log(`\n${title}`);
  console.log(`    ${columnHeader}`);

  for (let row = 0; row < room.length; row += 1) {
    const visualRow = room[row]
      .map((seat) => (seat === 1 ? " X" : " L"))
      .join(" ");

    console.log(`${row.toString().padStart(2, " ")} |${visualRow}`);
  }
}

/*
 * Intenta reservar un asiento concreto dentro de la matriz.
 * Si la posicion es valida y esta libre, cambia 0 por 1 y devuelve confirmacion.
 */
function reserveSeat(room: CinemaRoom, row: number, column: number): string {
  if (!isValidSeat(room, row, column)) {
    return `Posicion invalida: fila ${row}, columna ${column}.`;
  }

  if (room[row][column] === 1) {
    return `No se pudo reservar: el asiento de la fila ${row}, columna ${column} ya esta ocupado.`;
  }

  room[row][column] = 1;
  return `Reserva confirmada en la fila ${row}, columna ${column}.`;
}

/*
 * Cuenta asientos ocupados y disponibles recorriendo toda la matriz.
 * Retorna una tupla con [ocupados, disponibles].
 */
function countSeats(room: CinemaRoom): [number, number] {
  let occupied = 0;
  let available = 0;

  for (let row = 0; row < room.length; row += 1) {
    for (let column = 0; column < room[row].length; column += 1) {
      if (room[row][column] === 1) {
        occupied += 1;
      } else {
        available += 1;
      }
    }
  }

  return [occupied, available];
}

/*
 * Busca el primer par horizontal de asientos libres dentro de la sala.
 * En cuanto encuentra dos ceros consecutivos, devuelve sus posiciones.
 */
function findFirstContiguousPair(room: CinemaRoom): ContiguousPair {
  for (let row = 0; row < room.length; row += 1) {
    for (let column = 0; column < room[row].length - 1; column += 1) {
      if (room[row][column] === 0 && room[row][column + 1] === 0) {
        return [[row, column], [row, column + 1]];
      }
    }
  }

  return null;
}

/*
 * Aplica el mismo valor a una lista de posiciones concretas de la matriz.
 * Se usa para preparar escenarios de prueba sin introducir estructuras extra.
 */
function markSeats(room: CinemaRoom, seats: SeatPosition[], value: SeatValue): void {
  for (let index = 0; index < seats.length; index += 1) {
    const [row, column] = seats[index];

    if (isValidSeat(room, row, column)) {
      room[row][column] = value;
    }
  }
}

/*
 * Convierte el resultado de la busqueda contigua en un mensaje claro.
 * Tambien informa cuando no existe ningun par disponible en la sala.
 */
function describeContiguousPair(room: CinemaRoom): string {
  const pair = findFirstContiguousPair(room);

  if (pair === null) {
    return "No hay dos asientos contiguos disponibles en este momento.";
  }

  const [[firstRow, firstColumn], [secondRow, secondColumn]] = pair;
  return `Primer par contiguo encontrado: fila ${firstRow}, columnas ${firstColumn} y ${secondColumn}.`;
}

/*
 * Construye una sala completamente ocupada.
 * Se usa para probar el comportamiento limite cuando no queda disponibilidad.
 */
function createFullRoom(): CinemaRoom {
  const room = createCinemaRoom();

  for (let row = 0; row < room.length; row += 1) {
    for (let column = 0; column < room[row].length; column += 1) {
      room[row][column] = 1;
    }
  }

  return room;
}

/*
 * Ejecuta el entregable de consola con cuatro escenarios obligatorios.
 * Cada caso imprime la sala, el conteo y el resultado de las operaciones clave.
 */
function runConsoleDemo(): void {
  console.log("=== Sistema de Gestion de Asientos del Cine ===");

  const emptyRoom = createCinemaRoom();
  printCinemaRoom(emptyRoom, "Escenario 1: sala completamente vacia");
  console.log(`Conteo: ${countSeats(emptyRoom)[0]} ocupados, ${countSeats(emptyRoom)[1]} disponibles.`);
  console.log(describeContiguousPair(emptyRoom));
  console.log(reserveSeat(emptyRoom, 2, 4));
  console.log(reserveSeat(emptyRoom, 2, 4));

  const partiallyOccupiedRoom = createCinemaRoom();
  markSeats(partiallyOccupiedRoom, [[0, 0], [0, 1], [3, 4], [5, 5], [5, 6], [7, 9]], 1);
  printCinemaRoom(partiallyOccupiedRoom, "Escenario 2: sala parcialmente ocupada");
  console.log(`Conteo: ${countSeats(partiallyOccupiedRoom)[0]} ocupados, ${countSeats(partiallyOccupiedRoom)[1]} disponibles.`);
  console.log(describeContiguousPair(partiallyOccupiedRoom));
  console.log(reserveSeat(partiallyOccupiedRoom, 7, 9));
  console.log(reserveSeat(partiallyOccupiedRoom, 6, 3));

  const roomWithSinglesOnly = createFullRoom();
  markSeats(roomWithSinglesOnly, [[0, 0], [0, 2], [1, 4], [2, 6], [3, 8], [5, 1], [6, 3], [7, 5]], 0);
  printCinemaRoom(roomWithSinglesOnly, "Escenario 3: sala casi llena con asientos sueltos");
  console.log(`Conteo: ${countSeats(roomWithSinglesOnly)[0]} ocupados, ${countSeats(roomWithSinglesOnly)[1]} disponibles.`);
  console.log(describeContiguousPair(roomWithSinglesOnly));

  const fullRoom = createFullRoom();
  printCinemaRoom(fullRoom, "Escenario 4: sala completamente llena");
  console.log(`Conteo: ${countSeats(fullRoom)[0]} ocupados, ${countSeats(fullRoom)[1]} disponibles.`);
  console.log(describeContiguousPair(fullRoom));
  console.log(reserveSeat(fullRoom, 1, 1));
}

/*
 * Comprueba si una posicion forma parte del par resaltado por la interfaz web.
 * Permite pintar visualmente el primer par contiguo encontrado.
 */
function isHighlightedSeat(pair: ContiguousPair, row: number, column: number): boolean {
  if (pair === null) {
    return false;
  }

  return (pair[0][0] === row && pair[0][1] === column) || (pair[1][0] === row && pair[1][1] === column);
}

/*
 * Genera las etiquetas superiores del mapa de asientos para la interfaz web.
 * Mantiene visibles las columnas de la misma manera que en la consola.
 */
function buildColumnLabels(columns: number): string {
  let labels = '<div class="h-10"></div>';

  for (let column = 0; column < columns; column += 1) {
    labels += `<div class="flex h-10 items-center justify-center rounded-xl bg-slate-900/80 text-sm font-semibold text-slate-100">${column}</div>`;
  }

  return labels;
}

/*
 * Construye todo el mapa visual de la sala como HTML.
 * Cada boton representa una posicion real de la matriz 8x10.
 */
function buildSeatGridMarkup(room: CinemaRoom, pair: ContiguousPair): string {
  let markup = '<div class="grid grid-cols-[3rem_repeat(10,minmax(0,1fr))] gap-2">';
  markup += buildColumnLabels(room[0].length);

  for (let row = 0; row < room.length; row += 1) {
    markup += `<div class="flex h-12 items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white">${row}</div>`;

    for (let column = 0; column < room[row].length; column += 1) {
      const occupied = room[row][column] === 1;
      const highlighted = isHighlightedSeat(pair, row, column);
      const stateClass = occupied
        ? "border-rose-800 bg-rose-700 text-rose-50"
        : highlighted
          ? "border-amber-400 bg-amber-300 text-amber-950 ring-2 ring-amber-500"
          : "border-emerald-700 bg-emerald-200 text-emerald-950 hover:bg-emerald-300";
      const label = occupied ? "X" : "L";
      const disabled = occupied ? "disabled" : "";

      markup += `<button type="button" data-row="${row}" data-column="${column}" ${disabled} class="h-12 rounded-xl border text-sm font-bold transition ${stateClass}">${label}</button>`;
    }
  }

  markup += "</div>";
  return markup;
}

/*
 * Renderiza la aplicacion web y vuelve a enlazar los eventos tras cada cambio.
 * La interfaz siempre refleja el estado actual de la misma matriz usada en consola.
 */
function mountWebApp(app: HTMLElement): void {
  import("./style.css").then(() => {
    let room = createCinemaRoom();
    let highlightedPair: ContiguousPair = null;
    let message = "La sala esta lista para recibir reservas.";

    function render(): void {
      const [occupied, available] = countSeats(room);
      const messageClass = message.includes("No se pudo") || message.includes("No hay") || message.includes("invalida")
        ? "border-amber-300 bg-amber-100 text-amber-950"
        : "border-emerald-300 bg-emerald-100 text-emerald-950";

      app.innerHTML = `
        <section class="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
          <div class="overflow-hidden rounded-[2rem] border border-slate-200 bg-white/85 shadow-2xl shadow-slate-900/10 backdrop-blur">
            <div class="bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.35),_transparent_35%),linear-gradient(135deg,_#0f172a,_#1e293b_55%,_#334155)] px-6 py-10 text-white sm:px-10">
              <p class="text-sm uppercase tracking-[0.35em] text-emerald-200">Cinema Seat Manager</p>
              <h1 class="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">Mapa de reservas para una sala de 8 filas por 10 asientos</h1>
              <p class="mt-4 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">Haz clic en cualquier butaca libre para reservarla. El boton destacado encuentra y resalta el primer par de asientos contiguos disponible.</p>
            </div>

            <div class="grid gap-6 px-6 py-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:px-10 lg:py-10">
              <aside class="flex flex-col gap-4">
                <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">Estado general</p>
                  <p class="mt-4 text-3xl font-black text-slate-950">${available}</p>
                  <p class="text-sm text-slate-600">asientos disponibles</p>
                  <p class="mt-3 text-lg font-semibold text-slate-800">${occupied} ocupados</p>
                </div>

                <button id="find-contiguous" type="button" class="rounded-2xl bg-amber-400 px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] text-amber-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300">Buscar asientos contiguos</button>
                <button id="reset-room" type="button" class="rounded-2xl border border-slate-300 px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] text-slate-800 transition hover:bg-slate-100">Reiniciar sala</button>

                <div class="rounded-2xl border p-4 ${messageClass}">
                  <p class="text-sm font-semibold uppercase tracking-[0.2em]">Mensaje</p>
                  <p class="mt-2 text-sm leading-6">${message}</p>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-4">
                  <p class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Leyenda</p>
                  <div class="mt-3 flex flex-col gap-3 text-sm text-slate-700">
                    <div class="flex items-center gap-3"><span class="inline-flex h-5 w-5 rounded-md border border-emerald-700 bg-emerald-200"></span><span>Libre</span></div>
                    <div class="flex items-center gap-3"><span class="inline-flex h-5 w-5 rounded-md border border-rose-800 bg-rose-700"></span><span>Ocupado</span></div>
                    <div class="flex items-center gap-3"><span class="inline-flex h-5 w-5 rounded-md border border-amber-400 bg-amber-300"></span><span>Par contiguo sugerido</span></div>
                  </div>
                </div>
              </aside>

              <div class="overflow-x-auto rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 sm:p-6">
                <div class="mb-4 rounded-full bg-slate-900 px-6 py-3 text-center text-sm font-bold uppercase tracking-[0.4em] text-slate-100">Pantalla</div>
                ${buildSeatGridMarkup(room, highlightedPair)}
              </div>
            </div>
          </div>
        </section>
      `;

      const seatButtons = app.querySelectorAll<HTMLButtonElement>("button[data-row][data-column]");

      seatButtons.forEach((button) => {
        button.addEventListener("click", () => {
          const row = Number(button.dataset.row);
          const column = Number(button.dataset.column);
          highlightedPair = null;
          message = reserveSeat(room, row, column);
          render();
        });
      });

      const contiguousButton = app.querySelector<HTMLButtonElement>("#find-contiguous");

      if (contiguousButton) {
        contiguousButton.addEventListener("click", () => {
          highlightedPair = findFirstContiguousPair(room);
          message = describeContiguousPair(room);
          render();
        });
      }

      const resetButton = app.querySelector<HTMLButtonElement>("#reset-room");

      if (resetButton) {
        resetButton.addEventListener("click", () => {
          room = createCinemaRoom();
          highlightedPair = null;
          message = "La sala fue reiniciada y todos los asientos vuelven a estar libres.";
          render();
        });
      }
    }

    render();
  });
}

if (typeof document !== "undefined") {
  const app = document.querySelector<HTMLElement>("#app");

  if (app) {
    mountWebApp(app);
  }
} else {
  runConsoleDemo();
}

export {
  cloneCinemaRoom,
  countSeats,
  createCinemaRoom,
  createFullRoom,
  describeContiguousPair,
  findFirstContiguousPair,
  markSeats,
  printCinemaRoom,
  reserveSeat
};
