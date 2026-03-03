document.addEventListener("DOMContentLoaded", function () {
  var sidebar = document.getElementById("sidebar");
  var overlay = document.getElementById("overlay");
  var menuBtn = document.getElementById("menuBtn");

  if (menuBtn && sidebar && overlay) {
    menuBtn.addEventListener("click", function () {
      sidebar.classList.toggle("open");
      overlay.classList.toggle("show");
    });

    overlay.addEventListener("click", function () {
      sidebar.classList.remove("open");
      overlay.classList.remove("show");
    });
  }

  var page = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".nav-links a");
  links.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === page) {
      link.classList.add("active");
    }
  });

  var loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var email = document.getElementById("email");
      var password = document.getElementById("password");
      var error = document.getElementById("loginError");
      var emailValue = email ? email.value.trim().toLowerCase() : "";
      var passwordValue = password ? password.value.trim() : "";

      if (!emailValue || !passwordValue) {
        if (error) {
          error.textContent = "Please enter both email and password.";
          error.style.display = "block";
        }
        return;
      }

      if (error) {
        error.style.display = "none";
      }

      // Static demo routing based on email keyword.
      if (emailValue.indexOf("student") !== -1) {
        window.location.href = "student-dashboard.html";
      } else {
        window.location.href = "admin-dashboard.html";
      }
    });
  }
});
