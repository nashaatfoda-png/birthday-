/* ==========================================
   Happy Birthday Noory
   Premium Edition
========================================== */

// ===============================
// Elements
// ===============================

const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");

const passwordScreen = document.getElementById("password-screen");
const passwordBtn = document.getElementById("passwordBtn");
const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("passwordError");

const mainContent = document.getElementById("mainContent");

const finalScreen = document.getElementById("finalScreen");
const surpriseBtn = document.getElementById("surpriseBtn");

const music = document.getElementById("birthdayMusic");

const heartsContainer = document.getElementById("hearts");

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

// ===============================
// Canvas Size
// ===============================

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

// ===============================
// Intro
// ===============================

startBtn.addEventListener("click",()=>{

    intro.classList.add("hidden");

    passwordScreen.classList.remove("hidden");

});

// ===============================
// Password
// ===============================

passwordBtn.addEventListener("click",checkPassword);

passwordInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        checkPassword();

    }

});

function checkPassword(){

    if(passwordInput.value==="Noory"){

        passwordScreen.classList.add("hidden");

        mainContent.classList.remove("hidden");

        music.play();

        launchFireworks();

    }

    else{

        passwordError.innerHTML="Wrong Password ❤️";

        passwordInput.value="";

    }

}

// ===============================
// Countdown
// ===============================

// عدل التاريخ هنا

const birthday = new Date("April 4, 2027 00:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

function updateCountdown(){

    const now = new Date().getTime();

    const distance = birthday - now;

    if(distance<0){

        days.innerHTML="00";
        hours.innerHTML="00";
        minutes.innerHTML="00";
        seconds.innerHTML="00";

        return;

    }

    days.innerHTML=Math.floor(distance/(1000*60*60*24));

    hours.innerHTML=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    minutes.innerHTML=Math.floor((distance%(1000*60*60))/(1000*60));

    seconds.innerHTML=Math.floor((distance%(1000*60))/1000);

}

setInterval(updateCountdown,1000);

updateCountdown();

// ===============================
// Floating Hearts
// ===============================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=
    (5+Math.random()*4)+"s";

    heart.style.opacity=Math.random();

    heart.style.transform=
    `scale(${0.5+Math.random()}) rotate(45deg)`;

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,350);// ==========================================
// FIREWORKS ENGINE
// ==========================================

let particles = [];

class Particle{

    constructor(x,y,color){

        this.x = x;
        this.y = y;

        this.radius = Math.random()*3+2;

        this.color = color;

        this.speed =
        Math.random()*6+2;

        this.angle =
        Math.random()*Math.PI*2;

        this.life = 100;

        this.alpha = 1;

    }

    update(){

        this.x += Math.cos(this.angle)*this.speed;

        this.y += Math.sin(this.angle)*this.speed;

        this.speed *= .98;

        this.life--;

        this.alpha = this.life/100;

    }

    draw(){

        ctx.save();

        ctx.globalAlpha = this.alpha;

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI*2
        );

        ctx.fillStyle = this.color;

        ctx.shadowBlur = 20;

        ctx.shadowColor = this.color;

        ctx.fill();

        ctx.restore();

    }

}

// ==========================================
// Colors
// ==========================================

const colors=[

"#ff1744",
"#ff4569",
"#ffffff",
"#ff8a80",
"#ff5252",
"#ffd1dc"

];

// ==========================================
// Explosion
// ==========================================

function explode(x,y){

    for(let i=0;i<120;i++){

        particles.push(

            new Particle(

                x,
                y,

                colors[
                    Math.floor(
                        Math.random()*colors.length
                    )
                ]

            )

        );

    }

}

// ==========================================
// Animation
// ==========================================

function animateFireworks(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach((particle,index)=>{

        particle.update();

        particle.draw();

        if(particle.life<=0){

            particles.splice(index,1);

        }

    });

    requestAnimationFrame(
        animateFireworks
    );

}

animateFireworks();

// ==========================================
// Launch Fireworks
// ==========================================

function launchFireworks(){

    let counter = 0;

    const interval = setInterval(()=>{

        explode(

            Math.random()*canvas.width,

            Math.random()*canvas.height*0.6+80

        );

        counter++;

        if(counter>=18){

            clearInterval(interval);

        }

    },350);

}

// ==========================================
// Click Firework
// ==========================================

window.addEventListener("click",(e)=>{

    explode(

        e.clientX,

        e.clientY

    );

});

// ==========================================
// Random Fireworks
// ==========================================

setInterval(()=>{

    if(!mainContent.classList.contains("hidden")){

        explode(

            Math.random()*canvas.width,

            Math.random()*canvas.height*0.5

        );

    }

},5000);// ==========================================
// SCROLL REVEAL
// ==========================================

const reveals = document.querySelectorAll("section");

function revealOnScroll(){

    const windowHeight = window.innerHeight;

    reveals.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        if(top < windowHeight - 120){

            section.classList.add("fadeUp");

        }

    });

}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();

// ==========================================
// LOVE LETTER TYPEWRITER EFFECT
// ==========================================

const letter = document.querySelector(".letter");

const originalLetter = letter.innerHTML;

letter.innerHTML = "";

let index = 0;

function typeWriter(){

    if(index < originalLetter.length){

        letter.innerHTML += originalLetter.charAt(index);

        index++;

        setTimeout(typeWriter,25);

    }

}

setTimeout(typeWriter,1200);

// ==========================================
// MUSIC
// ==========================================

music.volume = 0.55;

document.addEventListener("visibilitychange",()=>{

    if(document.hidden){

        music.pause();

    }else{

        music.play().catch(()=>{});

    }

});

// ==========================================
// FINAL SURPRISE
// ==========================================

surpriseBtn.addEventListener("click",()=>{

    mainContent.classList.add("hidden");

    finalScreen.classList.remove("hidden");

    launchFireworks();

    // ألعاب نارية إضافية

    let count = 0;

    const celebration = setInterval(()=>{

        explode(

            Math.random()*canvas.width,

            Math.random()*canvas.height*0.5

        );

        count++;

        if(count > 35){

            clearInterval(celebration);

        }

    },250);

    // قلوب أكثر

    const heartsRain = setInterval(()=>{

        for(let i=0;i<8;i++){

            createHeart();

        }

    },250);

    setTimeout(()=>{

        clearInterval(heartsRain);

    },10000);

});

// ==========================================
// Keyboard Shortcuts
// ==========================================

// Space => Play / Pause

window.addEventListener("keydown",(e)=>{

    if(e.code==="Space"){

        e.preventDefault();

        if(music.paused){

            music.play();

        }else{

            music.pause();

        }

    }

});

// F => Fireworks

window.addEventListener("keydown",(e)=>{

    if(e.key.toLowerCase()=="f"){

        launchFireworks();

    }

});

// H => Hearts

window.addEventListener("keydown",(e)=>{

    if(e.key.toLowerCase()=="h"){

        for(let i=0;i<40;i++){

            setTimeout(createHeart,i*80);

        }

    }

});

// ==========================================
// Welcome Console Message
// ==========================================

console.clear();

console.log("%c❤️ Happy Birthday Noory ❤️",
"color:#ff1744;font-size:28px;font-weight:bold;");

console.log("%cMade with Love",
"color:white;font-size:18px;");

// ==========================================
// End
// ==========================================