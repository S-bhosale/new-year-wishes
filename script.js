let selected = "";

function choose(type) {

    selected = type;

    document.getElementById("friend")
        .classList.toggle("active", type === "friend");

    document.getElementById("love")
        .classList.toggle("active", type === "love");
}

function wish() {

    let name = document.getElementById("name").value.trim();

    if (!selected) {
        alert("Choose Friends or Loved Ones first 🎀");
        return;
    }

    if (!name) {
        alert("Please enter a name 💗");
        return;
    }

    let title = "";
    let message = "";

    if (selected === "friend") {

        title = "Dear " + name + " 🧸";

        message =
        "Happy New Year 2027! 💗 Thank you for all " +
        "the silly laughs, beautiful memories and " +
        "little moments. May your life always be " +
        "filled with happiness, success, adventures " +
        "and people who love you. Let's make more " +
        "unforgettable memories together. Love you, bestie! 🎀";

    } else {

        title = "My Dearest " + name + " 💌";

        message =
        "Happy New Year 2027! ❤️ You make my world " +
        "a little more beautiful just by being in it. " +
        "I wish you endless smiles, peaceful days, " +
        "beautiful dreams and all the happiness " +
        "your heart deserves. May we keep creating " +
        "sweet memories together. You are special to me! 💗";
    }

    document.getElementById("wishTitle").textContent = title;

    document.getElementById("wishMessage").textContent = message;

    document.getElementById("result").style.display = "block";

    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });

    hearts();
}

function hearts() {

    let symbols = ["💗", "🎀", "🌸", "♡", "🦋", "✨"];

    for (let i = 0; i < 35; i++) {

        let item = document.createElement("span");

        item.className = "float";

        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.left = Math.random() * 100 + "vw";

        item.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        document.body.appendChild(item);

        setTimeout(() => item.remove(), 7000);
    }
}

function copyWish() {

    let text =
        document.getElementById("wishTitle").textContent +
        "\n\n" +
        document.getElementById("wishMessage").textContent;

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
            .then(() => alert("Wish copied successfully! 💗"))
            .catch(() => alert("Unable to copy. Please copy manually."));
    } else {
        alert("Open the website using HTTPS to copy your wish.");
    }
}

function shareWish() {

    let text =
        document.getElementById("wishTitle").textContent +
        "\n\n" +
        document.getElementById("wishMessage").textContent;

    if (navigator.share) {
        navigator.share({
            title: "A Little Pink Wish 🎀",
            text: text
        }).catch(() => {});
    } else {
        copyWish();
    }
}

// Floating hearts animation
setInterval(() => {

    let item = document.createElement("span");

    item.className = "float";
    item.textContent = "♡";
    item.style.left = Math.random() * 100 + "vw";
    item.style.color = "#e68bad";
    item.style.fontSize = "22px";
    item.style.animationDuration = "7s";

    document.body.appendChild(item);

    setTimeout(() => item.remove(), 7000);

}, 1000);