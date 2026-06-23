// ---------- floating petals ----------
const petalContainer = document.getElementById('petals');

for (let i = 0; i < 22; i++) {
  const p = document.createElement('div');
  p.className = 'petal';
  p.style.left = Math.random() * 100 + '%';
  p.style.animationDuration = (8 + Math.random() * 10) + 's';
  p.style.animationDelay = (Math.random() * 10) + 's';
  p.style.width = p.style.height = (8 + Math.random() * 10) + 'px';

  petalContainer.appendChild(p);
}

// ---------- page navigation ----------
function goTo(id) {
  const current = document.querySelector('.page.active');
  const next = document.getElementById(id);

  if (current) {
    current.classList.remove('active');
  }

  // Each .page is its own fixed, independently-scrolling container, so
  // window.scrollTo never actually moved anything here — the page being
  // navigated to could still be scrolled from a previous visit, making
  // long content (like the letter) look cut off at the top. Reset the
  // page's own scrollTop instead.
  next.scrollTop = 0;

  setTimeout(() => {
    next.classList.add('active');
    next.scrollTop = 0;
  }, 180);
}

// ---------- seal open ----------
const sealBtn = document.getElementById('sealBtn');

sealBtn.addEventListener('click', () => {
  sealBtn.classList.add('opened');

  setTimeout(() => {
    goTo('page-menu');
  }, 500);
});

// ---------- confetti ----------
function createConfetti() {
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');

    confetti.className = 'petal';

    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '40%';

    confetti.style.width = '10px';
    confetti.style.height = '10px';

    confetti.style.animationDuration =
      (2 + Math.random() * 2) + 's';

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 4000);
  }
}

// ---------- gift box ----------
const giftBox = document.getElementById('giftBox');
const giftReveal = document.getElementById('giftReveal');

let giftOpened = false;

giftBox.addEventListener('click', () => {

  if (giftOpened) return;

  giftOpened = true;

  giftBox.classList.add('opened');
  giftReveal.classList.add('show');

  createConfetti();
});

// ---------- music ----------
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');

musicBtn.addEventListener('click', () => {

  if (bgMusic.paused) {

    bgMusic.play()
      .then(() => {
        musicBtn.classList.add('playing');
      })
      .catch(() => {});

  } else {

    bgMusic.pause();
    musicBtn.classList.remove('playing');

  }
});