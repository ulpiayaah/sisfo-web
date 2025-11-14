// Simple JS to toggle mobile nav menu and handle contact form submit
(function () {
  function q(id) {
    return document.getElementById(id);
  }

  // ==== MOBILE NAV ====
  var burgers = document.querySelectorAll(".burger");

  burgers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var nav = this.nextElementSibling;

      // Kalau nav tidak ditemukan, fallback
      if (!nav) {
        nav = document.querySelector(".nav-links");
      }

      // Toggle
      if (nav.style.display === "flex") {
        nav.style.display = "none";
      } else {
        nav.style.display = "flex";
        nav.style.flexDirection = "column";
        nav.style.background = "#fff";
        nav.style.padding = "1rem";
        nav.style.borderRadius = "10px";
      }
    });
  });

  // ==== CONTACT FORM ====
  var form = q("contact-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = q("name").value.trim();
      var email = q("email").value.trim();
      var message = q("message").value.trim();
      var msg = q("form-msg");

      if (!name || !email || !message) {
        msg.textContent = "Lengkapi semua bidang.";
        msg.style.color = "crimson";
        return;
      }

      // Simulasi submit sukses
      msg.style.color = "green";
      msg.textContent = "Terima kasih, pesan Anda telah dikirim! (simulasi)";

      form.reset();
    });
  }
})();
