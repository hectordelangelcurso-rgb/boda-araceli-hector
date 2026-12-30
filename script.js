// FECHA Y HORA DE LA BODA
const fechaBoda = new Date("2027-07-24T19:00:00").getTime();

// ACTUALIZAR CUENTA REGRESIVA
function actualizarCuenta() {
    const ahora = new Date().getTime();
    const diferencia = fechaBoda - ahora;

    const contador = document.getElementById("contador");

    if (diferencia <= 0) {
        contador.textContent = "¡Ha llegado el gran día!";
        return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    contador.textContent =
        `${dias} días · ${horas} horas · ${minutos} minutos · ${segundos} segundos`;
}

// ACTUALIZAR CADA SEGUNDO
actualizarCuenta();
setInterval(actualizarCuenta, 1000);