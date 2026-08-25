function mostrarResultado(icono, titulo, texto) {

    const resultado = document.getElementById("resultado");

    document.getElementById("resultadoIcono").textContent = icono;

    document.getElementById("resultadoTitulo").textContent = titulo;

    document.getElementById("resultadoTexto").textContent = texto;

    resultado.style.display = "block";

    resultado.scrollIntoView({
        behavior: "smooth"
    });
}


/* BOTÓN DE UBICACIÓN */

function ubicacion(dispositivo) {

    mostrarResultado(
        "📍",
        "Última ubicación",
        dispositivo +
        " fue localizado por última vez cerca del Campus ITSON Guaymas."
    );

}


/* BOTÓN PARA HACER SONAR */

function sonar(dispositivo) {

    mostrarResultado(
        "🔔",
        "SmartTag sonando",
        "La etiqueta de " +
        dispositivo +
        " está emitiendo una alerta sonora."
    );

}


/* MODO PERDIDO */

function modoPerdido(dispositivo) {

    mostrarResultado(
        "⚠️",
        "Modo perdido activado",
        "SmartTag te notificará cuando " +
        dispositivo +
        " vuelva a establecer conexión."
    );

}


/* CERRAR RESULTADO */

function cerrarResultado() {

    document.getElementById("resultado").style.display = "none";

}
