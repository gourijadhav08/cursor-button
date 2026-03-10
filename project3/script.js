var crsr = document.querySelector(".cursor");

window.addEventListener("mousemove", function (dets) {
  crsr.style.left = dets.clientX + "px";
  crsr.style.top  = dets.clientY + "px";
});
