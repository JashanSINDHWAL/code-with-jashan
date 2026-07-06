// =============================
// YES BUTTON FOLLOW CURSOR
// =============================

const yesBtn = document.getElementById("yesBtn");

// Cursor Position
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

// Button Position
let currentX = window.innerWidth / 2;
let currentY = window.innerHeight / 2;

// Follow Speed
const speed = 0.08;

// Mouse Move
document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Smooth Animation
function animate() {

    currentX += (mouseX - currentX) * speed;
    currentY += (mouseY - currentY) * speed;

    yesBtn.style.left = `${currentX - yesBtn.offsetWidth / 2}px`;
    yesBtn.style.top = `${currentY - yesBtn.offsetHeight / 2}px`;

    requestAnimationFrame(animate);
}

animate();


// =============================
// NO BUTTON ESCAPE EFFECT
// =============================

const escapeBtn = document.querySelector(".escape-btn");

escapeBtn.addEventListener("mouseenter", () => {

    const maxX = window.innerWidth - escapeBtn.offsetWidth;
    const maxY = window.innerHeight - escapeBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    escapeBtn.style.left = randomX + "px";
    escapeBtn.style.top = randomY + "px";

});


// =============================
// YES BUTTON CLICK EFFECT
// =============================

const question = document.getElementById("question");

yesBtn.addEventListener("click", () => {

    // Fade Out
    question.classList.add("fade-out");
    yesBtn.classList.add("fade-out");
    escapeBtn.classList.add("fade-out");

    // Remove after animation
    setTimeout(() => {

        question.remove();
        yesBtn.remove();
        escapeBtn.remove();

    },700);

    // Show Thank You
    thanks.classList.add("show");



    // Left Firework
    confetti({

        particleCount:220,
        angle:60,
        spread:120,

        origin:{
            x:0,
            y:.7
        }

    });



    // Right Firework

    confetti({

        particleCount:220,
        angle:120,
        spread:120,

        origin:{
            x:1,
            y:.7
        }

    });



    // Center Blast

    confetti({

        particleCount:300,

        spread:360,

        startVelocity:45,

        origin:{
            x:.5,
            y:.5
        }

    });




    // Continuous Celebration

    const celebration = setInterval(()=>{

        confetti({

            particleCount:10,

            spread:70,

            gravity:.45,

            scalar:1.4,

            startVelocity:22,

            origin:{
                x:Math.random(),
                y:0
            }

        });

    },150);



    setTimeout(()=>{

        clearInterval(celebration);

    },7000);

});