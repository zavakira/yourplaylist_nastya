/* =========================================================
   ЛОГІКА САЙТУ
   ========================================================= */
(() => {
  const home = document.getElementById("home");
  const songsEl = document.getElementById("songs");
  const deck = document.getElementById("deck");
  const tpl = document.getElementById("cardTpl");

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
    left: home.querySelector(".folder__cover--left img"),
    right: home.querySelector(".folder__cover--right img")
  };
  folderImgs.center.src = SONGS[0].cover;
  folderImgs.left.src = SONGS[1 % n].cover;
  folderImgs.right.src = SONGS[2 % n].cover;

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

    node.querySelector(".card__song").textContent = song.title;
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
      if (rel <= 3) pos = rel;
      else if (rel === n - 1) pos = -1;       // попередня (визирає знизу)
      else if (rel === n - 2) pos = -2;
      else pos = "x";      // схована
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
      if (e.key === "Enter" || e.key === " ") openPlaylist();
      return;
    }
    if (revealing()) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
  });

  /* ---------- перехід з головної на картки ---------- */
  function openPlaylist() {
    if (opened) return;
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
})();
