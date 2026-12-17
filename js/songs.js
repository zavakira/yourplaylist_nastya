/* =========================================================
   ДАНІ ПЛЕЙЛИСТА
   Щоб змінити пісню — правиш тільки цей файл.

   person  — ім'я того, хто обрав пісню, у формі «у кого»
             (Насті, Ворона). Приставку «в / у» сайт ставить сам.
             Якщо колись треба інакше — додай prefix: "у".
   title   — назва пісні
   artist  — виконавець
   cover   — шлях до обкладинки (квадратна, бажано 600×600+)
   color   — головний колір обкладинки (HEX)
   ========================================================= */

const SPOTIFY_URL = ""; // ← встав сюди посилання на плейлист

const SONGS = [
  {
    person: "Аляски",
    title:  "Channock Chase",
    artist: "Labi Siffre",
    cover:  "assets/covers/01.jpg",
    color:  "#86b373"
  },
  {
    person: "Аляски",
    title:  "Playground Love",
    artist: "AIR (feat. Gordon Tracks)",
    cover:  "assets/covers/02.jpg",
    color:  "#f5bed7"
  },

  /* ---- нижче тимчасові заглушки, заміню на твої дані ---- */
  { person: "Насті",   title: "Пісня 3", artist: "Виконавець", cover: "assets/covers/01.jpg", color: "#9db4d6" },
  { person: "Ворона",  title: "Пісня 4", artist: "Виконавець", cover: "assets/covers/02.jpg", color: "#e7b07a" },
  { person: "Олі",     title: "Пісня 5", artist: "Виконавець", cover: "assets/covers/01.jpg", color: "#c7a3e0" },
  { person: "мами",    title: "Пісня 6", artist: "Виконавець", cover: "assets/covers/02.jpg", color: "#e89a9a" },
  { person: "Софії",   title: "Пісня 7", artist: "Виконавець", cover: "assets/covers/01.jpg", color: "#8fcfc4" },
  { person: "Тараса",  title: "Пісня 8", artist: "Виконавець", cover: "assets/covers/02.jpg", color: "#d9cf7c" },
  { person: "Іри",     title: "Пісня 9", artist: "Виконавець", cover: "assets/covers/01.jpg", color: "#a8b0bd" }
];
