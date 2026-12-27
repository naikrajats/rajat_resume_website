$(document).ready(function () {
  // jQuery: toggle the responsive navigation menu.
  $(".menu-toggle").on("click", function () {
    $(".nav").toggleClass("open");
  });

  // JavaScript: display the current year in the footer.
  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // JavaScript: mark the current page link as active.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });
});