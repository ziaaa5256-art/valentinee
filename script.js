const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const main = document.getElementById("mainContainer");
const celebration = document.getElementById("celebration");
const finalPage = document.getElementById("finalPage");

const messages = [
    "Are you sure?",
    "Think again 😏",
    "Don't break my heart 💔",
    "Last chance!",
    "You can't escape 😄"
];

let index = 0;
let yesSize = 1.2;

// FIXED NO BUTTON (ALWAYS VISIBLE)
noBtn.addEventListener("click", () => {
    const box = main.getBoundingClientRect();
    const btn = noBtn.getBoundingClientRect();

    const maxX = box.width - btn.width;
    const maxY = box.height - btn.height;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    noBtn.innerText = messages[index];
    index = (index + 1) % messages.length;

    yesSize += 0.15;
    yesBtn.style.fontSize = yesSize + "rem";
});

// YES BUTTON FLOW
yesBtn.addEventListener("click", () => {
    main.classList.add("hidden");
    celebration.classList.remove("hidden");

    setTimeout(() => {
        celebration.classList.add("hidden");
        finalPage.classList.remove("hidden");
    }, 2500);
});
