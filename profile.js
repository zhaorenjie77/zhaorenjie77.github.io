const viewer = document.querySelector("#viewer");
if (typeof viewer.showModal === "function") {
  const image = viewer.querySelector("img");
  const title = viewer.querySelector("strong");
  document.querySelectorAll(".zoom").forEach(link => {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      title.textContent = link.closest("figure").querySelector("figcaption").textContent;
      viewer.showModal();
    });
  });
  viewer.querySelector("button").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}
document.querySelectorAll(".languages a").forEach(link => {
  link.addEventListener("click", () => { link.hash = location.hash; });
});
