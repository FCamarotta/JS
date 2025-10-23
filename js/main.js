
const juegosDisponibles = [
  { nombre: "god of war 4", precio: 45000 },
  { nombre: "gta V", precio: 18000 },
  { nombre: "FC 26", precio: 60000 },
  { nombre: "Call Of Duty Blck Ops 2", precio: 25000 }
];

function mostrarJuegos() {
  console.log("Juegos a la venta:");
  for (let i = 0; i < juegosDisponibles.length; i++) {
    console.log(`${i + 1} - ${juegosDisponibles[i].nombre} ($${juegosDisponibles[i].precio})`);
  }
}

function seleccionarJuegos() {
  let seleccionados = [];
  let seguir = true;

  while (seguir) {
    mostrarJuegos();
    let opcion = prompt("Ingrese el número del videojuego que desea comprar(1-4) (o escriba SALIR para terminar su compra):");

    if (opcion && opcion.toLowerCase() === "salir") {
      seguir = false;
    } else {
      let indice = parseInt(opcion) - 1;
      if (indice >= 0 && indice < juegosDisponibles.length) {
        seleccionados.push(juegosDisponibles[indice]);
        alert(`Agregaste ${juegosDisponibles[indice].nombre}`);
      } else {
        alert("Opción incorrecta, vuelva a intentar.");
      }
    }
  }
  return seleccionados;
}

function calcularTotal(listaJuegos) {
  let total = 0;
  for (let i = 0; i < listaJuegos.length; i++) {
    total += listaJuegos[i].precio;
  }

  if (total > 75000) {
    alert("¡Felicidades! Tienes un 30% de descuento por superar $75.000");
    total = total * 0.9;
  }

  return total;
}

function mostrarResumen(cliente, juegos, total) {
  console.log(`Cliente: ${cliente}`);
  console.log("Compra realizada:");
  for (let i = 0; i < juegos.length; i++) {
    console.log(`- ${juegos[i].nombre}: $${juegos[i].precio}`);
  }
  console.log(`Total a pagar: $${total}`);
  alert(`Gracias ${cliente}, tu monto a pagar es de $${total}`);
}

alert("Bienvenido, y hoy a que queres jugar?");
let clienteNombre = prompt("Ingrese su nombre:");
const juegosSeleccionados = seleccionarJuegos();
const total = calcularTotal(juegosSeleccionados);
mostrarResumen(clienteNombre, juegosSeleccionados, total);








