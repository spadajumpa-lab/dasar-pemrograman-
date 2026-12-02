export type SlideId =
  | 'H01'
  | 'H02'
  | 'H03'
  | 'H04'
  | 'H05'
  | 'H06'
  | 'H07'
  | 'H08'
  | 'H09'
  | 'H10'
  | 'H11'
  | 'H12'
  | 'H13'
  | 'H14'
  | 'H15'
  | 'H16';

export type SlideSection =
  | 'Pembuka'
  | 'Panduan & Tujuan'
  | 'Materi Inti'
  | 'Praktik & Debug'
  | 'Rangkuman'
  | 'Kuis Evaluasi'
  | 'Penutup';

export interface SlideMeta {
  id: SlideId;
  order: number;
  title: string;
  shortLabel: string;
  section: SlideSection;
  durationLabel: string;
  narrationText?: string;
  hasRetry?: boolean;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  slideId: SlideId;
  xpReward: number;
}

export interface ReflectionAnswers {
  halBaru: string;
  palingMudah: string;
  masihSulit: string;
  caraPerbaiki: string;
  modeLisan?: boolean;
}

export interface QuizResults {
  H12: boolean | null;
  H13: boolean | null;
  H14: boolean | null;
}

export interface GamificationState {
  xp: number;
  stars: number;
  completedSlides: SlideId[];
  unlockedBadges: string[];
  quizResults: QuizResults;
  reflection: ReflectionAnswers;
}

export const SLIDES: SlideMeta[] = [
  {
    id: 'H01',
    order: 1,
    title: 'Cover – Pembuka',
    shortLabel: 'Pembuka',
    section: 'Pembuka',
    durationLabel: '1 menit',
    narrationText: 'Ayo bantu robot mencapai tujuan dengan menyusun perintah yang benar!',
  },
  {
    id: 'H02',
    order: 2,
    title: 'Menu Navigasi Utama',
    shortLabel: 'Menu',
    section: 'Pembuka',
    durationLabel: 'Navigasi',
    narrationText: 'Pilih menu petualangan yang ingin kamu buka: Panduan, Tujuan, Materi, Praktik Koding, Kuis, Refleksi, atau Referensi.',
  },
  {
    id: 'H03',
    order: 3,
    title: 'Panduan Penggunaan Media',
    shortLabel: 'Panduan',
    section: 'Panduan & Tujuan',
    durationLabel: '1–2 menit',
    narrationText: 'Baca materi. Amati contoh. Coba latihan. Susun blok kode. Tekan Jalankan. Jika salah, perbaiki dan coba lagi.',
  },
  {
    id: 'H04',
    order: 4,
    title: 'Tujuan Pembelajaran',
    shortLabel: 'Tujuan',
    section: 'Panduan & Tujuan',
    durationLabel: '1 menit',
  },
  {
    id: 'H05',
    order: 5,
    title: 'Apa Itu Algoritma?',
    shortLabel: 'Algoritma',
    section: 'Materi Inti',
    durationLabel: '4 menit',
    narrationText: 'Algoritma adalah langkah-langkah untuk menyelesaikan pekerjaan. Ada urutan seperti menggosok gigi, percabangan seperti memilih payung saat hujan, dan perulangan seperti tepuk tangan tiga kali.',
    hasRetry: true,
  },
  {
    id: 'H06',
    order: 6,
    title: 'Mengenal Flowchart',
    shortLabel: 'Flowchart',
    section: 'Materi Inti',
    durationLabel: '4 menit',
    narrationText: 'Flowchart adalah gambar yang menunjukkan langkah-langkah suatu kegiatan. Oval untuk mulai atau selesai, persegi panjang untuk perintah, belah ketupat untuk pertanyaan atau pilihan, dan panah untuk arah langkah.',
    hasRetry: true,
  },
  {
    id: 'H07',
    order: 7,
    title: 'Menulis Pseudocode',
    shortLabel: 'Pseudocode',
    section: 'Materi Inti',
    durationLabel: '4 menit',
    narrationText: 'Pseudocode adalah cara menulis langkah program dengan kalimat sederhana. Contohnya: mulai, maju dua langkah, belok kanan, ambil bintang, selesai.',
    hasRetry: true,
  },
  {
    id: 'H08',
    order: 8,
    title: 'If-Then-Else dan Perulangan',
    shortLabel: 'Kondisi & Ulang',
    section: 'Materi Inti',
    durationLabel: '5 menit',
    narrationText: 'Program dapat memilih tindakan dan mengulang perintah. Jika ada halangan, belok. Jika tidak ada, maju. Ulangi tiga kali: maju satu langkah.',
    hasRetry: true,
  },
  {
    id: 'H09',
    order: 9,
    title: 'Praktik Blok Kode',
    shortLabel: 'Praktik Kode',
    section: 'Praktik & Debug',
    durationLabel: '8–10 menit',
    narrationText: 'Susun blok, lalu tekan Jalankan untuk melihat gerakan robot mengambil bintang.',
    hasRetry: true,
  },
  {
    id: 'H10',
    order: 10,
    title: 'Debugging – Perbaiki Kode',
    shortLabel: 'Debugging',
    section: 'Praktik & Debug',
    durationLabel: '4 menit',
    narrationText: 'Periksa perintah yang membuat robot salah jalan, lalu ganti blok yang salah agar robot mencapai bintang.',
    hasRetry: true,
  },
  {
    id: 'H11',
    order: 11,
    title: 'Rangkuman Materi',
    shortLabel: 'Rangkuman',
    section: 'Rangkuman',
    durationLabel: '2 menit',
    narrationText: 'Algoritma adalah langkah-langkah. Urutan berarti melakukan sesuai susunan. Percabangan berarti memilih. Perulangan berarti mengulang. Flowchart adalah gambar alur. Pseudocode adalah tulisan perintah. Debugging adalah memperbaiki kesalahan.',
  },
  {
    id: 'H12',
    order: 12,
    title: 'Kuis 1 – Pilihan Ganda',
    shortLabel: 'Kuis 1',
    section: 'Kuis Evaluasi',
    durationLabel: '1 menit',
    hasRetry: true,
  },
  {
    id: 'H13',
    order: 13,
    title: 'Kuis 2 – Mencocokkan Simbol',
    shortLabel: 'Kuis 2',
    section: 'Kuis Evaluasi',
    durationLabel: '2 menit',
    hasRetry: true,
  },
  {
    id: 'H14',
    order: 14,
    title: 'Kuis 3 – Urutan & Perbaikan Kode',
    shortLabel: 'Kuis 3',
    section: 'Kuis Evaluasi',
    durationLabel: '3 menit',
    hasRetry: true,
  },
  {
    id: 'H15',
    order: 15,
    title: 'Refleksi Belajar',
    shortLabel: 'Refleksi',
    section: 'Penutup',
    durationLabel: '2 menit',
  },
  {
    id: 'H16',
    order: 16,
    title: 'Referensi dan Selesai',
    shortLabel: 'Selesai',
    section: 'Penutup',
    durationLabel: '1 menit',
    narrationText: 'Selamat! Kamu telah menyelesaikan misi koding. Terus berlatih menyusun langkah dan memperbaiki kesalahan.',
  },
];

export const BADGES: BadgeDef[] = [
  {
    id: 'badge_algo',
    title: 'Penjelajah Algoritma',
    description: 'Mengenali contoh urutan, percabangan, dan perulangan.',
    slideId: 'H05',
    xpReward: 20,
  },
  {
    id: 'badge_flow',
    title: 'Ahli Flowchart',
    description: 'Berhasil mencocokkan empat simbol dasar flowchart.',
    slideId: 'H06',
    xpReward: 20,
  },
  {
    id: 'badge_pseudo',
    title: 'Penulis Pseudocode',
    description: 'Menyusun kartu perintah sederhana dengan urutan tepat.',
    slideId: 'H07',
    xpReward: 20,
  },
  {
    id: 'badge_logic',
    title: 'Master Kondisi & Ulang',
    description: 'Memahami aturan Jika-Maka dan perintah pengulangan.',
    slideId: 'H08',
    xpReward: 25,
  },
  {
    id: 'badge_builder',
    title: 'Pembangun Blok Kode',
    description: 'Memandu robot melewati labirin dan mengambil bintang.',
    slideId: 'H09',
    xpReward: 40,
  },
  {
    id: 'badge_debug',
    title: 'Detektif Debugging',
    description: 'Menemukan dan memperbaiki kesalahan kode robot.',
    slideId: 'H10',
    xpReward: 30,
  },
  {
    id: 'badge_quiz',
    title: 'Juara Evaluasi Koding',
    description: 'Menyelesaikan seluruh tantangan kuis H12 sampai H14.',
    slideId: 'H14',
    xpReward: 45,
  },
];

export function getSlideById(id: SlideId): SlideMeta {
  return SLIDES.find((s) => s.id === id) || SLIDES[0];
}

export function getNextSlideId(id: SlideId): SlideId | null {
  const idx = SLIDES.findIndex((s) => s.id === id);
  if (idx === -1 || idx >= SLIDES.length - 1) return null;
  return SLIDES[idx + 1].id;
}

export function getPrevSlideId(id: SlideId): SlideId | null {
  const idx = SLIDES.findIndex((s) => s.id === id);
  if (idx <= 0) return null;
  return SLIDES[idx - 1].id;
}
