const getPoints = () => parseInt(localStorage.getItem("hd_points") || "850");
const setPoints = (pts) => localStorage.setItem("hd_points", pts);
const esc = (s) => encodeURIComponent(s);
const uri = (svg) => "data:image/svg+xml;charset=utf-8," + esc(svg);

// ── CUPS ──────────────────────────────────────────────────────────────
const CUPS = {
    cup: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6b1829"/><stop offset="100%" stop-color="#2d0712"/></linearGradient>
            <filter id="sh"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#2d0712" flood-opacity="0.3"/></filter>
          </defs>
          <path d="M38 172 L22 86 L178 86 L162 172 C157 196, 43 196, 38 172Z" fill="url(#cg)" filter="url(#sh)"/>
          <rect x="16" y="77" width="168" height="15" rx="7" fill="#c9a84c"/>
          <circle cx="100" cy="142" r="27" fill="rgba(255,255,255,0.05)" stroke="rgba(201,168,76,0.25)" stroke-width="1.5"/>
          <text x="100" y="149" fill="#c9a84c" font-family="Georgia,serif" font-size="17" text-anchor="middle" font-weight="bold">HD</text>
          <path d="M50 91 Q58 112 54 148" stroke="rgba(255,255,255,0.09)" stroke-width="7" fill="none" stroke-linecap="round"/>
        </svg>`,

    cone: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cg" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#d4a050"/><stop offset="100%" stop-color="#7a4a10"/></linearGradient>
            <filter id="sh"><feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#2d0712" flood-opacity="0.22"/></filter>
          </defs>
          <path d="M28 86 L100 204 L172 86Z" fill="url(#cg)" filter="url(#sh)"/>
          <line x1="34" y1="102" x2="166" y2="102" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
          <line x1="43" y1="118" x2="157" y2="118" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
          <line x1="55" y1="134" x2="145" y2="134" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
          <line x1="68" y1="150" x2="132" y2="150" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
          <line x1="82" y1="166" x2="118" y2="166" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
          <line x1="62" y1="86" x2="42" y2="160" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
          <line x1="82" y1="86" x2="68" y2="178" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
          <line x1="100" y1="86" x2="100" y2="198" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
          <line x1="118" y1="86" x2="132" y2="178" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
          <line x1="138" y1="86" x2="158" y2="160" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
          <rect x="22" y="77" width="156" height="14" rx="7" fill="#4a0e1f"/>
        </svg>`,

    waffle: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="wg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c8712a"/><stop offset="100%" stop-color="#6a3808"/></linearGradient>
            <filter id="sh"><feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#2d0712" flood-opacity="0.22"/></filter>
          </defs>
          <path d="M28 86 L100 204 L172 86Z" fill="url(#wg)" filter="url(#sh)"/>
          <line x1="32" y1="96" x2="168" y2="96" stroke="rgba(255,255,255,0.28)" stroke-width="1.3"/>
          <line x1="38" y1="108" x2="162" y2="108" stroke="rgba(255,255,255,0.28)" stroke-width="1.3"/>
          <line x1="47" y1="120" x2="153" y2="120" stroke="rgba(255,255,255,0.28)" stroke-width="1.3"/>
          <line x1="56" y1="132" x2="144" y2="132" stroke="rgba(255,255,255,0.28)" stroke-width="1.3"/>
          <line x1="66" y1="144" x2="134" y2="144" stroke="rgba(255,255,255,0.28)" stroke-width="1.3"/>
          <line x1="76" y1="156" x2="124" y2="156" stroke="rgba(255,255,255,0.28)" stroke-width="1.3"/>
          <line x1="86" y1="168" x2="114" y2="168" stroke="rgba(255,255,255,0.28)" stroke-width="1.3"/>
          <line x1="55" y1="86" x2="34" y2="155" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"/>
          <line x1="69" y1="86" x2="53" y2="170" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"/>
          <line x1="83" y1="86" x2="74" y2="183" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"/>
          <line x1="100" y1="86" x2="100" y2="198" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"/>
          <line x1="117" y1="86" x2="126" y2="183" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"/>
          <line x1="131" y1="86" x2="147" y2="170" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"/>
          <line x1="145" y1="86" x2="166" y2="155" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"/>
          <!-- crispy raised rim -->
          <rect x="20" y="77" width="160" height="13" rx="6" fill="#5c2e08"/>
          <line x1="40" y1="77" x2="40" y2="90" stroke="rgba(255,220,150,0.35)" stroke-width="2.5"/>
          <line x1="60" y1="77" x2="60" y2="90" stroke="rgba(255,220,150,0.35)" stroke-width="2.5"/>
          <line x1="80" y1="77" x2="80" y2="90" stroke="rgba(255,220,150,0.35)" stroke-width="2.5"/>
          <line x1="100" y1="77" x2="100" y2="90" stroke="rgba(255,220,150,0.35)" stroke-width="2.5"/>
          <line x1="120" y1="77" x2="120" y2="90" stroke="rgba(255,220,150,0.35)" stroke-width="2.5"/>
          <line x1="140" y1="77" x2="140" y2="90" stroke="rgba(255,220,150,0.35)" stroke-width="2.5"/>
          <line x1="160" y1="77" x2="160" y2="90" stroke="rgba(255,220,150,0.35)" stroke-width="2.5"/>
        </svg>`,

    bowl: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f2e4ce"/><stop offset="100%" stop-color="#dbc5a0"/></linearGradient>
            <filter id="sh"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#2d0712" flood-opacity="0.18"/></filter>
          </defs>
          <path d="M18 96 Q18 188 100 192 Q182 188 182 96Z" fill="url(#bg2)" filter="url(#sh)"/>
          <path d="M24 96 Q24 180 100 184 Q176 180 176 96" fill="rgba(74,14,31,0.04)"/>
          <ellipse cx="100" cy="96" rx="82" ry="17" fill="#e2ccaa" stroke="#c9a84c" stroke-width="2"/>
          <ellipse cx="100" cy="96" rx="73" ry="12" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.5"/>
          <ellipse cx="100" cy="188" rx="32" ry="6" fill="rgba(74,14,31,0.08)"/>
          <text x="100" y="158" fill="rgba(74,14,31,0.2)" font-family="Georgia,serif" font-size="14" text-anchor="middle" font-weight="bold">HD</text>
          <path d="M38 108 Q43 135 40 168" stroke="rgba(255,255,255,0.3)" stroke-width="6" fill="none" stroke-linecap="round"/>
        </svg>`,

    pint: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6b1829"/><stop offset="100%" stop-color="#2d0712"/></linearGradient>
            <filter id="sh"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#2d0712" flood-opacity="0.28"/></filter>
          </defs>
          <path d="M44 92 L49 187 C49 196 151 196 151 187 L156 92Z" fill="url(#pg)" filter="url(#sh)"/>
          <!-- label area -->
          <rect x="50" y="122" width="100" height="44" rx="5" fill="rgba(255,255,255,0.07)" stroke="rgba(201,168,76,0.28)" stroke-width="1"/>
          <text x="100" y="140" fill="#c9a84c" font-family="Georgia,serif" font-size="11" text-anchor="middle" font-weight="bold">HD</text>
          <text x="100" y="156" fill="rgba(255,255,255,0.32)" font-family="sans-serif" font-size="7" text-anchor="middle" letter-spacing="2">THAILAND</text>
          <!-- lid -->
          <rect x="38" y="82" width="124" height="14" rx="7" fill="#c9a84c"/>
          <rect x="52" y="77" width="96" height="8" rx="4" fill="#b8942e"/>
          <!-- highlight -->
          <path d="M60 96 Q65 124 62 172" stroke="rgba(255,255,255,0.07)" stroke-width="7" fill="none" stroke-linecap="round"/>
          <ellipse cx="100" cy="186" rx="52" ry="7" fill="rgba(0,0,0,0.08)"/>
        </svg>`,
};

// ── FLAVORS ───────────────────────────────────────────────────────────
const FLAVORS = {
    vanilla: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fg" cx="40%" cy="35%"><stop offset="0%" stop-color="#fff8e1"/><stop offset="100%" stop-color="#e8c97a"/></radialGradient></defs><ellipse cx="100" cy="62" rx="78" ry="52" fill="url(#fg)"/></svg>`,
    matcha: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fg" cx="40%" cy="35%"><stop offset="0%" stop-color="#d4edaa"/><stop offset="100%" stop-color="#5a8a2a"/></radialGradient></defs><ellipse cx="100" cy="62" rx="78" ry="52" fill="url(#fg)"/></svg>`,
    chocolate: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fg" cx="40%" cy="35%"><stop offset="0%" stop-color="#8b5e3c"/><stop offset="100%" stop-color="#2e0f05"/></radialGradient></defs><ellipse cx="100" cy="62" rx="78" ry="52" fill="url(#fg)"/></svg>`,
    strawberry: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fg" cx="40%" cy="35%"><stop offset="0%" stop-color="#ffaabb"/><stop offset="100%" stop-color="#c82a4e"/></radialGradient></defs><ellipse cx="100" cy="62" rx="78" ry="52" fill="url(#fg)"/></svg>`,
    blueberry: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fg" cx="40%" cy="35%"><stop offset="0%" stop-color="#b39ddb"/><stop offset="100%" stop-color="#311b6b"/></radialGradient></defs><ellipse cx="100" cy="62" rx="78" ry="52" fill="url(#fg)"/></svg>`,
    mango: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fg" cx="40%" cy="35%"><stop offset="0%" stop-color="#ffe080"/><stop offset="100%" stop-color="#e09000"/></radialGradient></defs><ellipse cx="100" cy="62" rx="78" ry="52" fill="url(#fg)"/></svg>`,
    pistachio: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fg" cx="40%" cy="35%"><stop offset="0%" stop-color="#d5e8a8"/><stop offset="100%" stop-color="#4a7a28"/></radialGradient></defs><ellipse cx="100" cy="62" rx="78" ry="52" fill="url(#fg)"/></svg>`,
    caramel: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fg" cx="40%" cy="35%"><stop offset="0%" stop-color="#f8d88a"/><stop offset="100%" stop-color="#9a5e10"/></radialGradient></defs><ellipse cx="100" cy="62" rx="78" ry="52" fill="url(#fg)"/></svg>`,
};

const TOPPINGS = {
    none: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"></svg>`,
    almonds: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g fill="#7a4f2e" opacity="0.9"><ellipse cx="75" cy="45" rx="5" ry="10" transform="rotate(25 75 45)"/><ellipse cx="125" cy="40" rx="5" ry="10" transform="rotate(-15 125 40)"/><ellipse cx="100" cy="30" rx="4" ry="9" transform="rotate(5 100 30)"/><ellipse cx="58" cy="68" rx="5" ry="9" transform="rotate(55 58 68)"/><ellipse cx="142" cy="60" rx="4" ry="9" transform="rotate(-40 142 60)"/><ellipse cx="90" cy="70" rx="4" ry="8" transform="rotate(-10 90 70)"/></g></svg>`,
    gold: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g fill="#e8c96a"><polygon points="78,22 82,28 78,34 74,28"/><rect x="118" y="36" width="9" height="9" transform="rotate(45 122 40)"/><polygon points="50,58 60,62 50,66"/><polygon points="148,48 153,58 143,53"/><polygon points="95,26 100,20 105,26 100,32"/><circle cx="135" cy="25" r="3"/><circle cx="68" cy="38" r="2.5"/></g></svg>`,
    strawberry: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g opacity="0.92"><path d="M65 38 Q82 68,100 46 Q118 24,135 50 Q118 82,100 92 Q82 82,65 38Z" fill="#e53935"/><path d="M68 36 C82 50,118 50,132 36" stroke="#c62828" stroke-width="2" fill="none"/><circle cx="83" cy="58" r="2" fill="#ffcdd2"/><circle cx="100" cy="70" r="2" fill="#ffcdd2"/><circle cx="115" cy="58" r="2" fill="#ffcdd2"/></g></svg>`,
    cookie: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g><circle cx="70" cy="38" r="9" fill="#3e2723"/><circle cx="130" cy="44" r="11" fill="#3e2723"/><circle cx="100" cy="22" r="7" fill="#3e2723"/><circle cx="52" cy="64" r="8" fill="#3e2723"/><circle cx="148" cy="60" r="10" fill="#3e2723"/><circle cx="90" cy="72" r="7" fill="#3e2723"/></g></svg>`,
    sprinkles: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g><rect x="68" y="28" width="12" height="4" fill="#ff4081" transform="rotate(45 68 28)"/><rect x="118" y="36" width="12" height="4" fill="#00e676" transform="rotate(-30 118 36)"/><rect x="88" y="18" width="12" height="4" fill="#448aff" transform="rotate(10 88 18)"/><rect x="48" y="58" width="12" height="4" fill="#ffea00" transform="rotate(90 48 58)"/><rect x="138" y="52" width="12" height="4" fill="#ff6d00" transform="rotate(-15 138 52)"/><rect x="104" y="68" width="10" height="3" fill="#e040fb" transform="rotate(60 104 68)"/><rect x="72" y="68" width="10" height="3" fill="#00e5ff" transform="rotate(20 72 68)"/></g></svg>`,
    chocochip: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g fill="#3e1c0a" opacity="0.95"><ellipse cx="78" cy="36" rx="5" ry="4" transform="rotate(-20 78 36)"/><ellipse cx="122" cy="42" rx="6" ry="4.5" transform="rotate(15 122 42)"/><ellipse cx="100" cy="24" rx="4.5" ry="3.5"/><ellipse cx="60" cy="62" rx="5" ry="4" transform="rotate(-10 60 62)"/><ellipse cx="140" cy="58" rx="5" ry="4" transform="rotate(25 140 58)"/><ellipse cx="95" cy="70" rx="4" ry="3"/></g></svg>`,
    caramelsauce: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><path d="M50 50 Q65 30,100 38 Q135 46,150 32 Q148 52,130 62 Q112 72,100 65 Q88 58,50 50Z" fill="#c97a20" opacity="0.85"/><path d="M100 38 Q100 60,98 78" stroke="#b56a10" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.7"/></svg>`,
    mochi: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g opacity="0.9"><ellipse cx="72" cy="42" rx="12" ry="9" fill="#f8bbd0"/><ellipse cx="128" cy="36" rx="11" ry="9" fill="#b2dfdb"/><ellipse cx="100" cy="24" rx="10" ry="8" fill="#fff9c4"/><ellipse cx="55" cy="66" rx="10" ry="8" fill="#dce775"/><ellipse cx="145" cy="60" rx="11" ry="8" fill="#e1bee7"/></g></svg>`,
    raspberrysauce: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><path d="M45 55 Q70 25,100 45 Q130 65,155 35 Q152 60,135 72 Q115 84,100 70 Q85 56,45 55Z" fill="#c2185b" opacity="0.8"/><circle cx="78" cy="48" r="2.5" fill="#fff" opacity="0.4"/><circle cx="110" cy="52" r="2" fill="#fff" opacity="0.4"/></svg>`,
    brownie: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g opacity="0.9"><rect x="62" y="30" width="18" height="14" rx="3" fill="#3e2723"/><rect x="118" y="36" width="20" height="15" rx="3" fill="#4e342e"/><rect x="88" y="18" width="16" height="12" rx="3" fill="#3e2723"/><rect x="48" y="58" width="17" height="14" rx="3" fill="#4e342e"/><rect x="138" y="54" width="15" height="12" rx="3" fill="#3e2723"/></g></svg>`,
    coconut: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g fill="#f5f5f0" opacity="0.9"><rect x="68" y="30" width="14" height="3" rx="1.5" transform="rotate(30 68 30)"/><rect x="118" y="38" width="14" height="3" rx="1.5" transform="rotate(-20 118 38)"/><rect x="90" y="18" width="12" height="3" rx="1.5" transform="rotate(10 90 18)"/><rect x="50" y="62" width="14" height="3" rx="1.5" transform="rotate(65 50 62)"/><rect x="142" y="54" width="12" height="3" rx="1.5" transform="rotate(-45 142 54)"/><rect x="100" y="66" width="13" height="3" rx="1.5" transform="rotate(5 100 66)"/><rect x="78" y="70" width="11" height="2.5" rx="1.2" transform="rotate(-25 78 70)"/></g></svg>`,
};

const swap = (el, src, scale = "scale(0.9)") => {
    el.style.opacity = "0";
    el.style.transform = scale;
    setTimeout(() => {
        el.src = src;
        el.style.opacity = "1";
        el.style.transform = "scale(1)";
    }, 220);
};

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("header-points").textContent =
        getPoints().toLocaleString() + " pts";

    const cupImg = document.getElementById("layer-cup");
    const scoopImg = document.getElementById("layer-scoop");
    const toppingImg = document.getElementById("layer-topping");
    const nameInput = document.getElementById("icecream-name");
    const shareBtn = document.getElementById("start-viral-btn");

    cupImg.src = uri(CUPS.cup);
    scoopImg.src = uri(FLAVORS.vanilla);
    toppingImg.src = uri(TOPPINGS.none);

    const syncShareState = () => {
        const hasName = nameInput.value.trim().length > 0;
        shareBtn.disabled = !hasName;
        shareBtn.setAttribute("aria-disabled", String(!hasName));
    };

    syncShareState();

    // Cup buttons
    document.querySelectorAll(".cup-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document
                .querySelectorAll(".cup-btn")
                .forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            swap(cupImg, uri(CUPS[btn.dataset.cup]), "scale(0.85)");
        });
    });

    // Flavor buttons
    document.querySelectorAll(".flavor-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document
                .querySelectorAll(".flavor-btn")
                .forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            swap(scoopImg, uri(FLAVORS[btn.dataset.flavor]));
        });
    });

    // Topping buttons
    document.querySelectorAll(".topping-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document
                .querySelectorAll(".topping-btn")
                .forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            swap(toppingImg, uri(TOPPINGS[btn.dataset.topping]));
        });
    });

    nameInput.addEventListener("input", (e) => {
        document.getElementById("dynamic-heading").textContent =
            e.target.value.trim() || "The Classic";
        syncShareState();
    });

    // Modal
    const modal = document.getElementById("viral-modal");
    const openModal = () => {
        modal.classList.add("open");
        currentLikes = 0;
        updateP();
        document.getElementById("step-likes").style.display = "block";
        document.getElementById("step-qr").style.display = "none";
    };
    const closeModal = () => modal.classList.remove("open");

    document.getElementById("start-viral-btn").addEventListener("click", () => {
        if (shareBtn.disabled) {
            nameInput.focus();
            return;
        }
        openModal();
    });
    document
        .getElementById("close-viral")
        .addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    let currentLikes = 0;
    const TARGET = 20;
    const updateP = () => {
        document.getElementById("like-counter-text").textContent =
            `${currentLikes} / ${TARGET}`;
        document.getElementById("like-progress").style.width =
            `${(currentLikes / TARGET) * 100}%`;
    };

    document
        .getElementById("simulate-like-btn")
        .addEventListener("click", function () {
            if (currentLikes >= TARGET) return;
            currentLikes++;
            updateP();
            this.style.transform = "scale(0.95)";
            setTimeout(() => (this.style.transform = ""), 120);
            if (currentLikes >= TARGET)
                setTimeout(() => {
                    document.getElementById("step-likes").style.display =
                        "none";
                    document.getElementById("step-qr").style.display = "block";
                }, 400);
        });

    document
        .getElementById("simulate-scan-btn")
        .addEventListener("click", function () {
            this.textContent = "⏳ Processing…";
            this.style.opacity = "0.7";
            setTimeout(() => {
                this.textContent = "✓ +50 Points Awarded!";
                this.style.background = "#2ecc71";
                this.style.opacity = "1";
                let pts = getPoints() + 50;
                setPoints(pts);
                document.getElementById("header-points").textContent =
                    pts.toLocaleString() + " pts";
                document.getElementById("noti-badge").style.display = "block";
                setTimeout(() => {
                    closeModal();
                    this.textContent = "⚡ Staff: Scan to Award Points";
                    this.style.background = "";
                    alert("🎉 Points added! Redirecting to your Member Hub…");
                    window.location.href = "member.html";
                }, 1400);
            }, 900);
        });
});
