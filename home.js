
const openButton = document.getElementById("openLetter");
const closeButton = document.getElementById("closeLetter");
const overlay = document.getElementById("letterOverlay");

const titleElement = document.getElementById("typingTitle");
const highlightElement = document.getElementById("typingHighlight");
const descriptionElement = document.getElementById("typingDescription");

const letterLabel = document.getElementById("typingLetterLabel");
const letterTitle = document.getElementById("typingLetterTitle");
const letterContent = document.getElementById("typingLetterContent");
const signature = document.getElementById("typingSignature");
const signatureContainer = document.getElementById("letterSignature");

// MAIN TEXT

const firstTitle = "Happy Mother's";
const secondTitle = "Dayy ibukkk.";

const descriptionText =
  "For all the love, sacrifices, and little things that mean more than words could ever say.";

// LETTER TEXT

const letterLabelText = "PESAN BUAT IBUKK";
const letterTitleText = "Dear, Mom ♡";

const letterMessage = `Untuk Ibu tersayang,

Terima kasih telah menjadi rumah paling nyaman,
tempat pulang yang selalu penuh kasih sayang.
Terima kasih untuk setiap doa, perhatian,
pengorbanan, dan cinta yang mungkin tidak selalu
bisa di ungkapkan dengan kata-kata.

Maaf jika selama ini masih banyak hal yang belum
bisa kubalas. Aku mungkin tidak selalu pandai
mengungkapkan rasa sayang, tetapi ketahuilah
bahwa Ibu selalu menjadi seseorang yang sangat
berarti dalam hidupku.

Semoga Ibu selalu diberikan kebahagiaan,
kesehatan, dan umur yang penuh berkah. 
sehatt teruss, bahagiaa, rezekinyaaa buanyakk.
aminnn.

I love you, ibukkk. ♡`;

const signatureText = "dari anakmuu tercintaa noura bintang atmajaa";

// SPEED

const titleSpeed = 95;
const descriptionSpeed = 28;
const letterSpeed = 35;
const letterTitleSpeed = 90;

const sleep = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

// TYPEWRITER

async function typeText(element, text, speed) {
  for (const character of text) {
    element.textContent += character;
    await sleep(speed);
  }
}

// MAIN ANIMATION

async function startTyping() {
  await sleep(500);

  await typeText(titleElement, firstTitle, titleSpeed);

  await sleep(250);

  await typeText(highlightElement, secondTitle, titleSpeed);

  await sleep(350);

  await typeText(
    descriptionElement,
    descriptionText,
    descriptionSpeed
  );
}

startTyping();

// LETTER ANIMATION

let letterStarted = false;

async function startLetterTyping() {
  if (letterStarted) return;

  letterStarted = true;

  await sleep(450);

  await typeText(letterLabel, letterLabelText, 65);

  await sleep(350);

  await typeText(letterTitle, letterTitleText, letterTitleSpeed);

  await sleep(350);

  await typeText(letterContent, letterMessage, letterSpeed);

  await sleep(350);

  signatureContainer.classList.add("visible");

  await typeText(signature, signatureText, 90);
}

// OPEN LETTER

function openLetter() {
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";

  startLetterTyping();
}

// CLOSE LETTER

function closeLetter() {
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

openButton.addEventListener("click", openLetter);

closeButton.addEventListener("click", closeLetter);

// CLICK OUTSIDE

overlay.addEventListener("click", event => {
  if (event.target === overlay) {
    closeLetter();
  }
});

// ESCAPE KEY

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeLetter();
  }
});
