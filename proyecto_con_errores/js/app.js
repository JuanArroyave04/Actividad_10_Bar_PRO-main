const navButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
const chips = document.querySelectorAll('.filtro-chip');
const cards = document.querySelectorAll('.drink-card');
const form = document.querySelector('#reserva-form');
const message = document.querySelector('#mensaje-formulario');

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidColombianPhone = (phone) => /^\+?57\s?(3\d{2})\s?\d{3}\s?\d{4}$/.test(phone) || /^3\d{2}\s?\d{3}\s?\d{4}$/.test(phone);
const isValidTime = (value) => /^([01]\d|2[0-3]):([0-5]\d)$/.test(value);
const isFutureOrPresent = (dateValue) => {
  const selected = new Date(dateValue);
  const today = new Date();
  selected.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return selected >= today;
};

if (navButton && nav) {
  navButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navButton.setAttribute('aria-expanded', String(isOpen));
  });

  const navLinks = nav.querySelectorAll('a');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navButton.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

if (chips.length && cards.length) {
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;

      chips.forEach((item) => item.classList.remove('is-active'));
      chip.classList.add('is-active');

      cards.forEach((card) => {
        const visible = filter === 'todos' || card.dataset.category === filter;
        card.style.display = visible ? 'block' : 'none';
      });
    });
  });
}

if (form && message) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nombre = document.querySelector('#nombre')?.value.trim() || '';
    const correo = document.querySelector('#correo')?.value.trim() || '';
    const telefono = document.querySelector('#telefono')?.value.trim() || '';
    const personas = Number(document.querySelector('#personas')?.value || 0);
    const fecha = document.querySelector('#fecha')?.value || '';
    const hora = document.querySelector('#hora')?.value || '';

    message.className = 'form-message';

    if (!nombre || !correo || !telefono || !fecha || !hora || personas < 1) {
      message.textContent = 'Revisa los datos: todos los campos son obligatorios.';
      message.classList.add('error');
      return;
    }

    if (!isValidEmail(correo)) {
      message.textContent = 'Ingresa un correo electrónico válido.';
      message.classList.add('error');
      return;
    }

    if (!isValidColombianPhone(telefono)) {
      message.textContent = 'Ingresa un número de celular colombiano válido.';
      message.classList.add('error');
      return;
    }

    if (!isValidTime(hora)) {
      message.textContent = 'Ingresa una hora válida en formato HH:MM.';
      message.classList.add('error');
      return;
    }

    if (!isFutureOrPresent(fecha)) {
      message.textContent = 'La fecha debe ser hoy o una fecha futura.';
      message.classList.add('error');
      return;
    }

    message.textContent = `Reserva confirmada para ${nombre} el ${fecha} a las ${hora}. Te enviaremos la confirmación a ${correo}.`;
    message.classList.add('success');
    form.reset();
  });
}
