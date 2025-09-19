const form = document.getElementById('form');
const inputNombre = document.getElementById('Nombre');
const inputEdad = document.getElementById('Edad');


function enviarFormulario(event) {
    event.preventDefault();

    const nombre = inputNombre.value;
    const edad = Number(inputEdad.value);

    let mensaje = '';
    let esPositivo = false;
    if (edad < 18) {
        mensaje = `Lo sentimos, ${nombre}, debes ser mayor de edad`;
    } else {
        mensaje = `Bienvenido, ${nombre}, tienes acceso al evento`;
        esPositivo = true;
    }

    mostrarMensaje(mensaje, esPositivo);
}

function mostrarMensaje(mensaje, esPositivo) {
    const mensajeDiv = document.createElement('div');
    mensajeDiv.id = 'mensaje';
    document.querySelector('main').appendChild(mensajeDiv);

    mensajeDiv.textContent = mensaje;

    mensajeDiv.classList.remove('positivo', 'negativo');
    if (esPositivo) {
        mensajeDiv.classList.add('positivo');
    } else {
        mensajeDiv.classList.add('negativo');
    }
}

form.addEventListener('submit', enviarFormulario);