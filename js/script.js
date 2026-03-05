// ============================================================================
// Script principal del sitio "Firma Jurídica"
// - Manejo del año dinámico en el footer
// - Scroll suave complementario para enlaces internos
// - Validación básica del formulario de contacto (solo frontend)
// ============================================================================

/**
 * Coloca el año actual en el elemento con id "year"
 * para mantener actualizado el aviso de derechos reservados.
 */
function setCurrentYear() {
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * Agrega comportamiento de scroll suave a enlaces internos
 * de la barra de navegación y botones con href que empieza por "#".
 */
function setupSmoothScroll() {
  var anchorLinks = document.querySelectorAll('a.nav-link[href^="#"], a.btn[href^="#"]');

  anchorLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var targetId = this.getAttribute("href").substring(1);
      var targetEl = document.getElementById(targetId);

      if (targetEl) {
        event.preventDefault();

        // Offset para compensar la altura de la navbar sticky.
        var yOffset = -70;
        var y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;

        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
  });
}

/**
 * Manejo simple del formulario de contacto:
 * - Usa la validación nativa de HTML5
 * - Muestra un mensaje de éxito simulado cuando el formulario es válido
 */
function setupContactForm() {
  var contactForm = document.getElementById("contactForm");
  var formAlert = document.getElementById("formAlert");

  if (!contactForm) return;

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      return;
    }

    // Aquí se podría integrar una llamada real a un backend (AJAX / fetch).
    if (formAlert) {
      formAlert.classList.remove("d-none");
    }

    contactForm.reset();
    contactForm.classList.remove("was-validated");

    // Oculta el mensaje de confirmación después de algunos segundos.
    window.setTimeout(function () {
      if (formAlert) {
        formAlert.classList.add("d-none");
      }
    }, 5000);
  });
}

// Inicialización cuando el DOM está listo.
document.addEventListener("DOMContentLoaded", function () {
  setCurrentYear();
  setupSmoothScroll();
  setupContactForm();
});

