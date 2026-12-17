/* =========================================================
   ЛОГІКА САЙТУ
   ========================================================= */
(() => {
  const home    = document.getElementById("home");
  const songsEl = document.getElementById("songs");
  const deck    = document.getElementById("deck");
  const tpl     = document.getElementById("cardTpl");

  const n = SONGS.length;
  let current = 0;
  let opened = false;

  /* ---------- «в» чи «у» перед іменем ----------
     «у» — перед в, ф, у та сполученнями льв, св, тв, хв, зв, дв, гв, кв, цв.
     В усіх інших випадках — «в». */
  function prefixFor(word) {
    const w = word.trim().toLowerCase();
    if (/^[вфуў]/.test(w)) return "у";
    if (/^(льв|св|тв|хв|зв|дв|гв|кв|цв|шв|жв|чв)/.test(w)) return "у";
    return "в";
  }

  /* ---------- головна: обкладинки у папці ---------- */
  const folderImgs = {
    center: home.querySelector(".folder__cover--center img"),
    left:   home.querySelector(".folder__cover--left img"),
    right:  home.querySelector(".folder__cover--right img")
  };
  folderImgs.center.src = SONGS[0].cover;
  folderImgs.left.src   = SONGS[1 % n].cover;
  folderImgs.right.src  = SONGS[2 % n].cover;

  /* ---------- будуємо картки ---------- */
  const cards = SONGS.map((song, i) => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.style.setProperty("--c", song.color);
    node.dataset.index = i;

    const pre = song.prefix || prefixFor(song.person);
    node.querySelector(".card__person").innerHTML =
      `<span class="prefix">${pre}</span> ${escapeHtml(song.person)}`;

    const img = node.querySelector(".card__cover img");
    img.src = song.cover;
    img.alt = `${song.title} — ${song.artist}`;
    if (i > 2) img.loading = "lazy";

    node.querySelector(".card__song").textContent   = song.title;
    node.querySelector(".card__artist").textContent = song.artist;

    const link = node.querySelector(".card__link");
    if (SPOTIFY_URL) link.href = SPOTIFY_URL;
    link.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!SPOTIFY_URL) e.preventDefault();
    });
    link.addEventListener("pointerdown", (e) => e.stopPropagation());

    deck.appendChild(node);
    return node;
  });

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  /* ---------- розкладка колоди ---------- */
  function layout() {
    cards.forEach((card, i) => {
      const rel = (i - current + n) % n;      // 0 — поточна, 1 — наступна...
      let pos;
      if (rel <= 3)          pos = rel;
      else if (rel === n - 1) pos = -1;       // попередня (визирає знизу)
      else if (rel === n - 2) pos = -2;
      else                    pos = "x";      // схована
      card.dataset.pos = pos;
      card.setAttribute("aria-hidden", pos === 0 ? "false" : "true");
    });
    songsEl.style.setProperty("--accent", SONGS[current].color);
  }

  /* картка, що їде між «зверху» і «знизу», на час руху лежить над усіма,
     щоб не пірнала під інші. busy — коротка пауза, щоб тапи не накладались */
  const MOVE_MS = 1150;
  let busy = false;

  function lift(card) {
    card.classList.add("is-travelling");
    clearTimeout(card._t);
    card._t = setTimeout(() => card.classList.remove("is-travelling"), MOVE_MS);
  }
  function lock() {
    busy = true;
    setTimeout(() => { busy = false; }, 700);
  }

  function next() {
    if (busy) return;
    lock();
    const leaving = cards[current];          // поточна опускається вниз
    current = (current + 1) % n;
    lift(leaving);
    layout();
  }
  function prev() {
    if (busy) return;
    lock();
    current = (current - 1 + n) % n;
    lift(cards[current]);                    // попередня піднімається знизу
    layout();
  }

  /* ---------- свайп і тап ---------- */
  const SWIPE = 40;   // скільки пікселів треба протягнути, щоб це був свайп
  let start = null;

  deck.addEventListener("pointerdown", (e) => {
    start = { x: e.clientX, y: e.clientY };
  });
  const revealing = () => songsEl.classList.contains("is-revealing");

  deck.addEventListener("pointerup", (e) => {
    if (!start || revealing()) { start = null; return; }
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;

    if (Math.hypot(dx, dy) < SWIPE) {         // це тап
      next();
      return;
    }
    if (Math.abs(dx) > Math.abs(dy)) {        // горизонтальний свайп
      dx < 0 ? next() : prev();               // вліво — далі, вправо — назад
    } else {                                  // вертикальний свайп
      dy > 0 ? next() : prev();               // вниз — далі, вгору — назад
    }
  });
  deck.addEventListener("pointercancel", () => { start = null; });

  document.addEventListener("keydown", (e) => {
    if (!opened) {
      if (!intro.hidden && skip && (e.key === "Enter" || e.key === " ")) { skip(); return; }
      if (e.key === "Enter" || e.key === " ") openPlaylist();
      return;
    }
    if (revealing()) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
    if (e.key === "ArrowLeft"  || e.key === "ArrowUp")   prev();
  });

  /* ---------- перехід з головної на картки ---------- */
  function openPlaylist() {
    if (opened || !home.classList.contains("is-ready")) return;
    opened = true;

    layout();
    songsEl.hidden = false;
    songsEl.classList.add("is-revealing");   // пісні готові виринути
    home.classList.add("is-zooming");         // головна наближається і тане

    setTimeout(() => { home.hidden = true; }, 1300);
    setTimeout(() => { songsEl.classList.remove("is-revealing"); }, 2600);
  }

  home.addEventListener("click", openPlaylist);

  layout();

  /* =========================================================
     ТЕКСТ ПО СЛОВАХ
     ========================================================= */

  // розбиває текст на <span class="w"> для кожного слова (теги <b>, <br> лишаються)
  function splitWords(el) {
    const walk = (node) => {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const s = document.createElement("span");
            s.className = "w";
            s.textContent = part;
            frag.appendChild(s);
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1 && ch.tagName !== "BR") {
          walk(ch);
        }
      });
    };
    walk(el);
    const words = [...el.querySelectorAll(".w")];
    words.forEach((w, i) => w.style.setProperty("--i", i));
    return words;
  }

  // фарбує рядки від кольору data-from (верхній) до data-to (нижній)
  function paintLines(el) {
    const words = [...el.querySelectorAll(".w")];
    const tops = [...new Set(words.map((w) => w.offsetTop))].sort((a, b) => a - b);
    const a = hexToRgb(el.dataset.from), b = hexToRgb(el.dataset.to);
    words.forEach((w) => {
      const line = tops.indexOf(w.offsetTop);
      const k = tops.length > 1 ? line / (tops.length - 1) : 0;
      const c = a.map((v, i) => Math.round(v + (b[i] - v) * k));
      w.style.color = `rgb(${c.join(",")})`;
    });
  }
  function hexToRgb(h) {
    const n = parseInt(h.replace("#", ""), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  /* =========================================================
     ІНТРО → ГОЛОВНА
     ========================================================= */
  const intro  = document.getElementById("intro");
  const slides = [...intro.querySelectorAll(".intro-slide")];
  const homeTitle = home.querySelector(".home-title");

  const texts = [...slides.map((s) => s.querySelector(".intro-text")), homeTitle];
  texts.forEach(splitWords);

  // тап під час інтро — пропустити очікування
  let skip = null;
  const wait = (ms) => new Promise((resolve) => {
    const t = setTimeout(resolve, ms);
    skip = () => { clearTimeout(t); resolve(); };
  });
  intro.addEventListener("click", () => skip && skip());

  /* ---------- «Пропустити» — тільки для тих, хто вже бачив інтро ---------- */
  const SEEN_KEY = "playlist-intro-seen";
  const skipBtn = document.getElementById("skipBtn");
  let skipAll = false;

  function hasSeenIntro() {
    try { return localStorage.getItem(SEEN_KEY) === "1"; } catch (e) { return false; }
  }
  function markIntroSeen() {
    try { localStorage.setItem(SEEN_KEY, "1"); } catch (e) {}
  }

  skipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    skipAll = true;
    skip && skip();
  });

  async function runIntro() {
    await document.fonts.ready;          // щоб рядки рахувались уже з твоїм шрифтом
    texts.forEach(paintLines);

    const glow = document.getElementById("glow");
    glow.classList.add("is-lit");        // сяйво проявляється по центру

    if (hasSeenIntro()) {                // друге і наступні відвідування
      skipBtn.hidden = false;
      setTimeout(() => skipBtn.classList.add("is-visible"), 600);
    }

    for (let i = 0; i < slides.length; i++) {
      if (skipAll) break;
      const slide = slides[i];
      const text  = slide.querySelector(".intro-text");
      const words = text.querySelectorAll(".w").length;

      slides.forEach((s) => s.classList.toggle("is-active", s === slide));
      await wait(i === 0 ? 500 : 900);   // спершу проявляється сяйво
      if (skipAll) break;
      text.classList.add("is-shown");
      const read = i === 0 ? 1700 : 2600; // час прочитати (перший слайд коротший)
      await wait(words * 90 + read);
      if (skipAll) break;
      text.classList.add("is-hiding");
      await wait(800);
    }

    // сяйво з ізінгом опускається вниз і стає як на головній
    skipBtn.classList.remove("is-visible");
    slides.forEach((s) => s.querySelector(".intro-text").classList.add("is-hiding"));
    intro.classList.add("is-done");
    glow.classList.remove("is-intro");
    await wait(1300);
    homeTitle.classList.add("is-shown");
    const titleWords = homeTitle.querySelectorAll(".w").length;
    await wait(titleWords * 90 + 700);
    home.classList.add("is-ready");      // проявляється папка, можна натискати
    markIntroSeen();                     // наступного разу буде кнопка «Пропустити»
    await wait(600);
    intro.hidden = true;
  }

  runIntro();
})();
