import React, { useState } from 'react';
import {
  Award,
  Blocks,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Compass,
  Eye,
  FileText,
  Hand,
  HelpCircle,
  MessageSquare,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import { GamificationState, SlideId } from '../../types/storyline';
import { BatteryGoalIcon, RobotCharacter, StarGoalIcon } from '../RobotGraphics';
import { soundEngine } from '../../utils/audio';

interface IntroProps {
  gamification: GamificationState;
  onNavigate: (id: SlideId) => void;
  onCompleteSlide: (id: SlideId) => void;
  onPlayNarration: () => void;
}

export const SlideH01Cover: React.FC<IntroProps> = ({
  onNavigate,
  onCompleteSlide,
  onPlayNarration,
}) => {
  const handleStart = () => {
    soundEngine.playSuccess();
    onCompleteSlide('H01');
    onNavigate('H02');
  };

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
      {/* Left Narrative & CTA */}
      <div className="lg:col-span-7 space-y-5">
        <div className="text-xs sm:text-sm font-medium text-slate-500">
          Koding dan Kecerdasan Artifisial (KKA) · Fase C · Kelas VI SD
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-slate-900 leading-tight text-balance">
          Petualangan Koding: Misi Menyelamatkan Robot
        </h1>

        <p className="text-base sm:text-lg text-slate-600 font-medium">
          Belajar Pemrograman Dasar – KKA Kelas VI
        </p>

        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-950">
          <p className="text-sm sm:text-base font-medium leading-relaxed">
            “Ayo bantu robot mencapai tujuan dengan menyusun perintah yang benar!”
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={handleStart}
            className="min-h-[54px] px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-base sm:text-lg font-display font-bold inline-flex items-center gap-3 shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>MULAI</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onPlayNarration();
            }}
            className="min-h-[54px] px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold cursor-pointer"
          >
            Dengarkan Pengantar
          </button>
        </div>

        <p className="text-xs text-slate-500 pt-2">
          Disusun oleh Sri Putri Pangestuning Wulan Romadhona, S.Pd. · SDN Pakukerto II Sukorejo
        </p>
      </div>

      {/* Right Visual Stage: Robot, Maze Path, Star & Battery Goal */}
      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-5">
        <div className="w-full max-w-sm space-y-4">
          {/* Visual mini maze path */}
          <div className="grid grid-cols-4 gap-2 bg-white p-4 rounded-xl border border-slate-200">
            <div className="aspect-square rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
              <RobotCharacter mood="happy" direction="RIGHT" size={56} />
            </div>
            <div className="aspect-square rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-blue-600 font-bold text-xl">
              →
            </div>
            <div className="aspect-square rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-blue-600 font-bold text-xl">
              →
            </div>
            <div className="aspect-square rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center">
              <StarGoalIcon size={40} />
            </div>

            <div className="aspect-square rounded-lg bg-slate-100 border border-slate-200" />
            <div className="aspect-square rounded-lg bg-slate-700 border border-slate-800 flex items-center justify-center text-[10px] font-bold text-amber-200">
              HALANGAN
            </div>
            <div className="aspect-square rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-blue-600 font-bold text-xl">
              ↓
            </div>
            <div className="aspect-square rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <BatteryGoalIcon size={36} />
            </div>
          </div>

          <div className="text-center text-xs sm:text-sm text-slate-600 font-medium">
            Susun langkah · Pilih kondisi · Ulangi perintah · Raih bintang dan baterai!
          </div>
        </div>
      </div>
    </div>
  );
};

export const SlideH02Menu: React.FC<IntroProps> = ({ gamification, onNavigate, onCompleteSlide }) => {
  const menuItems: {
    id: SlideId;
    label: string;
    desc: string;
    icon: React.ReactNode;
    accent: string;
  }[] = [
    {
      id: 'H03',
      label: 'Panduan',
      desc: 'Cara menggunakan media belajar',
      icon: <Compass className="w-6 h-6" />,
      accent: 'bg-sky-50 text-sky-700 border-sky-200',
    },
    {
      id: 'H04',
      label: 'Tujuan',
      desc: 'Target kemampuan yang dicapai',
      icon: <Target className="w-6 h-6" />,
      accent: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      id: 'H05',
      label: 'Materi',
      desc: 'Algoritma, Flowchart, Pseudocode, Kondisi',
      icon: <BookOpen className="w-6 h-6" />,
      accent: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'H09',
      label: 'Praktik Koding',
      desc: 'Susun blok kode dan perbaiki bug',
      icon: <Code2 className="w-6 h-6" />,
      accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'H12',
      label: 'Kuis',
      desc: 'Tiga tantangan evaluasi interaktif',
      icon: <HelpCircle className="w-6 h-6" />,
      accent: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      id: 'H15',
      label: 'Refleksi',
      desc: 'Ceritakan hal baru yang dipelajari',
      icon: <MessageSquare className="w-6 h-6" />,
      accent: 'bg-violet-50 text-violet-700 border-violet-200',
    },
    {
      id: 'H16',
      label: 'Referensi',
      desc: 'Sumber belajar dan halaman penutup',
      icon: <FileText className="w-6 h-6" />,
      accent: 'bg-slate-100 text-slate-700 border-slate-300',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Menu Utama Petualangan
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Pilih kartu menu di bawah ini untuk memulai atau melompat ke bagian yang kamu inginkan.
          </p>
        </div>
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-700 tabular-nums">
          <Award className="w-5 h-5 text-amber-600" />
          <span>{gamification.unlockedBadges.length} Lencana Terbuka</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {menuItems.map((item) => {
          const isDone = gamification.completedSlides.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onCompleteSlide('H02');
                onNavigate(item.id);
              }}
              className="group text-left p-5 rounded-2xl border border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/30 transition-all flex items-start gap-4 cursor-pointer min-h-[104px]"
            >
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${item.accent}`}>
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base sm:text-lg font-display font-bold text-slate-900 group-hover:text-blue-700">
                    {item.label}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{item.id}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-snug">{item.desc}</p>
                {isDone && (
                  <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Sudah dikunjungi</span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const SlideH03Panduan: React.FC<IntroProps> = ({ onCompleteSlide, onPlayNarration }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      title: '1. Baca materi',
      detail: 'Pahami penjelasan singkat dan perhatikan sorotan kata kunci di setiap layar.',
      icon: <BookOpen className="w-6 h-6" />,
    },
    {
      title: '2. Amati contoh',
      detail: 'Lihat contoh kegiatan sehari-hari, gambar flowchart, dan gerakan robot.',
      icon: <Eye className="w-6 h-6" />,
    },
    {
      title: '3. Coba latihan',
      detail: 'Jawab pertanyaan interaktif di setiap materi untuk langsung mendapat umpan balik.',
      icon: <Hand className="w-6 h-6" />,
    },
    {
      title: '4. Susun blok kode',
      detail: 'Klik atau seret kartu perintah di halaman praktik untuk mengarahkan robot.',
      icon: <Blocks className="w-6 h-6" />,
    },
    {
      title: '5. Tekan Jalankan',
      detail: 'Uji susunan kode kamu dan amati apakah robot berhasil mengambil bintang.',
      icon: <Play className="w-6 h-6" />,
    },
    {
      title: '6. Perbaiki dan coba lagi',
      detail: 'Jika robot salah jalan, cari perintah yang keliru, ubah, dan coba jalankan lagi.',
      icon: <RotateCcw className="w-6 h-6" />,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Petunjuk Penggunaan Media
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Ketuk setiap langkah di bawah untuk melihat penjelasannya, atau dengarkan panduan audio.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onPlayNarration();
            onCompleteSlide('H03');
          }}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100 text-sm font-semibold cursor-pointer"
        >
          Ulangi Panduan Suara
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {steps.map((step, idx) => {
          const selected = activeStep === idx;
          return (
            <button
              key={step.title}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveStep(idx);
                onCompleteSlide('H03');
              }}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-3 ${
                selected
                  ? 'bg-blue-50 border-blue-400 shadow-xs'
                  : 'bg-white border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  selected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {step.icon}
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-display font-bold text-slate-900">
                  {step.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{step.detail}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const SlideH04Tujuan: React.FC<IntroProps> = ({ onCompleteSlide }) => {
  const [checkedTargets, setCheckedTargets] = useState<number[]>([]);

  const targets = [
    'Menyusun langkah instruksi secara berurutan (sequence)',
    'Membaca gambar alur sederhana (flowchart) dan pseudocode',
    'Memahami perintah kondisi jika-maka (branching) dan ulangi (looping)',
    'Menemukan dan memperbaiki kode sederhana yang salah (debugging)',
  ];

  const toggleTarget = (idx: number) => {
    soundEngine.playClick();
    const next = checkedTargets.includes(idx)
      ? checkedTargets.filter((i) => i !== idx)
      : [...checkedTargets, idx];
    setCheckedTargets(next);
    if (next.length > 0) {
      onCompleteSlide('H04');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-5 flex flex-col items-center bg-slate-50 border border-slate-200 rounded-2xl p-6 gap-4">
        <RobotCharacter mood={checkedTargets.length === 4 ? 'celebrate' : 'happy'} direction="RIGHT" size={140} />
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-900">
            <ClipboardCheck className="w-4 h-4 text-blue-600" />
            <span>Daftar Misi Belajar Hari Ini</span>
          </div>
          <p className="text-xs text-slate-600">
            Klik setiap misi di samping untuk menandai target belajarmu!
          </p>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Tujuan Pembelajaran
          </h1>
          <p className="text-base sm:text-lg text-slate-700 mt-2 leading-relaxed">
            “Setelah belajar, kamu dapat menyusun langkah, membaca flowchart, memahami perintah jika-maka dan ulangi, serta memperbaiki kode sederhana.”
          </p>
        </div>

        <div className="space-y-3">
          {targets.map((target, idx) => {
            const isChecked = checkedTargets.includes(idx);
            return (
              <button
                key={target}
                type="button"
                onClick={() => toggleTarget(idx)}
                className={`w-full text-left p-4 rounded-xl border flex items-center gap-4 transition-colors cursor-pointer min-h-[56px] ${
                  isChecked
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${
                    isChecked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {isChecked && <CheckCircle2 className="w-4 h-4" />}
                </div>
                <span className="text-sm sm:text-base font-medium">{target}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
