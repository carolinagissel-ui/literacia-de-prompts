// Enlaces de los formularios de Google. Pegá acá el enlace de cada uno cuando los crees.
const FORMULARIOS = {
  m1: "",
  m2: "",
  m3: "",
  m4: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const boton = document.querySelector(".boton-menu");
  const menu = document.querySelector(".menu");
  if (boton) boton.addEventListener("click", () => menu.classList.toggle("abierto"));

  document.querySelectorAll("[data-form]").forEach((caja) => {
    const url = FORMULARIOS[caja.dataset.form];
    if (url) {
      const enlace = url.includes("?") ? url + "&embedded=true" : url + "?embedded=true";
      caja.innerHTML =
        '<iframe src="' + enlace + '" loading="lazy" title="Formulario de la actividad">Cargando…</iframe>' +
        '<p style="margin-top:12px"><a href="' + url + '" target="_blank" rel="noopener">¿No se ve? Abrí el formulario en otra pestaña</a></p>';
    }
  });
});
