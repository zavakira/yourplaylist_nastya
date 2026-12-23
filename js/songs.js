/* =========================================================
   ДАНІ ПЛЕЙЛИСТА
   Кожна картка має передню сторону (front) і, якщо треба, задню (back).
   Якщо back немає — картка одностороння і кнопки перевертання не буде.

   prefix  — «в» або «у»
   person  — ім'я того, хто обрав пісню (у формі «у кого»)
   title   — назва пісні
   artist  — виконавець
   cover   — шлях до обкладинки
   color   — колір підсвітки (підібраний під обкладинку)
   comment — (необов'язково) коментар-наліпка, що вилітає зліва
   ========================================================= */

const SPOTIFY_URL = ""; // посилання на плейлист (поки не використовується)

const SONGS = [
  /* 1 — одностороння */
  {
    front: { prefix: "в", person: "Назара", title: "I Wanna Be Yours", artist: "Arctic Monkeys", cover: "assets/covers/1.1.jpg", color: "#f5bed7" }
  },

  /* 2 */
  {
    front: { prefix: "в", person: "Ані", title: "Sexualna", artist: "Mirami", cover: "assets/covers/2.1.jpg", color: "#e39ac4" },
    back: { prefix: "в", person: "Юстини", title: "SexyBack", artist: "Justin Timberlake", cover: "assets/covers/2.2.jpg", color: "#efbf9f" }
  },

  /* 3 */
  {
    front: {
      prefix: "у", person: "Вікторії", title: "Вчителька мая", artist: "Курган & Agregat", cover: "assets/covers/3.1.jpg", color: "#dcb58d",
      comment: "Чесно я думала треба\nшось серйозне,\nале Настя з іншими\nне асоціюється"
    },
    back: { prefix: "у", person: "Вікторії", title: "Бокал просеко", artist: "Amaya Roma", cover: "assets/covers/3.2.jpg", color: "#a3aef0" }
  },

  /* 4 */
  {
    front: { prefix: "в", person: "брата Назара", title: "Gangnam Style", artist: "PSY", cover: "assets/covers/4.1.jpg", color: "#7fcbf0" },
    back: { prefix: "в", person: "брата Назара", title: "Thunder", artist: "Imagine Dragons", cover: "assets/covers/4.2.jpg", color: "#c4a9ee" }
  },

  /* 5 */
  {
    front: {
      prefix: "в", person: "Макса", title: "Sex, Drugs, Etc.", artist: "Beach Weather", cover: "assets/covers/5.1.jpg", color: "#9fd6b9",
      comment: "Важко виділити\nлише одну, ще Doubt,\nPaint the Town Red,\nMontagem Miau"
    },
    back: { prefix: "в", person: "Макса", title: "Відьми", artist: "Balkon", cover: "assets/covers/5.2.jpg", color: "#aec59c" }
  },
  
  /* 6 */
  {
    front: { prefix: "в", person: "Тьоті Мартусі", title: "Не така як всі", artist: "Лікерія Чирва", cover: "assets/covers/6.1.jpg", color: "#97a3f2" },
    back: { prefix: "в", person: "Тимофія", title: "Їде дах", artist: "Klavdia Petrivna", cover: "assets/covers/6.2.jpg", color: "#f09191" }
  },

  /* 7 */
  {
    front: { prefix: "в", person: "Яни", title: "Відьми", artist: "Balkon", cover: "assets/covers/7.1.jpg", color: "#aec59c" },
    back: { prefix: "в", person: "Яни", title: "San Sanana Sana", artist: "K. S. Chithra", cover: "assets/covers/7.2.jpg", color: "#eab27c" }
  },

  /* 8 */
  {
    front: { prefix: "в", person: "Кіри", title: "Midnight Sun", artist: "Zara Larsson", cover: "assets/covers/8.1.jpg", color: "#bcd982" },
    back: { prefix: "в", person: "Кіри", title: "Ms. Jackson", artist: "Outkast", cover: "assets/covers/8.2.jpg", color: "#a9c1ea" }
  }
];
