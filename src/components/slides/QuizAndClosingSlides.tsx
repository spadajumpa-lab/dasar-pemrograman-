import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  Home,
  Lightbulb,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  BADGES,
  GamificationState,
  QuizResults,
  ReflectionAnswers,
  SlideId,
} from '../../types/storyline';
import {
  FlowchartShapeType,
  FlowchartSymbol,
  IllustrationBrushTeeth,
  RobotCharacter,
  StarGoalIcon,
} from '../RobotGraphics';
import { GridCoord, MazeConfig, MazeSimulator } from '../MazeSimulator';
import { soundEngine } from '../../utils/audio';

interface QuizProps {
  retrySignal: number;
  gamification: GamificationState;
  onNavigate: (id: SlideId) => void;
  onRecordQuiz: (quizKey: keyof QuizResults, isCorrect: boolean) => void;
  onUnlockBadge: (badgeId: string) => void;
  onCompleteSlide: (id: SlideId) => void;
}

/* ---------------- H12: KUIS 1 PILIHAN GANDA ---------------- */
export const SlideH12Kuis1: React.FC<QuizProps> = ({
  retrySignal,
  onNavigate,
  onRecordQuiz,
  onCompleteSlide,
}) => {
  const [selected, setSelected] = useState<'A' | 'B' | 'C' | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setSelected(null);
    setFeedback(null);
  }, [retrySignal]);

  const options: { key: 'A' | 'B' | 'C'; text: string }[] = [
    { key: 'A', text: 'Gambar komputer' },
    { key: 'B', text: 'Langkah-langkah untuk menyelesaikan pekerjaan' },
    { key: 'C', text: 'Alat untuk mengetik' },
  ];

  const handleSelect = (key: 'A' | 'B' | 'C') => {
    setSelected(key);
    if (key === 'B') {
      soundEngine.playSuccess();
      setFeedback({
        ok: true,
        text: 'Benar! Algoritma adalah langkah-langkah untuk menyelesaikan pekerjaan.',
      });
      onRecordQuiz('H12', true);
      onCompleteSlide('H12');
    } else {
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Ingat kembali contoh langkah-langkah menggosok gigi.',
      });
      onRecordQuiz('H12', false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-7 space-y-5">
        <div className="border-b border-slate-200 pb-4">
          <div className="text-xs font-mono font-bold text-blue-700">Kuis 1 dari 3 · Pilihan Ganda</div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mt-1">
            Algoritma adalah ....
          </h1>
        </div>

        <div className="space-y-3">
          {options.map((opt) => {
            const isSel = selected === opt.key;
            const isRight = opt.key === 'B';
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleSelect(opt.key)}
                className={`w-full text-left p-4 rounded-xl border-2 font-medium flex items-center gap-4 transition-all cursor-pointer min-h-[60px] ${
                  isSel
                    ? isRight
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-rose-50 border-rose-500 text-rose-950'
                    : 'bg-white border-slate-200 hover:border-blue-400 hover:bg-slate-50 text-slate-900'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-lg font-mono font-bold flex items-center justify-center shrink-0 ${
                    isSel
                      ? isRight
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {opt.key}
                </span>
                <span className="text-base">{opt.text}</span>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            className={`p-4 rounded-xl border space-y-3 ${
              feedback.ok
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
            role="status"
          >
            <div className="flex items-center gap-3 text-sm sm:text-base font-semibold">
              {feedback.ok ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>

            {!feedback.ok && (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelected(null);
                    setFeedback(null);
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-bold text-amber-900 hover:bg-amber-100 cursor-pointer"
                >
                  Coba Lagi
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('H05')}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                >
                  Pelajari H05 (Algoritma)
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-4">
        <RobotCharacter mood={feedback?.ok ? 'celebrate' : 'thinking'} direction="RIGHT" size={110} />
        <div className="w-full max-w-xs bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="text-xs font-bold text-slate-600 text-center">Ilustrasi Petunjuk</div>
          <IllustrationBrushTeeth />
        </div>
      </div>
    </div>
  );
};

/* ---------------- H13: KUIS 2 MENCOCOKKAN ---------------- */
const QUIZ2_SYMBOLS: { id: FlowchartShapeType; name: string; key: string }[] = [
  { id: 'oval', name: 'Oval', key: 'Mulai / Selesai' },
  { id: 'rect', name: 'Persegi panjang', key: 'Perintah' },
  { id: 'diamond', name: 'Belah ketupat', key: 'Keputusan' },
  { id: 'arrow', name: 'Panah', key: 'Arah alur' },
];

const QUIZ2_FUNCTIONS = ['Keputusan', 'Arah alur', 'Mulai / Selesai', 'Perintah'];

export const SlideH13Kuis2: React.FC<QuizProps> = ({
  retrySignal,
  onNavigate,
  onRecordQuiz,
  onCompleteSlide,
}) => {
  const [selectedSymbol, setSelectedSymbol] = useState<FlowchartShapeType | null>(null);
  const [pairs, setPairs] = useState<Partial<Record<FlowchartShapeType, string>>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setSelectedSymbol(null);
    setPairs({});
    setFeedback(null);
  }, [retrySignal]);

  const assignFunction = (symbolId: FlowchartShapeType, fnName: string) => {
    soundEngine.playClick();
    const updated = { ...pairs, [symbolId]: fnName };
    setPairs(updated);
    setSelectedSymbol(null);
    setFeedback(null);
  };

  const checkAllPairs = () => {
    const allAnswered = QUIZ2_SYMBOLS.every((s) => Boolean(pairs[s.id]));
    if (!allAnswered) {
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Pasangkan keempat simbol terlebih dahulu sebelum memeriksa jawaban.',
      });
      return;
    }

    const allCorrect = QUIZ2_SYMBOLS.every((s) => pairs[s.id] === s.key);
    if (allCorrect) {
      soundEngine.playSuccess();
      setFeedback({
        ok: true,
        text: 'Semua pasangan benar!',
      });
      onRecordQuiz('H13', true);
      onCompleteSlide('H13');
    } else {
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Lihat kembali bentuk simbol pada H06.',
      });
      onRecordQuiz('H13', false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="border-b border-slate-200 pb-4">
        <div className="text-xs font-mono font-bold text-blue-700">Kuis 2 dari 3 · Mencocokkan</div>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mt-1">
          Pasangkan simbol flowchart dengan fungsinya!
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Klik simbol di kiri lalu pilih fungsinya di kanan (atau seret label fungsi ke simbol).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: Symbols */}
        <div className="space-y-3">
          {QUIZ2_SYMBOLS.map((sym) => {
            const isSel = selectedSymbol === sym.id;
            const assigned = pairs[sym.id];
            return (
              <button
                key={sym.id}
                type="button"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const droppedFn = e.dataTransfer.getData('text/plain');
                  if (QUIZ2_FUNCTIONS.includes(droppedFn)) {
                    assignFunction(sym.id, droppedFn);
                  }
                }}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedSymbol(sym.id);
                }}
                className={`w-full p-3.5 rounded-xl border-2 flex items-center justify-between gap-3 cursor-pointer transition-all min-h-[68px] ${
                  isSel
                    ? 'bg-blue-50 border-blue-500'
                    : assigned
                    ? 'bg-slate-50 border-slate-300'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <FlowchartSymbol type={sym.id} size="sm" />
                  <span className="font-bold text-sm sm:text-base text-slate-900">{sym.name}</span>
                </div>
                <span
                  className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                    assigned
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}
                >
                  {assigned || 'Belum dipilih'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Function choices & Check button */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wide text-slate-600">
            Pilihan Fungsi Simbol
          </div>
          {QUIZ2_FUNCTIONS.map((fn) => (
            <button
              key={fn}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', fn)}
              onClick={() => {
                if (selectedSymbol) {
                  assignFunction(selectedSymbol, fn);
                }
              }}
              className={`w-full text-left p-4 rounded-xl border font-bold text-sm sm:text-base transition-colors min-h-[56px] ${
                selectedSymbol
                  ? 'bg-white border-blue-400 hover:bg-blue-600 hover:text-white cursor-pointer'
                  : 'bg-slate-50 border-slate-200 text-slate-700 cursor-grab'
              }`}
            >
              {fn}
            </button>
          ))}

          <button
            type="button"
            onClick={checkAllPairs}
            className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-display font-bold text-base cursor-pointer mt-2"
          >
            Periksa Pasangan
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border space-y-3 ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
          role="status"
        >
          <div className="flex items-center gap-3 text-sm sm:text-base font-semibold">
            {feedback.ok ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>

          {!feedback.ok && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setPairs({});
                  setSelectedSymbol(null);
                  setFeedback(null);
                }}
                className="px-3.5 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-bold text-amber-900 hover:bg-amber-100 cursor-pointer"
              >
                Coba Lagi
              </button>
              <button
                type="button"
                onClick={() => onNavigate('H06')}
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                Pelajari H06 (Flowchart)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ---------------- H14: KUIS 3 URUTAN & PERBAIKAN KODE ---------------- */
const H14_MAZE: MazeConfig = {
  cols: 3,
  rows: 2,
  start: { x: 1, y: 1 },
  startDir: 'UP',
  goal: { x: 0, y: 0 },
  obstacles: [{ x: 2, y: 0 }],
};

export const SlideH14Kuis3: React.FC<QuizProps> = ({
  retrySignal,
  onNavigate,
  onRecordQuiz,
  onUnlockBadge,
  onCompleteSlide,
}) => {
  const [fixChoice, setFixChoice] = useState<'A' | 'B' | 'C' | null>(null);
  const [loopChoice, setLoopChoice] = useState<'A' | 'B' | 'C' | null>(null);
  const [robotPos, setRobotPos] = useState<GridCoord>(H14_MAZE.start);
  const [robotDir, setRobotDir] = useState<'UP' | 'LEFT' | 'RIGHT' | 'DOWN'>('UP');
  const [goalCollected, setGoalCollected] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setFixChoice(null);
    setLoopChoice(null);
    setRobotPos(H14_MAZE.start);
    setRobotDir('UP');
    setGoalCollected(false);
    setFeedback(null);
  }, [retrySignal]);

  const animateRobotSuccess = async () => {
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    setRobotPos(H14_MAZE.start);
    setRobotDir('UP');
    setGoalCollected(false);
    await wait(300);
    setRobotPos({ x: 1, y: 0 });
    soundEngine.playStep();
    await wait(350);
    setRobotDir('LEFT');
    soundEngine.playStep();
    await wait(350);
    setRobotPos({ x: 0, y: 0 });
    setGoalCollected(true);
    soundEngine.playSuccess();
  };

  const evaluateQuiz3 = (fChoice: 'A' | 'B' | 'C' | null, lChoice: 'A' | 'B' | 'C' | null) => {
    if (!fChoice || !lChoice) return;
    if (fChoice === 'B' && lChoice === 'B') {
      animateRobotSuccess();
      setFeedback({
        ok: true,
        text: 'Bagus! Kamu menemukan kesalahan (BELOK KANAN → BELOK KIRI) dan memahami arti ULANGI 2 KALI.',
      });
      onRecordQuiz('H14', true);
      onCompleteSlide('H14');
      onUnlockBadge('badge_quiz');
    } else {
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Cocokkan perintah dengan arah pada peta, lalu periksa kembali arti perintah perulangan.',
      });
      onRecordQuiz('H14', false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-5">
        <div className="border-b border-slate-200 pb-3">
          <div className="text-xs font-mono font-bold text-blue-700">
            Kuis 3 dari 3 · Urutan dan Perbaikan Kode
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
            Perbaiki Kode Robot dan Jawab Pertanyaan Tambahan
          </h1>
        </div>

        {/* Part A */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <p className="text-sm sm:text-base font-semibold text-slate-900">
            1. Robot harus <strong>maju</strong> lalu <strong>belok kiri</strong>. Kode yang tersedia:{' '}
            <span className="font-mono bg-white px-2 py-0.5 rounded border border-slate-300">
              MAJU → BELOK KANAN
            </span>
            . Apa yang harus diperbaiki?
          </p>
          <div className="space-y-2">
            {(
              [
                { key: 'A', label: 'Hapus perintah MAJU' },
                { key: 'B', label: 'Ganti BELOK KANAN menjadi BELOK KIRI' },
                { key: 'C', label: 'Ganti MAJU menjadi SELESAI' },
              ] as { key: 'A' | 'B' | 'C'; label: string }[]
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setFixChoice(opt.key);
                  evaluateQuiz3(opt.key, loopChoice);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer ${
                  fixChoice === opt.key
                    ? opt.key === 'B'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-rose-50 border-rose-500 text-rose-950'
                    : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-800'
                }`}
              >
                {opt.key}. {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Part B */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <p className="text-sm sm:text-base font-semibold text-slate-900">
            2. Pertanyaan tambahan: Apa arti perintah{' '}
            <span className="font-mono bg-white px-2 py-0.5 rounded border border-slate-300">
              ULANGI 2 KALI
            </span>
            ?
          </p>
          <div className="space-y-2">
            {(
              [
                { key: 'A', label: 'Menghentikan robot segera' },
                { key: 'B', label: 'Menjalankan perintah sebanyak dua kali' },
                { key: 'C', label: 'Menghapus dua blok kode' },
              ] as { key: 'A' | 'B' | 'C'; label: string }[]
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setLoopChoice(opt.key);
                  evaluateQuiz3(fixChoice, opt.key);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer ${
                  loopChoice === opt.key
                    ? opt.key === 'B'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-rose-50 border-rose-500 text-rose-950'
                    : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-800'
                }`}
              >
                {opt.key}. {opt.label}
              </button>
            ))}
          </div>
        </div>

        {feedback && (
          <div
            className={`p-4 rounded-xl border space-y-2.5 ${
              feedback.ok
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
            role="status"
          >
            <div className="flex items-center gap-3 text-sm font-semibold">
              {feedback.ok ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
            {!feedback.ok && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFixChoice(null);
                    setLoopChoice(null);
                    setFeedback(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-bold text-amber-900 cursor-pointer"
                >
                  Coba Lagi
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('H08')}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-xs font-bold text-white cursor-pointer"
                >
                  Pelajari H08
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('H10')}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-xs font-bold text-white cursor-pointer"
                >
                  Pelajari H10
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Visual Robot Maze Verification */}
      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-4">
        <div className="text-xs font-bold uppercase tracking-wide text-slate-600">
          Simulasi Gerakan Robot
        </div>
        <MazeSimulator
          config={H14_MAZE}
          robotPos={robotPos}
          robotDir={robotDir}
          robotMood={goalCollected ? 'celebrate' : 'idle'}
          goalCollected={goalCollected}
          statusMessage={
            goalCollected
              ? 'Robot berhasil belok kiri dan mengambil bintang!'
              : 'Perbaiki kode agar robot sampai di bintang'
          }
        />
      </div>
    </div>
  );
};

/* ---------------- H15: REFLEKSI BELAJAR ---------------- */
export const SlideH15Refleksi: React.FC<{
  gamification: GamificationState;
  onSaveReflection: (reflection: ReflectionAnswers) => void;
  onCompleteSlide: (id: SlideId) => void;
}> = ({ gamification, onSaveReflection, onCompleteSlide }) => {
  const [form, setForm] = useState<ReflectionAnswers>(gamification.reflection);
  const [savedToast, setSavedToast] = useState(false);

  const quizCorrectCount = ['H12', 'H13', 'H14'].filter(
    (k) => gamification.quizResults[k as keyof QuizResults] === true
  ).length;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSuccess();
    onSaveReflection(form);
    onCompleteSlide('H15');
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Reflection Form */}
      <form onSubmit={handleSave} className="lg:col-span-7 space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-3">
          <Lightbulb className="w-6 h-6 text-amber-500 shrink-0" />
          <div>
            <h1 className="text-2xl font-display font-bold text-slate-900">Refleksi Belajar</h1>
            <p className="text-sm text-slate-600">
              Tuliskan jawaban singkat atau sampaikan secara lisan kepada guru.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label htmlFor="ref-baru" className="block text-sm font-bold text-slate-800 mb-1">
              1. Apa hal baru yang kamu pelajari?
            </label>
            <input
              id="ref-baru"
              type="text"
              value={form.halBaru}
              onChange={(e) => setForm({ ...form, halBaru: e.target.value })}
              placeholder="Contoh: Saya belajar menyusun blok kode dan debugging..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="ref-mudah" className="block text-sm font-bold text-slate-800 mb-1">
              2. Bagian mana yang paling mudah?
            </label>
            <input
              id="ref-mudah"
              type="text"
              value={form.palingMudah}
              onChange={(e) => setForm({ ...form, palingMudah: e.target.value })}
              placeholder="Contoh: Mengenal simbol flowchart atau urutan..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="ref-sulit" className="block text-sm font-bold text-slate-800 mb-1">
              3. Bagian mana yang masih sulit?
            </label>
            <input
              id="ref-sulit"
              type="text"
              value={form.masihSulit}
              onChange={(e) => setForm({ ...form, masihSulit: e.target.value })}
              placeholder="Contoh: Memakai blok JIKA ADA HALANGAN..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="ref-perbaiki" className="block text-sm font-bold text-slate-800 mb-1">
              4. Bagaimana cara memperbaiki kode yang salah?
            </label>
            <input
              id="ref-perbaiki"
              type="text"
              value={form.caraPerbaiki}
              onChange={(e) => setForm({ ...form, caraPerbaiki: e.target.value })}
              placeholder="Contoh: Bandingkan arah pada peta dengan perintah..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(form.modeLisan)}
              onChange={(e) => setForm({ ...form, modeLisan: e.target.checked })}
              className="w-4 h-4 rounded border-slate-300 text-blue-600"
            />
            <span>Saya menyampaikan jawaban refleksi secara lisan kepada guru.</span>
          </label>
        </div>

        <button
          type="submit"
          className="min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
        >
          Simpan Refleksi
        </button>

        {savedToast && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-semibold inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Refleksi berhasil disimpan!</span>
          </div>
        )}
      </form>

      {/* Right: Teacher Formative Evidence Card */}
      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-3">
          <RobotCharacter mood="happy" direction="RIGHT" size={72} />
          <div>
            <h2 className="text-base font-display font-bold text-slate-900">
              Catatan Bukti Belajar
            </h2>
            <p className="text-xs text-slate-600">
              Ringkasan hasil praktik dan kuis untuk guru
            </p>
          </div>
        </div>

        <div className="space-y-2.5 text-sm">
          <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
            <span className="text-slate-700">Praktik Blok Kode (H09)</span>
            <span className="font-bold text-slate-900">
              {gamification.completedSlides.includes('H09') ? 'Tuntas' : 'Belum'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
            <span className="text-slate-700">Aktivitas Debugging (H10)</span>
            <span className="font-bold text-slate-900">
              {gamification.completedSlides.includes('H10') ? 'Tuntas' : 'Belum'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between tabular-nums">
            <span className="text-slate-700">Skor Kuis (H12–H14)</span>
            <span className="font-bold text-blue-700">{quizCorrectCount} / 3 Benar</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- H16: REFERENSI DAN SELESAI ---------------- */
export const SlideH16Selesai: React.FC<{
  gamification: GamificationState;
  onNavigate: (id: SlideId) => void;
  onCompleteSlide: (id: SlideId) => void;
}> = ({ gamification, onNavigate, onCompleteSlide }) => {
  useEffect(() => {
    onCompleteSlide('H16');
  }, [onCompleteSlide]);

  const quizScore = ['H12', 'H13', 'H14'].filter(
    (k) => gamification.quizResults[k as keyof QuizResults] === true
  ).length;

  return (
    <div className="space-y-6">
      {/* Celebration Banner */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 flex items-center justify-center gap-3">
          <RobotCharacter mood="celebrate" direction="RIGHT" size={115} />
          <StarGoalIcon size={54} collected />
        </div>
        <div className="md:col-span-8 space-y-3">
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-emerald-950">
            Selamat! Kamu Telah Menyelesaikan Misi Koding
          </h1>
          <p className="text-base text-emerald-900 leading-relaxed">
            “Selamat! Kamu telah menyelesaikan misi koding. Terus berlatih menyusun langkah dan memperbaiki kesalahan.”
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-sm font-bold text-slate-800 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-500 text-amber-600" />
              {gamification.stars} Bintang
            </span>
            <span>{gamification.xp} Total XP</span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-blue-600" />
              {gamification.unlockedBadges.length}/{BADGES.length} Lencana
            </span>
            <span>Skor Kuis: {quizScore}/3</span>
          </div>
        </div>
      </div>

      {/* References & Credits */}
      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="flex items-center gap-2 text-base font-display font-bold text-slate-900">
          <BookOpen className="w-5 h-5 text-blue-600" />
          <span>Referensi Kurikulum & Sumber Aset Media</span>
        </div>
        <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
          <li>
            <strong>Sumber Kurikulum:</strong> Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI — Capaian Pembelajaran Koding dan Kecerdasan Artifisial (KKA) Fase C / Kelas VI SD.
          </li>
          <li>
            <strong>Prinsip Desain Pembelajaran:</strong> Richard E. Mayer (2021), <em>Multimedia Learning</em> — Prinsip Coherence, Segmenting, Signaling, dan Spatial Contiguity.
          </li>
          <li>
            <strong>Pengembang Konten & Storyboard:</strong> Sri Putri Pangestuning Wulan Romadhona, S.Pd. — SDN Pakukerto II Sukorejo.
          </li>
          <li>
            <strong>Aset Grafis & Audio:</strong> Ilustrasi vektor SVG karakter robot, labirin, dan flowchart dibuat orisinal untuk media ini; ikon antarmuka dari Lucide Icons (Lisensi ISC); narasi suara menggunakan Web Speech API (id-ID) dan efek suara Web Audio API.
          </li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNavigate('H05');
          }}
          className="min-h-[50px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Ulangi Materi (H05)</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNavigate('H02');
          }}
          className="min-h-[50px] px-6 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Kembali ke Menu (H02)</span>
        </button>
      </div>
    </div>
  );
};
