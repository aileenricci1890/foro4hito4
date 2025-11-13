$(document).ready(function () {
  // ===== Menú desplegable =====
  $(".dropdown__link").click(function (e) {
    e.preventDefault();
    $(".dropdown__menu").slideToggle(300);
  });

  // ===== Menú responsive =====
  $(".menu-btn").click(function () {
    $(".nav__list").slideToggle(400);
  });

  // ===== Animación de "Ver más" =====
  $("#verMasBtn").click(function () {
    $("#extra").fadeToggle(800);
  });

  // ===== Validación de formulario =====
  $("#contactForm").submit(function (e) {
    e.preventDefault();
    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let message = $("#message").val().trim();

    if (name === "" || email === "" || message === "") {
      $("#formMessage")
        .text("Por favor, completa todos los campos 🌸")
        .css("color", "#ff5fa2");
    } else if (!email.includes("@")) {
      $("#formMessage")
        .text("El correo no es válido 💌")
        .css("color", "#ff5fa2");
    } else {
      $("#formMessage")
        .text("¡Mensaje enviado con éxito! 🦋✨")
        .css("color", "#6d4b63");
      $("#contactForm")[0].reset();
    }
  });

  // ===== Animación de carga =====
  $(".main").hide().fadeIn(1500);
});
