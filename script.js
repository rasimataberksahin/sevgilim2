document.addEventListener("DOMContentLoaded", () => {

    /* =======================
       AYARLAR
    ======================= */
    const TOTAL_IMAGES = 12;
    const AUTOPLAY_MS = 4500;
    const TOGETHER_SINCE = "2025-07-06T03:00:00+03:00";

    /* =======================
       ELEMENTLER
    ======================= */
    const imgEl = document.getElementById("mainImg");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");
    const dotsWrap = document.getElementById("dots");
    const counterEl = document.getElementById("imgCounter");
    const togetherEl = document.getElementById("togetherText");
    const heartsWrap = document.querySelector(".hearts");

    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mobileNav");
    const menuOverlay = document.getElementById("menuOverlay");

    const infoBtn = document.getElementById("infoBtn");
    const infoBox = document.getElementById("infoBox");
    const infoOverlay = document.getElementById("infoOverlay");

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const closeBtn = document.querySelector(".lightbox-close");

    /* =======================
       SLIDER
    ======================= */
    const images = [];
    for (let i = 1; i <= TOTAL_IMAGES; i++) {
        images.push(`./assets/${i}.jpg`);
    }

    let index = 0;
    let autoplayTimer = null;
    let isHovering = false;

    function buildDots() {
        dotsWrap.innerHTML = "";
        images.forEach((_, i) => {
            const d = document.createElement("div");
            d.className = "dot";
            d.onclick = () => goTo(i);
            dotsWrap.appendChild(d);
        });
    }

    function updateUI() {
        imgEl.style.opacity = "0";
        imgEl.style.transform = "scale(1.05)";

        setTimeout(() => {
            imgEl.src = images[index];
            imgEl.style.opacity = "1";
            imgEl.style.transform = "scale(1)";
        }, 300);

        counterEl.textContent = `${index + 1} / ${images.length}`;
        document.querySelectorAll(".dot").forEach((d, i) =>
            d.classList.toggle("active", i === index)
        );
    }

    function goTo(i) {
        index = (i + images.length) % images.length;
        updateUI();
    }

    prevBtn.onclick = () => goTo(index - 1);
    nextBtn.onclick = () => goTo(index + 1);

    function startAutoplay() {
        autoplayTimer = setInterval(() => {
            if (!isHovering) goTo(index + 1);
        }, AUTOPLAY_MS);
    }

    imgEl.closest(".frame").addEventListener("mouseenter", () => isHovering = true);
    imgEl.closest(".frame").addEventListener("mouseleave", () => isHovering = false);

    /* =======================
       SAYAÇ
    ======================= */
    function updateTogether() {

        const start = new Date(TOGETHER_SINCE);
        const now = new Date();

        let diff = now - start;

        let seconds = Math.floor(diff / 1000);
        let minutes = Math.floor(seconds / 60);
        let hours = Math.floor(minutes / 60);
        let days = Math.floor(hours / 24);

        let years = Math.floor(days / 365);
        days %= 365;

        let months = Math.floor(days / 30);
        days %= 30;

        hours %= 24;
        minutes %= 60;
        seconds %= 60;

        togetherEl.textContent =
            `${years} yıl ` +
            `${months} ay ` +
            `${days} gün ` +
            `${hours} saat ` +
            `${minutes} dk ` +
            `${seconds} sn`;
    }


    /* =======================
       MENÜ
    ======================= */
    if (toggle && nav && menuOverlay) {
        toggle.onclick = () => {
            toggle.classList.toggle("active");
            nav.classList.toggle("active");
            menuOverlay.classList.toggle("active");
        };

        menuOverlay.onclick = () => {
            toggle.classList.remove("active");
            nav.classList.remove("active");
            menuOverlay.classList.remove("active");
        };
    }

    /* =======================
       INFO POPUP
    ======================= */
    if (infoBtn && infoBox && infoOverlay) {
        infoBtn.onclick = () => {
            infoBox.classList.toggle("active");
            infoOverlay.classList.toggle("active");
        };

        infoOverlay.onclick = () => {
            infoBox.classList.remove("active");
            infoOverlay.classList.remove("active");
        };
    }

    /* =======================
       LIGHTBOX
    ======================= */
    if (lightbox && lightboxImg && closeBtn) {
        document.querySelectorAll(".frame img").forEach(img => {
            img.onclick = () => {
                lightbox.classList.add("active");
                lightboxImg.src = img.src;
            };
        });

        closeBtn.onclick = () => lightbox.classList.remove("active");

        lightbox.onclick = e => {
            if (e.target === lightbox) {
                lightbox.classList.remove("active");
            }
        };
    }

    /* =======================
       ❤️ HEART ENGINE (TEK)
    ======================= */
    function createHeart() {
        if (!heartsWrap) return;

        const heart = document.createElement("div");
        heart.className = "heart";

        heart.innerHTML = `
        <svg viewBox="0 0 24 24">
        <path d="M12 21s-6-4.35-9-7.28C-1.5 9.5 1.5 3 6.75 4.5 9 5.25 12 8 12 8s3-2.75 5.25-3.5C22.5 3 25.5 9.5 21 13.72 18 16.65 12 21 12 21z"/>
        </svg>`;

        const size = 12 + Math.random() * 18;
        heart.style.width = size + "px";
        heart.style.height = size + "px";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (8 + Math.random() * 8) + "s";

        heartsWrap.appendChild(heart);
        setTimeout(() => heart.remove(), 15000);
    }

    function startHearts() {
        for (let i = 0; i < 25; i++) {
            setTimeout(createHeart, i * 150);
        }
        setInterval(createHeart, 1200);
    }

    /* =======================
       INIT
    ======================= */
    buildDots();
    goTo(0);
    startAutoplay();
    updateTogether();
    setInterval(updateTogether, 1000);
    startHearts();

    /* =======================
       BÖLÜM BUTONLARI
    ======================= */
    document.querySelectorAll(".js-go").forEach(btn => {
        btn.onclick = () => {
            const target = btn.dataset.target;
            document.querySelector(target).scrollIntoView({ behavior: "smooth" });
        };
    });

    document.querySelector(".js-surprise").onclick = () => {
        alert("💗 Sürpriz yakında... Seni çok seviyorum!");
    };

    /* =========================
🎵 GLOBAL MUSIC ENGINE — FINAL FIX
========================= */

    const music = document.getElementById("bgMusic");
    const musicBtn = document.querySelector(".js-surprise");

    let isPlaying = false;

    if (music) {

        const savedTime = localStorage.getItem("musicTime");
        const wasPlaying = localStorage.getItem("musicPlaying");

        if (savedTime) {
            music.currentTime = savedTime;
        }

        if (wasPlaying === "true") {

            // TARAYICI BLOĞUNU KIRMAK İÇİN USER INTERACTION HACK
            const tryPlay = () => {
                music.play()
                    .then(() => {
                        isPlaying = true;
                    })
                    .catch(() => { });
            };

            // sayfa açılır açılmaz dene
            setTimeout(tryPlay, 300);

            // kullanıcı ilk tıklayınca garanti başlat
            document.addEventListener("click", tryPlay, { once: true });
            document.addEventListener("touchstart", tryPlay, { once: true });
        }

        // sürekli state kaydet
        setInterval(() => {
            localStorage.setItem("musicTime", music.currentTime);
            localStorage.setItem("musicPlaying", !music.paused);
        }, 1000);
    }

    /* =========================
    🎵 MUSIC BUTTON CONTROL
    ========================= */

    if (music && musicBtn) {

        musicBtn.addEventListener("click", () => {

            if (!isPlaying) {
                music.play();
                musicBtn.textContent = "⏸ Müziği Durdur";
            } else {
                music.pause();
                musicBtn.textContent = "🎵 Müziği Aç";
            }

            isPlaying = !isPlaying;
        });
    }



    /* =========================
    QUIZ GEÇİŞ
    ========================= */

    const quizTrigger = document.getElementById("quizTrigger");

    if (quizTrigger) {
        quizTrigger.addEventListener("click", () => {
            window.location.href = "quiz.html";
        });
    }





});
