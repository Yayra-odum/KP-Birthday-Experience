
function beginExperience() {
    const music = document.getElementById("birthdayMusic");

    if (music) {
        music.play().catch(error => {
            console.log("Music playback:", error);
        });
    }

    document.querySelector(".welcome-screen").innerHTML = `
        <p class="eyebrow">A PRIVATE EXPERIENCE</p>
        <h1>Before we begin...</h1>
        <p class="subtitle">There is a little secret waiting for you.</p>
        <input type="password" id="codeInput" placeholder="ENTER ACCESS CODE">
        <p id="codeMessage"></p>
        <button onclick="checkCode()">UNLOCK</button>
        <p class="footer">SOME MOMENTS ARE TIMELESS</p>
    `;
}

function checkCode() {
    const code = document.getElementById("codeInput").value;
    const message = document.getElementById("codeMessage");

    if (code === "1812") {
        showGreeting();
    } else {
        message.textContent = "That isn't the right code. Try again.";
    }
}

function showGreeting() {
    document.querySelector(".welcome-screen").innerHTML = `
        <p class="eyebrow">ACCESS GRANTED</p>
        <h1>KP, this one's<br>all about you.</h1>
        <p class="subtitle">
            A little experience created to celebrate someone special.
        </p>
        <button onclick="showMemories()">ENTER YOUR MOMENTS</button>
        <p class="footer">CHAPTER 18 · DECEMBER 18</p>
    `;
}

function showMemories() {
    document.querySelector(".welcome-screen").innerHTML = `
        <p class="eyebrow">CHAPTER THREE · THE MEMORIES</p>
        <h1>A face worth<br>remembering.</h1>
        <p class="subtitle">A few snapshots of someone truly special.</p>

        <div class="gallery">
            <img src="images/kp-1.png" alt="KP enjoying a moment">
            <img src="images/kp-2.jpg" alt="KP portrait">
            <img src="images/kp-3.png" alt="KP">
        </div>

        <p class="subtitle">
            Three pictures. Countless reasons to celebrate you.
        </p>
        <button onclick="showLetter()">READ YOUR LETTER</button>
        <p class="footer">SOME MOMENTS ARE TIMELESS</p>
    `;
}

function showLetter() {
    document.querySelector(".welcome-screen").innerHTML = `
        <p class="eyebrow">TO KP, ON YOUR EIGHTEENTH</p>
        <h1>Dear KP,</h1>

        <p class="subtitle">
            Eighteen years of life, growth and becoming.
            <br><br>
            You are caring in ways that matter, thoughtful
            in ways that are remembered, and loving in ways
            that make people feel valued.
            <br><br>
            I hope this new chapter brings you beautiful
            opportunities, genuine happiness and countless
            reasons to be proud of yourself.
            <br><br>
            Never stop being the wonderful person you are.
            <br><br>
            Happy 18th Birthday, KP.
        </p>

        <button onclick="showCelebration()">CONTINUE</button>
        <p class="footer">A NEW CHAPTER AWAITS</p>
    `;
}

function showCelebration() {
    document.querySelector(".welcome-screen").innerHTML = `
        <div class="final-reveal">
            <p class="eyebrow">THE NEXT CHAPTER</p>
            <h1 class="chapter-text">A new chapter<br>begins...</h1>
            <p class="subtitle">And it has your name on it.</p>
            <button onclick="startCountdown()">CONTINUE</button>
        </div>
    `;
}
function startCountdown() {
    const screen = document.querySelector(".welcome-screen");
    const chime = document.getElementById("countdownChime");
    let count = 3;

    function showNumber() {
        screen.innerHTML = `
            <div class="final-reveal countdown-screen">
                <p class="eyebrow">THE MOMENT IS HERE</p>
                <h1 class="countdown-number">${count}</h1>
                <p class="subtitle">Get ready...</p>
            </div>
        `;

        if (chime) {
            chime.currentTime = 0;
            chime.play().catch(error => {
                console.log("Chime playback:", error);
            });
        }

        if (count > 1) {
            count--;
            setTimeout(showNumber, 1000);
        } else {
            setTimeout(revealBirthday, 1000);
        }
    }

    showNumber();
}

function revealBirthday() {
    document.querySelector(".welcome-screen").innerHTML = `
        <div class="final-reveal">

            <div class="gold-particles">
                ${Array(20).fill("<span></span>").join("")}
            </div>

            <p class="eyebrow">18 YEARS OF BECOMING</p>

            <h1 class="birthday-title">
                HAPPY<br>
                18TH<br>
                BIRTHDAY,<br>
                KP.
            </h1>

            <p class="subtitle">
                May this chapter be your best one yet.
            </p>

            <button onclick="showCreatorNote()">
                A LITTLE NOTE FROM THE CREATOR
            </button>
        </div>
    `;
}

function showCreatorNote() {
    document.querySelector(".welcome-screen").innerHTML = `
        <div class="final-reveal">
            <p class="eyebrow">A LITTLE NOTE FROM THE CREATOR</p>

            <h1>Behind this<br>little experience...</h1>

            <p class="subtitle">
                There is a girl learning to turn curiosity into code.
                <br><br>
                Still learning. Still making mistakes.
                Still figuring things out.
                <br><br>
                But she decided to create something special,
                one line of code at a time.
                <br><br>
                Made with love, curiosity,
                and a little bit of code.
            </p>

            <p class="footer">
                CREATED WITH CARE · DECEMBER 2026
            </p>
            <button onclick="showSecretMessage()">
             ONE LAST SECRET
             </button>
        </div>
    `;
}

function showSecretMessage() {
    document.querySelector(".welcome-screen").innerHTML = `
        <div class="final-reveal">
            <p class="eyebrow">A LITTLE PIECE OF MY HEART</p>

            <h1>Before you go, KP...</h1>

            <p class="subtitle">
                I hope you know just how much you are appreciated.
                <br><br>
                Some people come into our lives and make
                ordinary moments feel a little more special.
                You are one of those people.
                <br><br>
                I hope life is gentle with you.
                I hope your dreams find their way to you,
                your efforts turn into beautiful results,
                and you never run out of reasons to smile.
                <br><br>
                As you step into this new chapter,
                never forget how much potential you carry
                and how many beautiful things still await you.
                <br><br>
                Thank you for being you.
                Thank you for the memories, the laughter,
                and the little moments that mean more
                than words can explain.
                <br><br>
                If this little creation makes you smile,
                then every line of code was worth it.
                <br><br>
                Happy birthday, KP.
                You deserve beautiful things.
            </p>

            <p class="footer">
                MADE WITH CARE · JUST FOR YOU
            </p>
            <button class="replay-button" onclick="location.reload()">
    REPLAY THE EXPERIENCE
</button>
        </div>
    `;
}
