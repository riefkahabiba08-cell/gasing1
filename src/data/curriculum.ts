import { GasingQuestion, Level1Object, LevelId, LevelMeta, ScatterPosition, StudentProgress } from '../types/gasing';

export const STREAK_TARGET = 10;
export const BELAJAR_COUNT = 5;
export const MENCONGAK_TIMER_SECONDS = 7;
export const LEVEL1_PEEK_MS = 2000;

export const LEVELS: LevelMeta[] = [
  {
    id: 1,
    title: 'Mengenal Kuantitas (1–10)',
    shortTitle: 'Kuantitas 1–10',
    concept: 'Menghubungkan banyaknya benda dengan lambang bilangan secara cepat.',
    belajarTip: 'Amati kumpulan benda, lalu pilih angka yang sesuai jumlahnya.',
    mencongakTip: 'Gambar hanya muncul 2 detik! Tangkap jumlahnya dengan mata, lalu jawab cepat.',
    inputStyle: 'grid1to10',
    badgeTitle: 'Penjelajah Angka',
    badgeSubtitle: 'Jago mengenali jumlah 1 sampai 10',
    accentHex: '#F97316',
    softBgClass: 'bg-orange-50',
    accentTextClass: 'text-orange-700',
    accentBorderClass: 'border-orange-200',
  },
  {
    id: 2,
    title: 'Penjumlahan di Bawah 10',
    shortTitle: 'Tambah < 10',
    concept: 'Menggabungkan dua kelompok benda konkret dengan hasil maksimal 10.',
    belajarTip: 'Gabungkan kelereng merah dan kelereng biru, lalu hitung seluruhnya.',
    mencongakTip: 'Bayangkan kelereng di kepalamu dan jawab sebelum 7 detik habis!',
    inputStyle: 'grid1to10',
    badgeTitle: 'Sahabat Penjumlahan',
    badgeSubtitle: 'Lancar menjumlahkan bilangan sampai 10',
    accentHex: '#0EA5E9',
    softBgClass: 'bg-sky-50',
    accentTextClass: 'text-sky-700',
    accentBorderClass: 'border-sky-200',
  },
  {
    id: 3,
    title: 'Titik Kritis: Pasangan 10',
    shortTitle: 'Pasangan 10',
    concept: 'Menguasai pasangan bilangan yang berjumlah 10 menggunakan Ten-Frame.',
    belajarTip: 'Lihat kotak sepuluhan! Hitung kotak yang masih kosong supaya penuh jadi 10.',
    mencongakTip: 'Ingat pasangan 10 di luar kepala: 7 dengan 3, 6 dengan 4!',
    inputStyle: 'grid1to10',
    badgeTitle: 'Master Pasangan 10',
    badgeSubtitle: 'Menguasai titik kritis GASING: Pasangan 10',
    accentHex: '#10B981',
    softBgClass: 'bg-emerald-50',
    accentTextClass: 'text-emerald-700',
    accentBorderClass: 'border-emerald-200',
  },
  {
    id: 4,
    title: 'Konsep Belasan (10 dan Sekian)',
    shortTitle: 'Konsep Belasan',
    concept: 'Memahami nilai tempat: 1 ikatan puluhan dan beberapa satuan.',
    belajarTip: '1 ikatan pita bernilai 10, ditambah stik satuan di sebelahnya.',
    mencongakTip: '10 ditambah satuan langsung terbaca sebagai angka belasan!',
    inputStyle: 'numpad',
    badgeTitle: 'Jagoan Belasan',
    badgeSubtitle: 'Paham nilai tempat puluhan dan satuan',
    accentHex: '#F59E0B',
    softBgClass: 'bg-amber-50',
    accentTextClass: 'text-amber-700',
    accentBorderClass: 'border-amber-200',
  },
  {
    id: 5,
    title: 'Penjumlahan Belasan (Teknik Pasangan 10)',
    shortTitle: 'Tambah Belasan',
    concept: 'Memecah bilangan kedua untuk melengkapi kotak pertama menjadi 10.',
    belajarTip: 'Pecah angka kedua agar kotak pertama genap 10, lalu tambah sisanya!',
    mencongakTip: 'Genapkan ke 10 dulu di pikiranmu, lalu gabung sisanya dalam 7 detik!',
    inputStyle: 'numpad',
    badgeTitle: 'Ahli Pecah Angka',
    badgeSubtitle: 'Terampil menjumlah belasan dengan teknik pasangan 10',
    accentHex: '#8B5CF6',
    softBgClass: 'bg-violet-50',
    accentTextClass: 'text-violet-700',
    accentBorderClass: 'border-violet-200',
  },
  {
    id: 6,
    title: 'Pengurangan Dasar (Di Bawah 10)',
    shortTitle: 'Kurang < 10',
    concept: 'Memahami pengurangan sebagai benda yang berkurang atau meletus.',
    belajarTip: 'Lihat balon yang tersisa setelah beberapa balon meletus.',
    mencongakTip: 'Hitung cepat sisa pengurangan tanpa melihat gambar balon!',
    inputStyle: 'grid1to10',
    badgeTitle: 'Penghitung Cerdas',
    badgeSubtitle: 'Menguasai pengurangan dasar di bawah 10',
    accentHex: '#EC4899',
    softBgClass: 'bg-pink-50',
    accentTextClass: 'text-pink-700',
    accentBorderClass: 'border-pink-200',
  },
  {
    id: 7,
    title: 'Pengurangan Belasan (Teknik Pasangan 10)',
    shortTitle: 'Kurang Belasan',
    concept: 'Mengambil langsung dari ikatan 10 lalu menggabungkan sisanya dengan satuan.',
    belajarTip: 'Ambil pengurang dari ikatan 10 dulu, lalu gabungkan sisanya dengan stik satuan!',
    mencongakTip: 'Kurangi dari 10, lalu tambahkan angka satuannya. Cepat dan gampang!',
    inputStyle: 'numpad',
    badgeTitle: 'Ksatria Kurang Belasan',
    badgeSubtitle: 'Mahir mengurangi belasan dari ikatan 10',
    accentHex: '#14B8A6',
    softBgClass: 'bg-teal-50',
    accentTextClass: 'text-teal-700',
    accentBorderClass: 'border-teal-200',
  },
  {
    id: 8,
    title: 'Penjumlahan 2 Digit Kiri ke Kanan',
    shortTitle: '2 Digit Kiri-Kanan',
    concept: 'Menjumlahkan puluhan terlebih dahulu (kuning), lalu satuan (hijau) tanpa menyimpan.',
    belajarTip: 'Jumlahkan Puluhan (kuning) dulu di kiri, baru Satuan (hijau) di kanan!',
    mencongakTip: 'Mulai dari kiri ke kanan: puluhan tambah puluhan, lalu satuan tambah satuan!',
    inputStyle: 'numpad',
    badgeTitle: 'Juara GASING Kiri-Kanan',
    badgeSubtitle: 'Menuntaskan seluruh 8 Level Matematika GASING Kelas 1 SD!',
    accentHex: '#EAB308',
    softBgClass: 'bg-yellow-50',
    accentTextClass: 'text-yellow-800',
    accentBorderClass: 'border-yellow-200',
  },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateScatterPositions(count: number): ScatterPosition[] {
  // Structured jitter inside a 5x2 grid so objects look playfully scattered yet NEVER overlap
  const slots: Array<{ cx: number; cy: number }> = [
    { cx: 18, cy: 30 },
    { cx: 34, cy: 28 },
    { cx: 50, cy: 30 },
    { cx: 66, cy: 28 },
    { cx: 82, cy: 30 },
    { cx: 18, cy: 68 },
    { cx: 34, cy: 70 },
    { cx: 50, cy: 68 },
    { cx: 66, cy: 70 },
    { cx: 82, cy: 68 },
  ];

  // Shuffle slots
  const shuffled = [...slots].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((slot) => ({
    x: slot.cx + randInt(-4, 4),
    y: slot.cy + randInt(-7, 7),
    rot: randInt(-14, 14),
  }));
}

export function generateQuestion(level: LevelId, prevKey?: string): GasingQuestion {
  for (let attempt = 0; attempt < 15; attempt++) {
    const q = createQuestionForLevel(level);
    if (q.key !== prevKey) {
      return q;
    }
  }
  return createQuestionForLevel(level);
}

function createQuestionForLevel(level: LevelId): GasingQuestion {
  switch (level) {
    case 1: {
      const count = randInt(1, 10);
      const objects: Level1Object[] = ['apple', 'star', 'marble'];
      const objectType = objects[randInt(0, objects.length - 1)];
      const label = objectType === 'apple' ? 'apel' : objectType === 'star' ? 'bintang' : 'kelereng';
      return {
        level: 1,
        key: `1-${count}-${objectType}`,
        count,
        objectType,
        positions: generateScatterPositions(count),
        answer: count,
        promptText: `Ada berapa ${label} di atas?`,
      };
    }

    case 2: {
      const redCount = randInt(1, 8);
      const blueCount = randInt(1, 10 - redCount);
      return {
        level: 2,
        key: `2-${redCount}-${blueCount}`,
        redCount,
        blueCount,
        answer: redCount + blueCount,
        promptText: `${redCount} + ${blueCount} = ?`,
      };
    }

    case 3: {
      const filled = randInt(1, 9);
      const answer = 10 - filled;
      return {
        level: 3,
        key: `3-${filled}`,
        filled,
        answer,
        promptText: `${filled} + ... = 10`,
      };
    }

    case 4: {
      const ones = randInt(1, 9);
      const answer = 10 + ones;
      return {
        level: 4,
        key: `4-${ones}`,
        tens: 1,
        ones,
        answer,
        promptText: `10 + ${ones} = ?`,
      };
    }

    case 5: {
      const a = randInt(6, 9);
      const needForTen = 10 - a;
      const b = randInt(needForTen + 1, 9);
      const remainder = b - needForTen;
      return {
        level: 5,
        key: `5-${a}-${b}`,
        a,
        b,
        needForTen,
        remainder,
        answer: a + b,
        promptText: `${a} + ${b} = ?`,
      };
    }

    case 6: {
      const total = randInt(3, 9);
      const subtract = randInt(1, total - 1);
      return {
        level: 6,
        key: `6-${total}-${subtract}`,
        total,
        subtract,
        answer: total - subtract,
        promptText: `${total} - ${subtract} = ?`,
      };
    }

    case 7: {
      const ones = randInt(1, 8);
      const minuend = 10 + ones;
      const subtrahend = randInt(ones + 1, 9);
      const leftFromTen = 10 - subtrahend;
      return {
        level: 7,
        key: `7-${minuend}-${subtrahend}`,
        minuend,
        ones,
        subtrahend,
        leftFromTen,
        answer: leftFromTen + ones,
        promptText: `${minuend} - ${subtrahend} = ?`,
      };
    }

    case 8: {
      const tensA = randInt(1, 7);
      const tensB = randInt(1, 9 - tensA);
      const onesA = randInt(1, 8);
      const onesB = randInt(1, 9 - onesA);
      const a = tensA * 10 + onesA;
      const b = tensB * 10 + onesB;
      return {
        level: 8,
        key: `8-${a}-${b}`,
        a,
        b,
        tensA,
        onesA,
        tensB,
        onesB,
        tensSum: (tensA + tensB) * 10,
        onesSum: onesA + onesB,
        answer: a + b,
        promptText: `${a} + ${b} = ?`,
      };
    }
  }
}

export function createInitialProgress(): StudentProgress {
  return {
    highestUnlockedLevel: 1,
    demoMode: false,
    soundEnabled: true,
    totalAnswered: 0,
    totalCorrect: 0,
    earnedBadges: [],
    levelStats: {
      1: { completed: false, bestStreak: 0, attempts: 0, correctTotal: 0 },
      2: { completed: false, bestStreak: 0, attempts: 0, correctTotal: 0 },
      3: { completed: false, bestStreak: 0, attempts: 0, correctTotal: 0 },
      4: { completed: false, bestStreak: 0, attempts: 0, correctTotal: 0 },
      5: { completed: false, bestStreak: 0, attempts: 0, correctTotal: 0 },
      6: { completed: false, bestStreak: 0, attempts: 0, correctTotal: 0 },
      7: { completed: false, bestStreak: 0, attempts: 0, correctTotal: 0 },
      8: { completed: false, bestStreak: 0, attempts: 0, correctTotal: 0 },
    },
  };
}
