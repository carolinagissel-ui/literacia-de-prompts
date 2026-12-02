// Enlaces de los formularios de Google. Pegá acá el enlace de cada uno cuando los crees.
const FORMULARIOS = {
  enc: "https://docs.google.com/forms/d/e/1FAIpQLSdnuGs4PZTnlDpOqZzDj4sMQaUBmx8NVT2mSlFwnYX0EY_UbQ/viewform",
  m1: "https://docs.google.com/forms/d/e/1FAIpQLSceGn_KfHmWkr3eWqZUM3KJOSE-hE3S8M5nRyEs5dCiqAz0Ng/viewform",
  m2: "https://docs.google.com/forms/d/e/1FAIpQLSf6Y8i3Acw23Bqrf5uqL3__of91adKvM6hIr77HhxRhP3Lilg/viewform",
  m3: "https://docs.google.com/forms/d/e/1FAIpQLScvTkps8H2BZbKRc3fJLszWWEmZuVQJXAojS_vXauibUQt0Eg/viewform",
  m4: "https://docs.google.com/forms/d/e/1FAIpQLSeVcQvBELUwcNweXLgu6hSCEwfWfP_69dwG7M7pqHCJXA_UBA/viewform"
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
