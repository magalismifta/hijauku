// js/transisi.js — transisi muncul saat berpindah antar bagian halaman
const bagian = document.querySelectorAll(".panel__isi");

if ("IntersectionObserver" in window) {
  const pengamat = new IntersectionObserver(
    (daftar) => {
      daftar.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add("muncul--tampil");
        pengamat.unobserve(target);
      });
    },
    { threshold: 0.12 }
  );

  bagian.forEach((node) => {
    node.classList.add("muncul");
    pengamat.observe(node);
  });
}
