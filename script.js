// ==============================
// EJERCICIO 1
// ==============================
function verificarEdad(edad) {
  const mensaje = edad >= 18 ? "Eres mayor de edad" : "Eres menor de edad";
  console.log(mensaje);
}
verificarEdad(20);

// ==============================
// EJERCICIO 2
// ==============================
function notaFinal(nombre, carnet, examen, tareas, asistencia, investigacion) {
  const nota = examen * 0.2 + tareas * 0.4 + asistencia * 0.1 + investigacion * 0.3;
  console.log(`Alumno: ${nombre}`);
  console.log(`Carnet: ${carnet}`);
  console.log(`Nota Final: ${nota.toFixed(2)}`);
}
notaFinal("Wendy Hernández", "IC12345", 8, 9, 10, 9);

// ==============================
// EJERCICIO 3
// ==============================
function calcularAumento(nombre, salario, categoria) {
  let aumento = 0;
  switch (categoria.toUpperCase()) {
    case "A": aumento = salario * 0.15; break;
    case "B": aumento = salario * 0.30; break;
    case "C": aumento = salario * 0.10; break;
    case "D": aumento = salario * 0.20; break;
    default: console.log("Categoría inválida");
  }
  console.log(`Empleado: ${nombre}`);
  console.log(`Salario base: $${salario}`);
  console.log(`Aumento: $${aumento.toFixed(2)}`);
  console.log(`Nuevo salario: $${(salario + aumento).toFixed(2)}`);
}
calcularAumento("Carlos López", 500, "B");

// ==============================
// EJERCICIO 4
// ==============================
function numeroMayor(num1, num2) {
  if (num1 === num2) return console.log("Los números son iguales");
  const mayor = num1 > num2 ? num1 : num2;
  console.log(`El número mayor es: ${mayor}`);
}
numeroMayor(10, 25);

// ==============================
// EJERCICIO 5
// ==============================
function calcularDescuentoAuto(modelo) {
  modelo = modelo.toUpperCase();
  let descuento = 0;
  if (modelo === "FORD FIESTA") descuento = 5;
  else if (modelo === "FORD FOCUS") descuento = 10;
  else if (modelo === "FORD ESCAPE") descuento = 20;
  else console.log("Modelo no válido");

  console.log(`Modelo: ${modelo}`);
  console.log(`Descuento aplicado: ${descuento}%`);
}
calcularDescuentoAuto("Ford Focus");

// ==============================
// EJERCICIO 6
// ==============================
function descuentoViaje(origen, destino) {
  let descuento = 0;
  if (origen === "Palma" && destino === "La costa del Sol") descuento = 5;
  else if (origen === "Palma" && destino === "Panchimalco") descuento = 10;
  else if (origen === "Palma" && destino === "Puerto el Triunfo") descuento = 15;

  console.log(`Origen: ${origen}, Destino: ${destino}`);
  console.log(`Descuento: ${descuento}%`);
}
descuentoViaje("Palma", "Panchimalco");

// ==============================
// EJERCICIO 7
// ==============================
function analizarNumeros(valores) {
  let negativos = 0, positivos = 0, multiplos15 = 0, acumuladoPares = 0;

  for (let num of valores) {
    if (num < 0) negativos++;
    else if (num > 0) positivos++;
    if (num % 15 === 0) multiplos15++;
    if (num % 2 === 0) acumuladoPares += num;
  }

  console.log(`Negativos: ${negativos}`);
  console.log(`Positivos: ${positivos}`);
  console.log(`Múltiplos de 15: ${multiplos15}`);
  console.log(`Suma de números pares: ${acumuladoPares}`);
}
analizarNumeros([10, -3, 15, 20, -7, 30, 8, 2, 45, 12]);

// ==============================
// EJERCICIO 8
// ==============================
function tablaMultiplicar(numero) {
  console.log(`Tabla de multiplicar del ${numero}`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }
}
tablaMultiplicar(6);

// ==============================
// EJERCICIO 9
// ==============================
function convertirCelsiusAFahrenheit(celsius) {
  const fahrenheit = (celsius * 9) / 5 + 32;
  let mensaje = "";

  if (fahrenheit >= 14 && fahrenheit < 32) mensaje = "Temperatura baja";
  else if (fahrenheit >= 32 && fahrenheit < 68) mensaje = "Temperatura adecuada";
  else if (fahrenheit >= 68 && fahrenheit < 96) mensaje = "Temperatura alta";
  else mensaje = "Temperatura desconocida";

  console.log(`Celsius: ${celsius}°C = ${fahrenheit.toFixed(2)}°F`);
  console.log(mensaje);
}
convertirCelsiusAFahrenheit(25);

// ==============================
// EJERCICIO 10
// ==============================
function promedioTurnos(manana, tarde, noche) {
  const promManana = manana.reduce((a, b) => a + b, 0) / manana.length;
  const promTarde = tarde.reduce((a, b) => a + b, 0) / tarde.length;
  const promNoche = noche.reduce((a, b) => a + b, 0) / noche.length;

  console.log(`Promedio Mañana: ${promManana.toFixed(2)}`);
  console.log(`Promedio Tarde: ${promTarde.toFixed(2)}`);
  console.log(`Promedio Noche: ${promNoche.toFixed(2)}`);

  const mayor = Math.max(promManana, promTarde, promNoche);
  if (mayor === promManana) console.log("El turno con mayor promedio es: Mañana");
  else if (mayor === promTarde) console.log("El turno con mayor promedio es: Tarde");
  else console.log("El turno con mayor promedio es: Noche");
}
promedioTurnos([18, 20, 19, 22, 21], [19, 23, 20, 18, 22, 21], [25, 24, 26, 22, 23, 27, 24, 25, 26, 28, 29]);
