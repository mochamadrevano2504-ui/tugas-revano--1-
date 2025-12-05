// Update footer year dynamically
document.addEventListener("DOMContentLoaded", function () {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

// Handle registration form submission
function handleRegisterSubmit(event) {
  event.preventDefault();

  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  // Validate passwords match
  if (password !== confirmPassword) {
    alert("Kata sandi tidak cocok. Silakan cek kembali.");
    return;
  }

  // Validate terms acceptance
  if (!terms) {
    alert("Anda harus setuju dengan Syarat & Ketentuan.");
    return;
  }

  if (firstName && email && password) {
    alert(
      "Terima kasih telah mendaftar! Verifikasi email sedang dikembangkan."
    );
    event.target.reset();
  }
}

// Add smooth scroll behavior for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
