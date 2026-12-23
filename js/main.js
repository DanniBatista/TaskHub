/* Patrón de todo script: seleccionar, escuchar, reaccionar, modificar el DOM */
const raiz = document.documentElement;

/* ---------- 1. Menú móvil ---------- */
const encabezado = document.querySelector('.encabezado');
const botonMenu = document.querySelector('.menu-toggle');
const textoMenu = botonMenu.querySelector('.solo-lectores');

function cambiarMenu(abrir) {
  encabezado.dataset.menu = abrir ? 'abierto' : 'cerrado'; // el CSS reacciona a este atributo
  botonMenu.setAttribute('aria-expanded', String(abrir));  // informa el estado al lector de pantalla
  textoMenu.textContent = abrir ? 'Cerrar menú' : 'Abrir menú';
}

botonMenu.addEventListener('click', () => {
  const estaAbierto = botonMenu.getAttribute('aria-expanded') === 'true';
  cambiarMenu(!estaAbierto);
});

// Al elegir un enlace, el menú se cierra
document.querySelectorAll('.navegacion a').forEach((enlace) => {
  enlace.addEventListener('click', () => cambiarMenu(false));
});

// Esc cierra el menú y devuelve el foco al botón
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && botonMenu.getAttribute('aria-expanded') === 'true') {
    cambiarMenu(false);
    botonMenu.focus();
  }
});

/* ---------- 2. Modo oscuro ---------- */
const botonTema = document.querySelector('.tema-toggle');
const textoTema = botonTema.querySelector('.solo-lectores');

function aplicarTema(tema) {
  raiz.dataset.theme = tema; // activa las variables de [data-theme="dark"]
  const oscuro = tema === 'dark';
  botonTema.setAttribute('aria-pressed', String(oscuro));
  textoTema.textContent = oscuro ? 'Desactivar modo oscuro' : 'Activar modo oscuro';
}

aplicarTema(raiz.dataset.theme || 'light'); // sincroniza el botón con el tema aplicado

botonTema.addEventListener('click', () => {
  const nuevoTema = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
  aplicarTema(nuevoTema);
  try {
    localStorage.setItem('tema', nuevoTema); // se recuerda en la próxima visita
  } catch (error) {
    // Navegación privada o almacenamiento bloqueado: el tema dura solo esta visita
  }
});

/* ---------- 3. Formulario de novedades ---------- */
const formulario = document.querySelector('.formulario');
const correo = document.querySelector('#correo');
const errorCorreo = document.querySelector('#correo-error');
const estado = document.querySelector('.formulario__estado');

formulario.noValidate = true; // mensajes propios en lugar de las burbujas del navegador

function validarCorreo() {
  let mensaje = '';
  if (correo.validity.valueMissing) {
    mensaje = 'Escribe tu correo electrónico.';
  } else if (correo.validity.typeMismatch) {
    mensaje = 'El correo debe tener el formato nombre@dominio.com.';
  }
  errorCorreo.textContent = mensaje;
  correo.setAttribute('aria-invalid', String(mensaje !== ''));
  return mensaje === '';
}

correo.addEventListener('blur', validarCorreo); // valida al salir del campo

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault(); // evita recargar la página: no hay servidor en esta demo
  estado.textContent = '';

  if (!validarCorreo()) {
    correo.focus(); // lleva al usuario directo al campo con error
    return;
  }

  const seccion = formulario.seccion.selectedOptions[0].textContent.toLowerCase();
  estado.textContent = `¡Listo! Te enviaremos novedades de ${seccion}.`;
  formulario.reset();
  correo.setAttribute('aria-invalid', 'false');
});
