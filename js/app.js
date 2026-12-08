// ======================================
// FAQAT SEN — ASOSIY DASTUR
// ======================================

const MAXFIY_PAROL = "Feruzam";

const gameArea = document.getElementById("gameArea");
const gameContent = document.getElementById("gameContent");

let oyinTaymeri = null;
let yurakTaymeri = null;
let ochilganKartalar = [];
let topilganJuftlar = 0;
let urinishlar = 0;
let quizSavoli = 0;
let yurakOchkolari = 0;
let yurakVaqti = 20;
let yurakYaratishTaymeri = null;
let yurakOyinFaol = false;
let yurakSavatchaJoy = 50;
let yurakChap = false;
let yurakOng = false;
let yuraklar = [];

// ======================================
// MAXFIY KIRISH
// ======================================

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("passwordInput");
const loginError = document.getElementById("loginError");

loginForm.addEventListener("submit", event => {
    event.preventDefault();

    if (passwordInput.value === MAXFIY_PAROL) {
        loginError.textContent = "";

        Navigation.show("envelope");

       if (typeof Music !== "undefined") {
    Music.play();
}
    } else {
        loginError.textContent = "Maxfiy so‘z noto‘g‘ri. Yana bir urinib ko‘r, go‘zalim.";
        passwordInput.value = "";
        passwordInput.focus();
    }
});


// ======================================
// KONVERTNI OCHISH
// ======================================

const envelopeButton = document.getElementById("envelopeButton");

envelopeButton.addEventListener("click", () => {
    if (envelopeButton.classList.contains("opened")) return;

    envelopeButton.classList.add("opened");

    setTimeout(() => {
        Navigation.show("letter");
    }, 1900);
});


// ======================================
// O‘YINLARNI BOSHQARISH
// ======================================

document.querySelectorAll("[data-game]").forEach(tugma => {
    tugma.addEventListener("click", () => {
        const oyinNomi = tugma.dataset.game;

        gameArea.classList.remove("hidden");

        gameArea.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        if (oyinNomi === "heart") yurakOyininiBoshlash();
        if (oyinNomi === "memory") xotiraOyininiBoshlash();
        if (oyinNomi === "quiz") mehrSinoviniBoshlash();
    });
});


// O‘yinlar ro‘yxatiga qaytish
document.getElementById("closeGame").addEventListener("click", () => {
    oyinniToxtatish();
    gameArea.classList.add("hidden");
    gameContent.innerHTML = "";

    document.querySelector(".game-grid").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
function oyinniToxtatish() {
    clearInterval(oyinTaymeri);
    clearInterval(yurakTaymeri);
    clearInterval(yurakYaratishTaymeri);

    oyinTaymeri = null;
    yurakTaymeri = null;
    yurakYaratishTaymeri = null;

    yurakOyinFaol = false;
    yurakChap = false;
    yurakOng = false;
    yuraklar = [];
}

 // ======================================
 // 1-O‘YIN: AYIQCHALAR BILAN YURAK TUTISH
 // ======================================

function yurakOyininiBoshlash() {
    oyinniToxtatish();

    yurakOchkolari = 0;
    yurakVaqti = 60;

    gameContent.innerHTML = `
        <div class="mini-game">
            <h2>🧸 Yuraklarni tut!</h2>
            <p>
                Ayiqchalarga yordam ber! Tushayotgan yurakchalarni
                savatchaga yig‘ib ol. 💗
            </p>

            <div class="game-stats">
                <div>Yig‘ilgan yurak: <strong id="yurakOchko">0</strong></div>
                <div>Qolgan vaqt: <strong id="yurakVaqt">60</strong></div>
            </div>

            <div class="heart-options">
                <label for="yurakDavomiyligi">
                    O‘yin davomiyligi:
                </label>
                <select id="yurakDavomiyligi">
                    <option value="20">20 soniya</option>
                    <option value="30">30 soniya</option>
                    <option value="40">40 soniya</option>
                    <option value="50">50 soniya</option>
                    <option value="60" selected>60 soniya</option>
                </select>
            </div>

            <div class="heart-game-board" id="heartBoard">
                <div class="heart-start">
                    Ayiqchalar seni kutmoqda! 🌷
                </div>

                <div class="bear-catcher" id="bearCatcher">
                    <span>🧸</span>
                    <span class="basket">🧺</span>
                    <span>🧸</span>
                </div>
            </div>

            <div class="heart-controls">
                <button id="heartLeft" class="move-button">⬅️</button>
                <button id="heartRight" class="move-button">➡️</button>
            </div>

            <p class="heart-hint">
                Klaviaturadagi ← → tugmalari bilan ham boshqarish mumkin.
            </p>

            <button class="primary-button" id="heartStart">
                O‘yinni boshlash ♡
            </button>

            <p class="game-result" id="heartResult"></p>
        </div>
    `;

    document.getElementById("heartStart")
        .addEventListener("click", yurakBoshlash);
}


// Klaviatura orqali boshqarish
document.addEventListener("keydown", event => {
    if (!yurakOyinFaol) return;

    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        event.preventDefault();
        yurakChap = true;
    }

    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        event.preventDefault();
        yurakOng = true;
    }
});

document.addEventListener("keyup", event => {
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        yurakChap = false;
    }

    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        yurakOng = false;
    }
});


function yurakBoshlash() {
    oyinniToxtatish();

    yurakOchkolari = 0;
    yurakSavatchaJoy = 50;
    yuraklar = [];

    const doska = document.getElementById("heartBoard");
    const ochko = document.getElementById("yurakOchko");
    const vaqt = document.getElementById("yurakVaqt");
    const natija = document.getElementById("heartResult");
    const catcher = document.getElementById("bearCatcher");

    const davomiylik = Number(
        document.getElementById("yurakDavomiyligi").value
    );

    yurakVaqti = davomiylik;
    yurakOyinFaol = true;

    ochko.textContent = "0";
    vaqt.textContent = yurakVaqti;
    natija.textContent = "";

    document.getElementById("yurakDavomiyligi").disabled = true;
    document.getElementById("heartStart").disabled = true;

    doska.querySelector(".heart-start")?.remove();

    function savatchaniYangilash() {
        catcher.style.left = yurakSavatchaJoy + "%";
    }

    savatchaniYangilash();

    // Telefon uchun boshqaruv tugmalari
    const chapTugma = document.getElementById("heartLeft");
    const ongTugma = document.getElementById("heartRight");

    chapTugma.addEventListener("pointerdown", event => {
        event.preventDefault();
        yurakChap = true;
    });

    ongTugma.addEventListener("pointerdown", event => {
        event.preventDefault();
        yurakOng = true;
    });

    [chapTugma, ongTugma].forEach(tugma => {
        ["pointerup", "pointerleave", "pointercancel"].forEach(hodisa => {
            tugma.addEventListener(hodisa, () => {
                yurakChap = false;
                yurakOng = false;
            });
        });
    });

    // Yangi yurakcha yaratish
    function yangiYurak() {
        if (!yurakOyinFaol) return;

        const yurak = document.createElement("div");
        const belgilar = ["💗", "💖", "💕", "💘", "💝"];

        yurak.className = "falling-heart";
        yurak.textContent =
            belgilar[Math.floor(Math.random() * belgilar.length)];

        const x = 5 + Math.random() * 90;

        yurak.style.left = x + "%";
        yurak.style.top = "0px";

        doska.appendChild(yurak);

        yuraklar.push({
            element: yurak,
            x: x,
            y: 0
        });
    }

    // O‘yin harakati
    oyinTaymeri = setInterval(() => {
        if (!yurakOyinFaol) return;

        // Ayiqchalarni harakatlantirish
        if (yurakChap) {
            yurakSavatchaJoy -= 1.1;
        }

        if (yurakOng) {
            yurakSavatchaJoy += 1.1;
        }

        yurakSavatchaJoy = Math.max(
            10,
            Math.min(90, yurakSavatchaJoy)
        );

        savatchaniYangilash();

        // Yurakchalarni pastga tushirish
        yuraklar.forEach((yurak, indeks) => {
            yurak.y += 2.1;
            yurak.element.style.top = yurak.y + "px";

            // Savatchaga yetib kelgan yurakchani tekshirish
            if (yurak.y >= doska.clientHeight - 85) {
                const masofa = Math.abs(yurak.x - yurakSavatchaJoy);

                if (masofa <= 13) {
    yurakOchkolari++;
    ochko.textContent = yurakOchkolari;

    // Ayiqchalar sakraydi
    catcher.classList.remove("bear-catch");
    void catcher.offsetWidth;
    catcher.classList.add("bear-catch");

    // Savatcha tebranadi
    catcher.classList.remove("basket-catch");
    void catcher.offsetWidth;
    catcher.classList.add("basket-catch");

    // Yig‘ilgan ochko belgisi
    const bonus = document.createElement("span");
    bonus.className = "catch-bonus";
    bonus.textContent = "+1 💗";
    bonus.style.left = yurak.x + "%";
    bonus.style.top = (doska.clientHeight - 100) + "px";

    doska.appendChild(bonus);
    setTimeout(() => bonus.remove(), 900);
}

                yurak.element.remove();
                yuraklar.splice(indeks, 1);
            }
        });

    }, 30);

    // Yurakchalar paydo bo‘lishi
    yangiYurak();

    yurakYaratishTaymeri = setInterval(yangiYurak, 900);

    // Vaqt hisobi
    yurakTaymeri = setInterval(() => {
        yurakVaqti--;
        vaqt.textContent = yurakVaqti;

        if (yurakVaqti <= 0) {
            yurakOyininiYakunlash();
        }
    }, 1000);
}


// O‘yin yakuni va gul sovg‘asi
function yurakOyininiYakunlash() {
    if (!yurakOyinFaol) return;

    yurakOyinFaol = false;

    clearInterval(oyinTaymeri);
    clearInterval(yurakTaymeri);
    clearInterval(yurakYaratishTaymeri);

    oyinTaymeri = null;
    yurakTaymeri = null;
    yurakYaratishTaymeri = null;

    yurakChap = false;
    yurakOng = false;

    const doska = document.getElementById("heartBoard");
    const natija = document.getElementById("heartResult");

    // Yig‘ilgan yurakchalar soniga qarab gul
    const gulSoni = Math.min(
        15,
        Math.max(1, Math.ceil(yurakOchkolari / 3))
    );

   const gullar = Array.from(
    { length: gulSoni },
    (_, i) => `
        <span class="flower-item" style="--gul-index:${i}">
            🌷
        </span>
    `
).join("");

  doska.innerHTML = `
    <div class="flower-reward">

        <div class="flower-sparkles">✨ 💗 ✨</div>

        <div class="flower-bouquet">
            ${gullar}
        </div>

        <div class="flower-title">
            <h2>Feruzam, bu gullar sen uchun! 💗</h2>
            <p>${yurakOchkolari} ta yurakcha yig‘ding!</p>
        </div>

        <div class="flower-love-message">
            Har bir gul — senga bo‘lgan mehrimdan bir belgi.
            Sen mening eng go‘zal gulimsan! ♡
        </div>

        <div class="flower-bottom">🌸 🌷 🌸</div>

    </div>
`;
    natija.textContent =
        "Barakalla! Ayiqchalar bilan ajoyib o‘ynading! 🧸";

    document.getElementById("heartStart").disabled = false;
    document.getElementById("heartStart").textContent =
        "Yana o‘ynash ♡";

    document.getElementById("yurakDavomiyligi").disabled = false;
}


// ======================================
// 2-O‘YIN: MUHABBAT XOTIRASI
// ======================================

function xotiraOyininiBoshlash() {
    oyinniToxtatish();

    ochilganKartalar = [];
    topilganJuftlar = 0;
    urinishlar = 0;

    const belgilar = [
        "🌸", "💗", "🌷", "🦋", "💖", "🌹",
        "🌸", "💗", "🌷", "🦋", "💖", "🌹"
    ];

    belgilar.sort(() => Math.random() - 0.5);

    gameContent.innerHTML = `
        <div class="mini-game">
            <h2>🌸 Muhabbat xotirasi</h2>

            <p>
                Kartalarni och va bir xil rasmlarni juftlashtir.
            </p>

            <div class="game-stats">
                <div>Topilgan juftlik: <strong id="juftlar">0 / 6</strong></div>
                <div>Urinishlar: <strong id="urinishlar">0</strong></div>
            </div>

            <div class="memory-board" id="memoryBoard"></div>

            <p class="game-result" id="memoryResult"></p>
        </div>
    `;

    const doska = document.getElementById("memoryBoard");

    belgilar.forEach((belgi, indeks) => {
        const karta = document.createElement("button");

        karta.className = "memory-card";
        karta.textContent = "?";
        karta.dataset.belgi = belgi;
        karta.dataset.indeks = indeks;

        karta.addEventListener("click", () => kartaOchish(karta));

        doska.appendChild(karta);
    });
}

function kartaOchish(karta) {
    if (
        karta.classList.contains("matched") ||
        karta.classList.contains("revealed") ||
        ochilganKartalar.length >= 2
    ) {
        return;
    }

    karta.classList.add("revealed");
    karta.textContent = karta.dataset.belgi;

    ochilganKartalar.push(karta);

    if (ochilganKartalar.length === 2) {
        urinishlar++;

        document.getElementById("urinishlar").textContent = urinishlar;

        const [birinchi, ikkinchi] = ochilganKartalar;

        if (birinchi.dataset.belgi === ikkinchi.dataset.belgi) {
            birinchi.classList.add("matched");
            ikkinchi.classList.add("matched");

            ochilganKartalar = [];
            topilganJuftlar++;

            document.getElementById("juftlar").textContent =
                `${topilganJuftlar} / 6`;

            if (topilganJuftlar === 6) {
                document.getElementById("memoryResult").textContent =
                    `Barakalla, Feruzam! Barcha juftliklarni ${urinishlar} ta urinishda topding! 💗`;
            }
        } else {
            setTimeout(() => {
                birinchi.classList.remove("revealed");
                ikkinchi.classList.remove("revealed");

                birinchi.textContent = "?";
                ikkinchi.textContent = "?";

                ochilganKartalar = [];
            }, 800);
        }
    }
}


// ======================================
// 3-O‘YIN: MEHR SINOVI
// ======================================

const mehrSavollari = [
    {
        savol: "Sening tabassuming men uchun nimani anglatadi?",
        javoblar: [
            "Oddiy bir tabassum",
            "Kunimni yorug‘ qiladigan baxt",
            "Shunchaki bir holat"
        ],
        togri: 1
    },
    {
        savol: "Sevgan insoningni qadrlashning eng yaxshi yo‘li qaysi?",
        javoblar: [
            "Faqat chiroyli so‘zlar aytish",
            "Uni tinglash va amalda qadrlash",
            "Hech narsa qilmaslik"
        ],
        togri: 1
    },
    {
        savol: "Mening senga eng katta tilagim nima?",
        javoblar: [
            "Doimo baxtli bo‘lishing",
            "Hech qachon kulmasliging",
            "Orzularingdan voz kechishing"
        ],
        togri: 0
    },
    {
        savol: "Agar ko‘nglingni og‘ritgan bo‘lsam, nima qilishim kerak?",
        javoblar: [
            "Hech narsa bo‘lmagandek yurish",
            "Xatoyimni tan olish va o‘zgarishga harakat qilish",
            "Seni ayblash"
        ],
        togri: 1
    }
];

function mehrSinoviniBoshlash() {
    oyinniToxtatish();

    quizSavoli = 0;

    gameContent.innerHTML = `
        <div class="mini-game">
            <h2>💕 Mehr sinovi</h2>

            <p>
                Savollarga javob ber. Har bir savolning o‘ziga xos ma’nosi bor.
            </p>

            <div id="quizContent"></div>
        </div>
    `;

    savolniChiqarish();
}

function savolniChiqarish() {
    const joy = document.getElementById("quizContent");

    if (quizSavoli >= mehrSavollari.length) {
        joy.innerHTML = `
            <div class="quiz-finish">
                <div class="quiz-big-heart">💗</div>
                <h2>Rahmat, Feruzam!</h2>

                <p>
                    Bu kichkina savollarning javobidan ham muhimroq
                    bir narsa bor: sening baxtli bo‘lishing.
                </p>

                <p>
                    Men seni qadrlashni faqat so‘zlar bilan emas,
                    amallarim bilan ham ko‘rsatishni istayman.
                </p>

                <h3>Seni juda yaxshi ko‘raman! ♡</h3>
            </div>
        `;

        return;
    }

    const savol = mehrSavollari[quizSavoli];

    joy.innerHTML = `
        <div class="quiz-question">
            <p class="quiz-counter">
                ${quizSavoli + 1} / ${mehrSavollari.length}-savol
            </p>

            <h3>${savol.savol}</h3>

            <div class="quiz-answers">
                ${savol.javoblar.map((javob, indeks) => `
                    <button class="quiz-answer" data-answer="${indeks}">
                        ${javob}
                    </button>
                `).join("")}
            </div>

            <p class="game-result" id="quizFeedback"></p>
        </div>
    `;

    document.querySelectorAll(".quiz-answer").forEach(tugma => {
        tugma.addEventListener("click", () => {
            const tanlov = Number(tugma.dataset.answer);

            document.querySelectorAll(".quiz-answer").forEach(
                javob => javob.disabled = true
            );

            const fikr = document.getElementById("quizFeedback");

            if (tanlov === savol.togri) {
                tugma.classList.add("correct-answer");
                fikr.textContent = "Ajoyib javob! 💗";
            } else {
                tugma.classList.add("wrong-answer");
                fikr.textContent = "Bu safar boshqa javob to‘g‘ri edi. ♡";

                document.querySelectorAll(".quiz-answer")[savol.togri]
                    .classList.add("correct-answer");
            }

            const davomTugmasi = document.createElement("button");

            davomTugmasi.className = "primary-button";
            davomTugmasi.textContent =
                quizSavoli === mehrSavollari.length - 1
                    ? "Yakuniy xabarni ochish ♡"
                    : "Keyingi savol →";

            davomTugmasi.addEventListener("click", () => {
                quizSavoli++;
                savolniChiqarish();
            });

            joy.appendChild(davomTugmasi);
        });
    });
}


// ======================================
// SUZIB YURUVCHI YURAKCHALAR
// ======================================

const particles = document.getElementById("particles");

function yurakZarrasi() {
    if (!particles) return;

    const yurak = document.createElement("span");

    yurak.className = "floating-heart";
    yurak.textContent = ["♡", "♥", "💕"][Math.floor(Math.random() * 3)];

    yurak.style.left = `${Math.random() * 100}%`;
    yurak.style.animationDuration = `${6 + Math.random() * 6}s`;
    yurak.style.opacity = `${0.2 + Math.random() * 0.4}`;

    particles.appendChild(yurak);

    setTimeout(() => yurak.remove(), 12000);
}

setInterval(yurakZarrasi, 1000);


// Dastur ishga tushdi
console.log("Faqat sen sayti ishga tushdi ♡");