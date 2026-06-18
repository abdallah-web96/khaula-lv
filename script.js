const heartsContainer = document.querySelector(".floating-hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    let position = 100;

    const interval = setInterval(() => {

        position -= 1;

        heart.style.top = position + "vh";

        if(position < -10){
            clearInterval(interval);
            heart.remove();
        }

    }, 50);
}

setInterval(createHeart, 800);