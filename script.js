window.onload = () => {
  // Mostrar Snoopy
  setTimeout(() => {
    document.querySelector(".snoopy").style.opacity = 1;
  }, 2000);

  // Mostrar versos uno por uno con fade-in
  const versos = document.querySelectorAll(".verso");
  versos.forEach((v, i) => {
    setTimeout(() => {
      v.classList.add("visible");
    }, 4000 + i * 4000); // cada verso aparece con 4s de diferencia
  });

  // Calcular tiempo total según cantidad de versos
  const tiempoFinal = 4000 + versos.length * 4000;

  // Mostrar firma justo después del último verso
  setTimeout(() => {
    document.querySelector(".firma").classList.add("visible");
  }, tiempoFinal);
};






