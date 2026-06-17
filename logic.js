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

let isHover = false;

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    isHover = true;
  });

  card.addEventListener("mouseleave", () => {
    isHover = false;
  });
});

setInterval(() => {
  if (isHover) return;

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

// box text top animation & fade - fadeOut

let mainAnimationBox = document.querySelectorAll(".black-boxProMax");
let h5Text = document.querySelectorAll(".h5classList");
let PText = document.querySelectorAll(".PclassList");
let cirBox = document.querySelectorAll(".cir-main-blackBox");

function upperTest(head, test1, text2, circle, h2, h22) {
  head.addEventListener("mouseenter", () => {
    test1.style.opacity = 1;
    text2.style.opacity = 1;
    circle.style.opacity = 1;
    test1.style.transform = "translateY(0px)";
    text2.style.transform = "translateY(0px)";
    circle.style.transform = "translateY(0px)";
    head.style.transform = "translateY(-10px)";
  });

  head.addEventListener("mouseleave", () => {
    test1.style.opacity = 0;
    text2.style.opacity = 0;
    circle.style.opacity = 0;
    test1.style.transform = "translateY(10px)";
    text2.style.transform = "translateY(10px)";
    circle.style.transform = "translateY(10px)";
    head.style.transform = "translateY(0px)";
  });
}

mainAnimationBox.forEach((boxSingle, index) => {
  upperTest(boxSingle, h5Text[index], PText[index], cirBox[index]);
});

// 3 "F" Text Animation

const topPara = document.querySelector("#pargrapgtopText");
const midHead = document.querySelector("#head-text-topText");
const btmHead = document.querySelector("#head-text-topText-x");

focusX(topPara, midHead, btmHead);

function focusX(top, mid, btm) {
  top.addEventListener("mouseenter", () => {
    mid.style.opacity = "0.30";
    btm.style.opacity = "0.30";
  });
  mid.addEventListener("mouseenter", () => {
    top.style.opacity = "0.30";
    btm.style.opacity = "0.30";
  });
  btm.addEventListener("mouseenter", () => {
    top.style.opacity = "0.30";
    mid.style.opacity = "0.30";
  });

  // mouse leave

  top.addEventListener("mouseleave", () => {
    mid.style.opacity = "1";
    btm.style.opacity = "1";
  });
  mid.addEventListener("mouseleave", () => {
    top.style.opacity = "1";
    btm.style.opacity = "1";
  });
  btm.addEventListener("mouseleave", () => {
    top.style.opacity = "1";
    mid.style.opacity = "1";
  });
}

// .btn dot Animation.apply.

const btnMain = document.querySelector(".btn-ani");
const dot = document.querySelector(".fa-circle");
const btnTextNew = document.querySelector("#btn-text");
const arrowX = document.querySelector(".arrowX");

btnMain.addEventListener("mouseenter", () => {
  dot.style.fontSize = "300px";
  btnTextNew.style.color = "black";
  btnTextNew.style.transform = "translateX(10px)";
  arrowX.style.opacity = "1";
  arrowX.style.transform = "translateX(-40px)";
});

btnMain.addEventListener("mouseleave", () => {
  dot.style.fontSize = "10px";
  btnTextNew.style.color = "white";
  btnTextNew.style.transform = "translateX(0px)";
  arrowX.style.opacity = "0";
  arrowX.style.transform = "translateX(-50px)";
});

// slider save&like option click color Change

const save = document.querySelectorAll(".save-slot");
const like = document.querySelectorAll(".like-slot");

// const saveLogo = document.querySelectorAll(".fa-bookmark");
// const likeLogo = document.querySelectorAll(".fa-heart");

// Page load par old data restore karo
save.forEach((saveOne, idx) => {
  if (localStorage.getItem(`save-${idx}`) === "true") {
    saveOne.classList.add("save-toggle");
  }

  saveOne.addEventListener("click", () => {
    saveOne.classList.toggle("save-toggle");

    localStorage.setItem(
      `save-${idx}`,
      saveOne.classList.contains("save-toggle"),
    );
  });
});

like.forEach((likeOne, idx) => {
  if (localStorage.getItem(`like-${idx}`) === "true") {
    likeOne.classList.add("like-toggle");
  }

  likeOne.addEventListener("click", () => {
    likeOne.classList.toggle("like-toggle");

    localStorage.setItem(
      `like-${idx}`,
      likeOne.classList.contains("like-toggle"),
    );
  });
});

// O R D Span hover color chnage

const spanX = document.querySelectorAll(".spanX");

const h2Heading = document.querySelectorAll(".h2heading-text");
const paraHeading = document.querySelectorAll(".paragraph-text-ord");

const line1Box1 = document.querySelector(".bg-image1");
const line1Box2 = document.querySelector(".bg-image2");
const line1Box3 = document.querySelector(".bg-image3");
const line1Box4 = document.querySelector(".bg-image4");

let line1 = ["1-1", "1-2", "1-3", "1-4"];
let line2 = ["2-1", "2-2", "2-3", "2-4"];
let line3 = ["3-1", "3-2", "3-3", "3-4"];

let line1h2Text = ["Fathers Day", "Wedding Gift", "Mothers Day", "Anniversary"];
let line2h2Text = ["Plant Parent", "Grandparents", "Groom To Be", "Husband"];
let line3h2Text = [
  "Abstract & Patterns",
  "Celebrations",
  "Color & Gradients",
  "Family & Kids",
];

let line1ParaText = [
  "Honor Dad with a personalized Father Day Gift.",
  "Celebrate Love with Personalized Wedding Gift.",
  "Pamper Her with Personalized Mother Day Gift.",
  "Celebrate Your Love with a Custom Anniversary Gift.",
];
let line2ParaText = [
  "Encourage With a Green Gift.",
  "Cherish with a Thoughtful Gift.",
  "Gift Him Something Special for His Big Day.",
  "Surprice Your Husband with a Gift Hell Treasure.",
];
let line3ParaText = [
  "Explore Designs Where Art Meets Intricacy.",
  "Festivl Designs for Every Joyous Occasion.",
  "Embrace a Spectrum of Vibrant Colors and Smooth Gradients.",
  "Cherishable Designs Perfect for Family and Kids.",
  ,
];
let box4 = [line1Box1, line1Box2, line1Box3, line1Box4];

let selectChoice = 0;
console.log(selectChoice);

spanX[0].classList.add("activeColor");

spanX.forEach((span, idx) => {
  span.addEventListener("click", () => {
    spanX.forEach((item) => {
      item.classList.remove("activeColor");
    });
    span.classList.add("activeColor");
    selectChoice = idx;

    if (selectChoice === 0) {
      for (let i = 0; i < box4.length; i++) {
        box4[i].style.backgroundImage =
          `url("card-Image-ORD/${line1[i]}.jpeg")`;

        h2Heading[i].innerText = line1h2Text[i];
        paraHeading[i].innerText = line1ParaText[i];
      }
    } else if (selectChoice === 1) {
      for (let i = 0; i < box4.length; i++) {
        box4[i].style.backgroundImage =
          `url("card-Image-ORD/${line2[i]}.jpeg")`;

        h2Heading[i].innerText = line2h2Text[i];
        paraHeading[i].innerText = line2ParaText[i];
      }
    } else if (selectChoice === 2) {
      for (let i = 0; i < box4.length; i++) {
        box4[i].style.backgroundImage =
          `url("card-Image-ORD/${line3[i]}.jpeg")`;

        h2Heading[i].innerText = line3h2Text[i];
        paraHeading[i].innerText = line3ParaText[i];
      }
    }
  });
});
