// Configurations for the Birthday Gift Website
// You can edit the text, dates, captions, and contents here easily!

export const CONFIG = {
  // Title / Hero details
  hero: {
    title: "Happy Birthday My Love ❤️",
    message: "Hari ini adalah hari spesialmu, dan aku ingin memberikan hadiah kecil ini sebagai pengingat betapa berharganya dirimu bagiku.",
    buttonText: "Open My Gift 🎁"
  },

  // Background Music path (needs to be inside public/music/)
  music: {
    src: "/music/bg-music.mp3",
    title: "Lofi Cozy Dream - Background Music"
  },

  // Gallery Section - Minimal 8 photos
  // Photos are loaded from public/images/
  gallery: [
    {
      id: 1,
      src: "/images/photo1.jpg",
      caption: "Senyum favoritku yang selalu mencerahkan hari-hariku. 😊"
    },
    {
      id: 2,
      src: "/images/photo2.jpg",
      caption: "Momen manis saat kita tertawa lepas bersama. ❤️"
    },
    {
      id: 3,
      src: "/images/photo3.jpg",
      caption: "Setiap petualangan bersamamu adalah memori terbaik. 🗺️"
    },
    {
      id: 4,
      src: "/images/photo4.jpg",
      caption: "Saat-saat sederhana yang terasa begitu istimewa ketika bersamamu. ☕"
    },
    {
      id: 5,
      src: "/images/photo5.jpg",
      caption: "Tatapan matamu yang selalu membuatku merasa tenang dan dicintai. ✨"
    },
    {
      id: 6,
      src: "/images/photo6.jpg",
      caption: "Momen tak terduga yang selalu sukses bikin kita tersenyum manis. 🌸"
    },
    {
      id: 7,
      src: "/images/photo7.jpg",
      caption: "Bersandar di bahumu adalah tempat ternyaman di seluruh dunia. 🧸"
    },
    {
      id: 8,
      src: "/images/photo8.jpg",
      caption: "Untuk hari ini, esok, dan selamanya, aku ingin terus membuat memori indah denganmu. 🎂"
    }
  ],

  // Love Letter Section
  loveLetter: {
    envelopeTitle: "Untuk Sayangku 💌",
    letterTitle: "Surat Cinta Untukmu...",
    paragraphs: [
      "Selamat ulang tahun yang paling manis untuk orang yang paling spesial dalam hidupku. Hari ini adalah hari di mana dunia menjadi lebih cerah karena kehadiranmu.",
      "Aku bersyukur untuk setiap detik yang kita lalui bersama. Setiap canda, tawa, bahkan hal-hal kecil yang kita lewati selalu membuatku sadar betapa beruntungnya aku memilikimu di sisiku.",
      "Terima kasih telah menjadi pendukung terbaikku, tempatku bercerita, dan sumber kebahagiaanku. Kamu adalah mimpi yang menjadi kenyataan.",
      "Semoga di usiamu yang baru ini, kamu selalu dilimpahi kebahagiaan, kesehatan, dan semua impianmu satu per satu terwujud. Aku akan selalu ada di sini untuk mendukungmu dan mencintaimu.",
      "Dengan penuh kasih sayang,\nDiriku yang mencintaimu ❤️"
    ]
  },

  // Memory Timeline Section
  timeline: [
    {
      date: "Pertama Kali Bertemu",
      title: "The First Spark ✨",
      description: "Hari di mana semesta mempertemukan kita. Awal dari cerita indah yang sedang kita tulis bersama.",
      iconType: "heart" // heart, spark, coffee, star, cake, balloons
    },
    {
      date: "Pertama Kali Jalan Bersama",
      title: "Our First Date 🍦",
      description: "Gugup tapi sangat bahagia. Obrolan hangat, tawa canggung, dan es krim yang mencair jadi saksi bisu hari itu.",
      iconType: "spark"
    },
    {
      date: "Momen Favorit Kita",
      title: "Cozy Stargazing 💫",
      description: "Menghabiskan malam bersama di bawah langit malam, berbagi mimpi dan keheningan yang menenangkan.",
      iconType: "star"
    },
    {
      date: "Hari Ulang Tahunmu",
      title: "Your Special Day 🎉",
      description: "Hari ini! Merayakan dirimu yang luar biasa. Aku berharap bisa terus merayakan hari spesial ini bersamamu selamanya.",
      iconType: "cake"
    }
  ],

  // Special Gift Box Section
  specialGift: {
    boxTitle: "Click Me! 🎁",
    revealedMessage: "Selamat Ulang Tahun, Sayang! 💖",
    longMessage: "Terima kasih sudah menjadi bagian terindah dalam hidupku. Aku punya satu kado kecil: janji untuk selalu menyayangi, menjaga, dan menemanimu di setiap langkah perjalanan kita ke depan. Semoga kamu menyukai hadiah sederhana ini! Aku menyayangimu lebih dari yang bisa kuungkapkan. 🥰✨",
    confettiCount: 50
  }
};
