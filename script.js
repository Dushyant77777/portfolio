const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

// ================= HERO ANIMATION =================

function firstpageanim() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: -10,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out",
  })

    .to(".boundingelem", {
      y: 0,
      duration: 1.5,
      delay: -1,
      stagger: 0.2,
      ease: "power4.out",
    })

    .from("#herofooter", {
      y: -10,
      opacity: 0,
      duration: 1.5,
      delay: -1,
      ease: "power4.out",
    });
}

firstpageanim();

// ================= STRETCHY CURSOR =================

var minicircle = document.querySelector("#minicircle");

let xscale = 1;
let yscale = 1;

let xprev = 0;
let yprev = 0;

let timeout;

window.addEventListener("mousemove", function (details) {
  clearTimeout(timeout);

  let xdiff = details.clientX - xprev;
  let ydiff = details.clientY - yprev;

  xprev = details.clientX;
  yprev = details.clientY;

  xscale = gsap.utils.clamp(0.8, 1.2, 1 + xdiff * 0.01);

  yscale = gsap.utils.clamp(0.8, 1.2, 1 + ydiff * 0.01);

  minicircle.style.left = details.clientX + "px";

  minicircle.style.top = details.clientY + "px";

  minicircle.style.transform = `translate(-50%, -50%) scale(${xscale}, ${yscale})`;

  timeout = setTimeout(function () {
    minicircle.style.transform = `translate(-50%, -50%) scale(1,1)`;
  }, 100);
});

// ================= IMAGE HOVER EFFECT =================

document.querySelectorAll(".elem").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;

  elem.addEventListener("mouseleave", function () {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      duration: 0.5,
      ease: "power3.out",
    });
  });

  elem.addEventListener("mousemove", function (details) {
    var diff = details.clientY - elem.getBoundingClientRect().top;

    diffrot = details.clientX - rotate;
    rotate = details.clientX;

    gsap.to(elem.querySelector("img"), {
      opacity: 1,

      top: diff,

      left: details.clientX - elem.getBoundingClientRect().left,

      rotate: gsap.utils.clamp(-20, 20, diffrot),

      duration: 0.3,

      ease: "power3.out",
    });
  });
});
