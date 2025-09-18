document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formContato");
  const alerta = document.getElementById("alertaSucesso");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alerta.classList.remove("d-none");
    form.reset();

    setTimeout(() => {
      alerta.classList.add("d-none");
    }, 5000);
  });
});
