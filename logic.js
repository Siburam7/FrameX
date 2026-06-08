let rightSliderBtn = document.querySelector(".slider-right");
let leftSliderBtn = document.querySelector(".slider-left");

let sliderMain = document.querySelector(".slider-track");

let cards = document.querySelectorAll(".card");
let dotMain = document.querySelector(".dots-main");
let dots = document.querySelectorAll(".dots");

const reveals = document.querySelectorAll(".reveal");
const reveals2 = document.querySelectorAll(".reveal2");
const reveals3 = document.querySelectorAll(".reveal3");

const cardBtn = document.querySelectorAll(".sm-btn");
const rightArrow = document.querySelectorAll(".fa-arrow-right-long");
const btnText = document.querySelectorAll(".sm-btn-text");

// const cardBtn2 = document.querySelector(".sm-btn2");
// const rightArrow = document.querySelector(".fa-arrow-right-long");
// const btnText = document.querySelector(".sm-btn-text");

let currentSlide = 0;
let trueFalse = 1;

// manunal scrolling animation

leftSliderBtn.addEventListener("click", () => {
  if (currentSlide > 0) {
    currentSlide--;
    sliderMain.style.transform = `translateX(-${currentSlide * 280}px)`;
    dots[currentSlide].classList.remove("active");
  }
});

rightSliderBtn.addEventListener("click", () => {
  if (currentSlide < 5) {
    currentSlide++;
    sliderMain.style.transform = `translateX(-${currentSlide * 280}px)`;
    dots[currentSlide - 1].classList.add("active");
  }
});

// auto card scrrlong animantion
setInterval(() => {
  if (currentSlide < 5 && trueFalse === 1) {
    currentSlide++;
    sliderMain.style.transform = `translateX(-${currentSlide * 280}px)`;
    dots[currentSlide - 1].classList.add("active");
  } else if (currentSlide > 0) {
    trueFalse = -1;
    currentSlide--;
    sliderMain.style.transform = `translateX(-${currentSlide * 280}px)`;
    dots[currentSlide].classList.remove("active");
  } else {
    trueFalse = 1;
  }
}, 3000);

cards.forEach((card, index) => {
  card.addEventListener("mouseenter", () => {
    dots[index].classList.add("activeX");
  });

  card.addEventListener("mouseleave", () => {
    dots[index].classList.remove("activeX");
  });
});

// Scrolling revel animation

function revealAnimation(reveal, active) {
  window.addEventListener("scroll", () => {
    reveal.forEach((item) => {
      const top = item.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (top < windowHeight - 100) {
        item.classList.add(active);
      }
    });
  });
}

revealAnimation(reveals, "active");

revealAnimation(reveals2, "active2");

revealAnimation(reveals3, "active3");

// Button animation

function buttonAnimation(btn, arrow, text) {
  btn.addEventListener("mouseenter", () => {
    arrow.style.transform = "translateX(0px)";
    text.style.transform = "translateX(0px)";
  });

  btn.addEventListener("mouseleave", () => {
    arrow.style.transform = "translateX(-32px)";
    text.style.transform = "translateX(-10px)";
  });
}

cardBtn.forEach((btn, index) => {
  buttonAnimation(btn, rightArrow[index], btnText[index]);
});

// Scroolimg hero animatin Trail

const canvas = document.getElementById("hero-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const frameCount = 240;
const images = [];
const imageSeq = {
  frame: 0,
};

for (let i = 1; i <= frameCount; i++) {
  const img = new Image();

  img.src = `frames.img/frame_${String(i).padStart(4, "0")}.png`;

  images.push(img);
}

images[0].onload = () => {
  drawImage(images[0]);
};

function drawImage(img) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
}

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;

  const maxScroll =
    document.querySelector(".hero").offsetHeight - window.innerHeight;

  const progress = scrollTop / maxScroll;

  const frameIndex = Math.min(
    frameCount - 1,
    Math.floor(progress * frameCount),
  );

  drawImage(images[frameIndex]);
});

// hero text scrooling animation

const heroContent = document.querySelector(".hero-content");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;

  const maxScroll =
    document.querySelector(".hero").offsetHeight - window.innerHeight;

  const progress = scrollTop / maxScroll;

  // 80% tak text wahi rahega
  if (progress > 1) {
    const moveProgress = (progress - 1) / 0.3;

    heroContent.style.transform = `translateY(-${moveProgress * 450}px)`;
  } else {
    heroContent.style.transform = "translateY(0)";
  }
});

// hero background image blur

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;

  const maxScroll =
    document.querySelector(".hero").offsetHeight - window.innerHeight;

  const progress = scrollTop / maxScroll;

  // Blur 15px se 0px tak
  const blurAmount = Math.max(0, 15 - progress * 50);

  canvas.style.filter = `blur(${blurAmount}px)`;

  // Frame animation
  const frameIndex = Math.min(
    frameCount - 1,
    Math.floor(progress * frameCount),
  );

  drawImage(images[frameIndex]);
});

// glowing courcer trail

// ===== SAME-LINE-TEXT GLOW TRAIL =====

// const container = document.querySelector(".same-line-text");

// const glowCanvas = document.getElementById("canvas");
// const glowCtx = glowCanvas.getContext("2d");

// function resizeCanvas() {
//   glowCanvas.width = container.offsetWidth;
//   glowCanvas.height = container.offsetHeight;
// }

// resizeCanvas();
// window.addEventListener("resize", resizeCanvas);

// let mouse = {
//   x: glowCanvas.width / 2,
//   y: glowCanvas.height / 2,
// };

// container.addEventListener("mousemove", (e) => {
//   const rect = container.getBoundingClientRect();

//   mouse.x = e.clientX - rect.left;
//   mouse.y = e.clientY - rect.top;
// });

// container.addEventListener("mouseleave", () => {
//   mouse.x = glowCanvas.width / 2;
//   mouse.y = glowCanvas.height / 2;
// });

// const trail = [];

// for (let i = 0; i < 35; i++) {
//   trail.push({
//     x: mouse.x,
//     y: mouse.y,
//   });
// }

// function animateTrail() {
//   glowCtx.clearRect(0, 0, glowCanvas.width, glowCanvas.height);

//   trail[0].x += (mouse.x - trail[0].x) * 0.25;
//   trail[0].y += (mouse.y - trail[0].y) * 0.25;

//   for (let i = 1; i < trail.length; i++) {
//     trail[i].x += (trail[i - 1].x - trail[i].x) * 0.25;
//     trail[i].y += (trail[i - 1].y - trail[i].y) * 0.25;
//   }

//   glowCtx.beginPath();

//   trail.forEach((point, index) => {
//     if (index === 0) {
//       glowCtx.moveTo(point.x, point.y);
//     } else {
//       glowCtx.lineTo(point.x, point.y);
//     }
//   });

//   glowCtx.strokeStyle = "#ff4da6";
//   glowCtx.lineWidth = 12;
//   glowCtx.lineCap = "round";
//   glowCtx.lineJoin = "round";

//   glowCtx.shadowBlur = 30;
//   glowCtx.shadowColor = "#ff4da6";

//   glowCtx.stroke();

//   requestAnimationFrame(animateTrail);
// }

// animateTrail();

// Front page number animation

let text1x = document.querySelector("#text1x");
let text2x = document.querySelector("#text2x");
let text3x = document.querySelector("#text3x");

const text3xSpan = document.querySelector("#text3x span");

text3xSpan.classList.add("active");

let count = 0;
let countX = 0;
let countY = 0;

let timer = setInterval(() => {
  if (count <= 499) {
    count++;
  }
  if (countX <= 999) {
    countX += 2;
  }
  if (countY <= 49) {
    countY += 0.1;
  }

  text1x.innerHTML = count + "<span>+</span>";

  if (countX <= 997) {
    text2x.innerHTML = countX + "<span>+</span>";
  } else {
    text2x.innerHTML = `1K` + "<span>+</span>";
  }

  text3x.innerHTML = Math.floor(countY) + "<span>+</span>";

  if (count >= 1000) {
    clearInterval(timer);
  }
}, 10);
