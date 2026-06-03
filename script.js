const correctPass = "0904";
let enteredPass = "";
const dots = document.querySelectorAll(".dot");
const keys = document.querySelectorAll(".key[data-value]");
const deleteKey = document.getElementById("key-del");
const passwordScreen = document.getElementById("password-screen");
const passwordContent = document.querySelector(".password-content");
const mainExperience = document.getElementById("main-experience");
const popSound = document.getElementById("pop-sound");
const bgMusic = document.getElementById("bg-music");

const agePopup = document.getElementById("guess-age-popup");
const ageButtons = document.querySelectorAll(".age-btn");
const correctAge = "19";

const book = document.getElementById('book');
const pages = [];
const sound = document.getElementById("sound");

const musicBtn = document.getElementById("music-btn");
const music = document.getElementById("bg-music");
let isPlaying = false;

const openGiftBtn = document.getElementById("open-gift-btn");

const albumContainer = document.getElementById("album-container");

openGiftBtn.addEventListener("click", () => {
    if (!window.ageVerified) {
    agePopup.classList.add("show");
    return;
  }

  document.querySelector(".container").style.display = "none";

  document.getElementById("book").style.display = "block";

  startMusic();

});

function updateDots() {
  dots.forEach((dot, index) => {
    if (index < enteredPass.length) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function checkPass() {
  if (enteredPass === correctPass) {
    passwordScreen.style.opacity = "0";
    passwordScreen.style.visibility = "hidden";

   setTimeout(() => {
  passwordScreen.style.display = "none";

  document.querySelector(".container").style.display = "block";

  agePopup.classList.add("show");
}, 500);
  } else {
    passwordContent.classList.add("shake-content");
    setTimeout(() => {
      passwordContent.classList.remove("shake-content");
      enteredPass = "";
      updateDots();
    }, 500);
  }
}

keys.forEach((key) => {
  key.addEventListener("click", (e) => {
    e.stopPropagation();

    popSound.currentTime = 0;
    popSound.play().catch((e) => console.log("Pop sound deferred"));

    if (bgMusic.paused) {
      bgMusic.play().catch((e) => console.log("Music waiting for interaction"));
    }

    if (enteredPass.length < 4) {
      enteredPass += key.getAttribute("data-value");
      updateDots();
      if (enteredPass.length === 4) {
        setTimeout(checkPass, 300);
      }
    }
  });
});

deleteKey.addEventListener("click", (e) => {
  e.stopPropagation();

  popSound.currentTime = 0;
  popSound.play().catch((e) => console.log("Pop sound deferred"));

  if (enteredPass.length > 0) {
    enteredPass = enteredPass.slice(0, -1);
    updateDots();
  }
});

ageButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.age;
    if (selected === correctAge) {

      agePopup.classList.remove("show");

      alert("Đúng rồi 😎");

     window.ageVerified = true;
    } else {
         alert("Sai rồi 😝 Chọn lại đi!");
    }
  });
});
  const modeToggleBtn = document.getElementById("mode-toggle");
  function updateModeIcon() {
    modeToggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  }
  modeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    updateModeIcon();
  });
  updateModeIcon();



  function playMusicOnClick() {
    if (!isPlaying) {
      music.volume = 0.8;
      music.play()
      .then(() => {
        musicBtn.textContent = "🔊";
        isPlaying = true;
      })
      .catch(() => {
        musicBtn.textContent = "🔇";
        isPlaying = false;
      });
   }
 }

 document.body.addEventListener("click", function once() {
  playMusicOnClick();
  document.body.removeEventListener("click", once);
 });


  musicBtn.addEventListener("click", () => {
    if (isPlaying) {
      music.pause();
      musicBtn.textContent = "🔇";
    } else {
      music.play();
      musicBtn.textContent = "🔊";
    }
    isPlaying = !isPlaying;
  });

  function startMusic() {
  if (sound && sound.paused) {
    sound.currentTime = 11;
    sound.play().catch(err => console.log(err));
  }
}

const introPage = document.createElement('div');
introPage.className = 'page';
introPage.dataset.originalZ = 100;
introPage.style.zIndex = 100;

const introFront = document.createElement('div');
introFront.className = 'front';
introFront.innerHTML = `
  <div class="intro-content">
    <h1>Album của người đáng yêu nhất thế giới</h1>
    <div><em>Lan Anh</em></div>
    <div>🎁❤️🎁</div>
  </div>
`;
const introBack = document.createElement('div');
introBack.className = 'back';

introPage.appendChild(introFront);
introPage.appendChild(introBack);
book.appendChild(introPage);
pages.push(introPage);

const images = [];
for (let i = 1; i <= 7; i++) { //Chỉnh số lượng ảnh ở đây
  images.push(`./asset/photos/Anh (${i}).png`);
}

for (let i = 0; i < images.length; i += 2) {
  const page = document.createElement('div');
  page.className = 'page';
  const z = 99 - i;
  page.dataset.originalZ = z;
  page.style.zIndex = z;

  const front = document.createElement('div');
  front.className = 'front';
  const frontImg = document.createElement('img');
  frontImg.src = images[i];
  front.appendChild(frontImg);

  const back = document.createElement('div');
  back.className = 'back';
  if (images[i + 1]) {
    const backImg = document.createElement('img');
    backImg.src = images[i + 1];
    back.appendChild(backImg);
  }

  page.appendChild(front);
  page.appendChild(back);
  book.appendChild(page);
  pages.push(page);
}

const endPage = document.createElement('div');
endPage.className = 'page';
endPage.dataset.originalZ = 0;
endPage.style.zIndex = 0;

const endFront = document.createElement('div');
endFront.className = 'front';
endFront.innerHTML = `
  <div class="end-content">
    <h2>❤️ Lời nhắn nho nhỏ ❤️</h2>
    <span id="ending-text"></span>
  </div>
`;

const endBack = document.createElement('div');
endBack.className = 'back';
endBack.style.background = '#fff';

endPage.appendChild(endFront);
endPage.appendChild(endBack);
book.appendChild(endPage);
pages.push(endPage);

function typewriterEffect(text, element, speed = 40) {
  let i = 0;
  function type() {
    if (i < text.length) {
      element.innerHTML += text[i] === '\n' ? '<br>' : text[i];
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

let currentTopZ = 200;
let typed = false;

pages.forEach((page) => {
  let startX = 0;
  const front = page.querySelector('.front');
  const back = page.querySelector('.back');

  const flipForward = () => {
    if (!page.classList.contains('flipped')) {
      page.classList.add('flipped');

      if (page === pages[pages.length - 2] && !typed) {
        const endText = document.getElementById('ending-text');
        const content = `🌷 Chúc bạn hôm nay có thật nhiều niềm vui, cười nhiều hơn một chút, mệt ít hơn một chút và gặp thật nhiều điều dễ thương.🌷\nNhớ chăm sóc bản thân nhé, vì bạn rất đáng quý đó! 💖`;
        setTimeout(() => typewriterEffect(content, endText), 800);
        typed = true;
      }

      setTimeout(() => {
        page.style.zIndex = 0;
      }, 1000);
    }
  };

  const flipBackward = () => {
    if (page.classList.contains('flipped')) {
      page.classList.remove('flipped');
      currentTopZ++;
      page.style.zIndex = currentTopZ;
    }
  };

  front.addEventListener('click', flipForward);
  back.addEventListener('click', flipBackward);

  page.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  });

  page.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - startX;
    if (diff < -30) flipForward();
    else if (diff > 30) flipBackward();
  });

});
