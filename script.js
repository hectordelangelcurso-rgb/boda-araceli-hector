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

// CONEXIÓN CON GOOGLE SHEETS

const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbwmwIqfI4uOyG_VkXmmDcrXUq58CWKTKxR2gasS-Z3LNAuxPdl0JMN65R0bBDfDrOn4/exec";

const botonVerificar = document.getElementById("verificarPase");
const codigoPase = document.getElementById("codigoPase");
const mensajePase = document.getElementById("mensajePase");
const opcionesConfirmacion = document.getElementById("opcionesConfirmacion");

function consultarInvitado(codigo) {
    return new Promise((resolve, reject) => {
        const callback = "respuesta_" + Date.now();
        const script = document.createElement("script");

        window[callback] = function(datos) {
            resolve(datos);
            delete window[callback];
            script.remove();
        };

        script.onerror = function() {
            reject(new Error("Error de conexión"));
            delete window[callback];
            script.remove();
        };

        script.src = URL_SCRIPT +
            "?accion=verificar&codigo=" +
            encodeURIComponent(codigo) +
            "&callback=" + callback;

        document.body.appendChild(script);
    });
}

botonVerificar.addEventListener("click", async function() {
    const codigo = codigoPase.value.trim().toUpperCase();

    if (codigo === "") {
        mensajePase.textContent = "Ingresa tu código de invitación.";
        return;
    }

    mensajePase.textContent = "Buscando tu invitación...";
        try {
        const datos = await consultarInvitado(codigo);

        if (datos.valido) {
            mensajePase.textContent =
                "¡Bienvenido/a, " + datos.invitado +
                "! Tienes " + datos.asignados +
                " lugares asignados.";
                mostrarOpciones(datos);
                    document.getElementById("asistenciaSi").addEventListener("click", function() {
        opcionesConfirmacion.innerHTML = `
    <p>¡Qué alegría que nos acompañes!</p>

    <label for="cantidadPersonas">
        ¿Cuántas personas asistirán?
    </label>

    <select id="cantidadPersonas">
        ${Array.from(
            { length: datos.asignados },
            (_, i) => `<option value="${i + 1}">${i + 1}</option>`
        ).join("")}
    </select>

    <button id="guardarAsistencia">
        Confirmar asistencia
    </button>
`;
document.getElementById("guardarAsistencia").addEventListener("click", function() {
    const lugares = document.getElementById("cantidadPersonas").value;

    mensajePase.textContent =
        "Has seleccionado " + lugares + " lugar(es).";
});
    });

    document.getElementById("asistenciaNo").addEventListener("click", function() {
        opcionesConfirmacion.innerHTML = `
            <p>Gracias por avisarnos. ¡Te mandamos un abrazo!</p>
        `;
    });
            } else {
            mensajePase.textContent = datos.mensaje;
        }

    } catch (error) {
        mensajePase.textContent =
            "No pudimos consultar tu invitación. Inténtalo nuevamente.";
    }
});

function mostrarOpciones(datos) {
    opcionesConfirmacion.innerHTML = `
        <div class="opciones-rsvp">
            <p>Hola, ${datos.invitado}.</p>
            <p>¿Nos acompañarás en este día especial?</p>

            <button id="asistenciaSi">
                Sí, asistiremos
            </button>

            <button id="asistenciaNo">
                No podremos asistir
            </button>
        </div>
    `;
}