const affirmations = [
    "You belong in STEM.",
    "Your mind is powerful.",
    "You are capable of amazing things.",
    "You deserve every opportunity you earn.",
    "You bring a unique and needed perspective.",
    "You are enough — exactly as you are.",
    "You are strong, resilient, and brilliant."
];

function newAffirmation() {
    const randomIndex = Math.floor(Math.random() * affirmations.length);
    const message = affirmations[randomIndex];
    document.getElementById("affirmation-box").textContent = message;
}

function saveAffirmation() {
    const current = document.getElementById("affirmation-box").textContent;
    const favorites = document.getElementById("favorites");

    if (current.trim() !== "") {
        const li = document.createElement("li");
        li.textContent = current;
        favorites.appendChild(li);
    }
}