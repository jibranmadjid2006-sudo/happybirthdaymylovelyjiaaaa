// Configurations for the Birthday Gift Website
// You can edit the text, dates, captions, and contents here easily!

import memory1 from './assets/memory1.jpeg';
import memory2 from './assets/memory2.jpeg';
import memory3 from './assets/memory3.jpeg';
import memory4 from './assets/memory4.jpeg';
import memory5 from './assets/memory5.jpeg';
import memory6 from './assets/memory6.jpeg';
import memory7 from './assets/memory7.jpeg';
import memory8 from './assets/memory8.jpeg';
import bgMusic from './assets/Nadin Amizah - Kekal.mp3';

export const CONFIG = {
  // Title / Hero details
  hero: {
    title: "Happy Birthday My Love ❤️",
    message: "Hari ini adalah hari spesialmu, dan aku ingin memberikan hadiah kecil ini sebagai pengingat betapa berharganya dirimu bagiku.",
    buttonText: "Open My Gift 🎁"
  },

  music: {
    src: bgMusic,
    title: "Nadin Amizah - Kekal"
  },

  // Gallery Section - Minimal 8 photos
  gallery: [
    {
      id: 1,
      src: memory1,
      caption: "Senyum favoritku yang selalu mencerahkan hari-hariku. 😊"
    },
    {
      id: 2,
      src: memory2,
      caption: "Momen manis saat kita tertawa lepas bersama. ❤️"
    },
    {
      id: 3,
      src: memory3,
      caption: "Setiap petualangan bersamamu adalah memori terbaik. 🗺️"
    },
    {
      id: 4,
      src: memory4,
      caption: "Saat-saat sederhana yang terasa begitu istimewa ketika bersamamu. ☕"
    },
    {
      id: 5,
      src: memory5,
      caption: "Tatapan matamu yang selalu membuatku merasa tenang dan dicintai. ✨"
    },
    {
      id: 6,
      src: memory6,
      caption: "Momen tak terduga yang selalu sukses bikin kita tersenyum manis. 🌸"
    },
    {
      id: 7,
      src: memory7,
      caption: "Bersandar di bahumu adalah tempat ternyaman di seluruh dunia. 🧸"
    },
    {
      id: 8,
      src: memory8,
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
      description: "Gugup tapi sangat bahagia. Obrolan hangat, tawa canggung, dan kopi yang menjadi saksi bisu hari itu.",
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
