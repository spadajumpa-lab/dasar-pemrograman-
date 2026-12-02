import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { SlideId } from '../../types/storyline';
import {
  Direction,
  FlowchartShapeType,
  FlowchartSymbol,
  IllustrationBrushTeeth,
  IllustrationClap,
  IllustrationUmbrella,
  RobotCharacter,
} from '../RobotGraphics';
import { GridCoord, MazeConfig, MazeSimulator } from '../MazeSimulator';
import { soundEngine } from '../../utils/audio';

interface MaterialProps {
  retrySignal: number;
  onUnlockBadge: (badgeId: string) => void;
  onCompleteSlide: (id: SlideId) => void;
}

/* ---------------- H05: ALGORITMA ---------------- */
type AlgoType = 'urutan' | 'percabangan' | 'perulangan';

const ALGO_QUESTIONS: { id: number; prompt: string; answer: AlgoType; hint: string }[] = [
  {
    id: 1,
    prompt: 'Ambil sikat → beri pasta → sikat gigi secara berurutan.',
    answer: 'urutan',
    hint: 'Langkah dilakukan satu demi satu sesuai urutan.',
  },
  {
    id: 2,
    prompt: 'Jika hujan, pakai payung; jika tidak hujan, langsung berangkat.',
    answer: 'percabangan',
    hint: 'Ada pilihan kondisi YA atau TIDAK.',
  },
  {
    id: 3,
    prompt: 'Tepuk tangan sebanyak 3 kali berturut-turut.',
    answer: 'perulangan',
    hint: 'Perintah yang sama diulang beberapa kali.',
  },
];

export const SlideH05Algoritma: React.FC<MaterialProps> = ({
  retrySignal,
  onUnlockBadge,
  onCompleteSlide,
}) => {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selected, setSelected] = useState<AlgoType | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [solvedIds, setSolvedIds] = useState<number[]>([]);

  useEffect(() => {
    setSelected(null);
    setFeedback(null);
  }, [retrySignal]);

  const currentQ = ALGO_QUESTIONS[questionIdx];

  const handleChoose = (choice: AlgoType) => {
    setSelected(choice);
    if (choice === currentQ.answer) {
      soundEngine.playSuccess();
      setFeedback({
        ok: true,
        text: 'Benar, kamu sudah mengenali jenis langkah!',
      });
      const updated = solvedIds.includes(currentQ.id) ? solvedIds : [...solvedIds, currentQ.id];
      setSolvedIds(updated);
      onCompleteSlide('H05');
      onUnlockBadge('badge_algo');
    } else {
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Belum tepat. Lihat apakah langkahnya berurutan, memilih, atau diulang.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
          Apa Itu Algoritma?
        </h1>
        <p className="text-base sm:text-lg text-slate-700 mt-1">
          <strong>Algoritma</strong> adalah langkah-langkah untuk menyelesaikan pekerjaan.
        </p>
      </div>

      {/* 3 Concept Visual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
            1. Urutan (Sequence)
          </div>
          <IllustrationBrushTeeth />
          <p className="text-sm text-slate-700 font-medium">
            Ambil sikat, beri pasta, lalu sikat gigi.
          </p>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
            2. Percabangan (Pilihan)
          </div>
          <IllustrationUmbrella />
          <p className="text-sm text-slate-700 font-medium">
            Jika hujan, pakai payung; jika tidak, berangkat.
          </p>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            3. Perulangan (Looping)
          </div>
          <IllustrationClap />
          <p className="text-sm text-slate-700 font-medium">
            Tepuk tangan 3 kali (mengulang perintah).
          </p>
        </div>
      </div>

      {/* Interactive Practice Box */}
      <div className="p-5 rounded-2xl border border-blue-200 bg-blue-50/40 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-display font-bold text-slate-900">
            Latihan Cepat ({questionIdx + 1}/{ALGO_QUESTIONS.length}): Termasuk jenis apakah contoh ini?
          </h2>
          <div className="flex items-center gap-1.5">
            {ALGO_QUESTIONS.map((q, idx) => (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setQuestionIdx(idx);
                  setSelected(null);
                  setFeedback(null);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                  idx === questionIdx
                    ? 'bg-slate-900 text-white border-slate-900'
                    : solvedIds.includes(q.id)
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                Contoh {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <p className="text-base sm:text-lg font-semibold text-slate-900 bg-white border border-slate-200 rounded-xl p-4">
          “{currentQ.prompt}”
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(
            [
              { key: 'urutan', label: 'Urutan (Berurutan)' },
              { key: 'percabangan', label: 'Percabangan (Memilih)' },
              { key: 'perulangan', label: 'Perulangan (Diulang)' },
            ] as { key: AlgoType; label: string }[]
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => handleChoose(opt.key)}
              className={`min-h-[52px] px-4 py-3 rounded-xl border text-sm sm:text-base font-bold transition-all cursor-pointer ${
                selected === opt.key
                  ? opt.key === currentQ.answer
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {feedback && (
          <div
            className={`p-3.5 rounded-xl border flex items-center gap-3 text-sm font-semibold ${
              feedback.ok
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-amber-50 border-amber-300 text-amber-900'
            }`}
            role="status"
          >
            {feedback.ok ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- H06: FLOWCHART ---------------- */
const FLOW_TARGETS: { id: FlowchartShapeType; meaning: string }[] = [
  { id: 'oval', meaning: 'Mulai / Selesai' },
  { id: 'rect', meaning: 'Perintah / Kegiatan' },
  { id: 'diamond', meaning: 'Pertanyaan / Keputusan' },
  { id: 'arrow', meaning: 'Arah langkah' },
];

export const SlideH06Flowchart: React.FC<MaterialProps> = ({
  retrySignal,
  onUnlockBadge,
  onCompleteSlide,
}) => {
  const [rainCondition, setRainCondition] = useState<'ya' | 'tidak'>('ya');
  const [activeShape, setActiveShape] = useState<FlowchartShapeType | null>(null);
  const [matches, setMatches] = useState<Partial<Record<FlowchartShapeType, string>>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setActiveShape(null);
    setMatches({});
    setFeedback(null);
  }, [retrySignal]);

  const handleAssignMeaning = (meaning: string) => {
    if (!activeShape) return;
    soundEngine.playClick();
    const updated = { ...matches, [activeShape]: meaning };
    setMatches(updated);

    const correctItem = FLOW_TARGETS.find((t) => t.id === activeShape);
    if (correctItem && correctItem.meaning === meaning) {
      if (Object.keys(updated).length === 4) {
        const allRight = FLOW_TARGETS.every((t) => updated[t.id] === t.meaning);
        if (allRight) {
          soundEngine.playSuccess();
          setFeedback({
            ok: true,
            text: 'Bagus, simbol keputusan dan seluruh simbol lainnya sudah sesuai!',
          });
          onCompleteSlide('H06');
          onUnlockBadge('badge_flow');
          return;
        }
      }
      soundEngine.playSuccess();
      setFeedback({
        ok: true,
        text: 'Bagus! Simbol tersebut cocok dengan artinya. Lanjutkan simbol lain.',
      });
    } else {
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Belum tepat. Perhatikan bentuk dan fungsi simbol.',
      });
    }
    setActiveShape(null);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
          Mengenal Flowchart
        </h1>
        <p className="text-base text-slate-700 mt-1">
          <strong>Flowchart</strong> adalah gambar yang menunjukkan langkah-langkah suatu kegiatan.
        </p>
      </div>

      {/* Interactive Diagram Example */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm sm:text-base font-bold text-slate-900">
            Contoh Diagram Alur: Apakah Hujan?
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setRainCondition('ya');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                rainCondition === 'ya'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              Simulasi: YA (Hujan)
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setRainCondition('tidak');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                rainCondition === 'tidak'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              Simulasi: TIDAK (Cerah)
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 py-2">
          <FlowchartSymbol type="oval" label="MULAI" size="sm" />
          <span className="text-xl font-bold text-slate-500">→</span>
          <FlowchartSymbol type="diamond" label="Hujan?" size="md" />
          <span className="text-xl font-bold text-slate-500">→</span>
          <div
            className={`p-2 rounded-xl border transition-all ${
              rainCondition === 'ya'
                ? 'bg-blue-50 border-blue-400 scale-105'
                : 'bg-white border-slate-200 opacity-50'
            }`}
          >
            <div className="text-[11px] font-bold text-center text-blue-700 mb-1">YA</div>
            <FlowchartSymbol type="rect" label="Pakai payung" size="md" />
          </div>
          <div
            className={`p-2 rounded-xl border transition-all ${
              rainCondition === 'tidak'
                ? 'bg-emerald-50 border-emerald-400 scale-105'
                : 'bg-white border-slate-200 opacity-50'
            }`}
          >
            <div className="text-[11px] font-bold text-center text-emerald-700 mb-1">TIDAK</div>
            <FlowchartSymbol type="rect" label="Tanpa payung" size="md" />
          </div>
          <span className="text-xl font-bold text-slate-500">→</span>
          <FlowchartSymbol type="oval" label="SELESAI" size="sm" />
        </div>
      </div>

      {/* Matching Activity */}
      <div className="p-5 rounded-2xl border border-blue-200 bg-blue-50/40 space-y-4">
        <div className="text-sm sm:text-base font-bold text-slate-900">
          Latihan: Klik satu simbol di kiri, lalu klik artinya yang sesuai di kanan!
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            {FLOW_TARGETS.map((item) => {
              const selected = activeShape === item.id;
              const matchedMeaning = matches[item.id];
              const isCorrect = matchedMeaning === item.meaning;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveShape(item.id);
                  }}
                  className={`w-full p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer min-h-[60px] ${
                    selected
                      ? 'bg-blue-100 border-blue-500'
                      : isCorrect
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <FlowchartSymbol type={item.id} size="sm" />
                    <span className="text-sm font-bold text-slate-800 capitalize">
                      {item.id === 'oval'
                        ? 'Oval'
                        : item.id === 'rect'
                        ? 'Persegi panjang'
                        : item.id === 'diamond'
                        ? 'Belah ketupat'
                        : 'Panah'}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-600">
                    {matchedMeaning ? `→ ${matchedMeaning}` : 'Pilih'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {[
              'Pertanyaan / Keputusan',
              'Mulai / Selesai',
              'Arah langkah',
              'Perintah / Kegiatan',
            ].map((meaning) => (
              <button
                key={meaning}
                type="button"
                disabled={!activeShape}
                onClick={() => handleAssignMeaning(meaning)}
                className={`w-full p-4 rounded-xl border text-left text-sm sm:text-base font-semibold transition-colors min-h-[60px] ${
                  activeShape
                    ? 'bg-white border-blue-300 hover:bg-blue-600 hover:text-white cursor-pointer'
                    : 'bg-slate-100 border-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                {meaning}
              </button>
            ))}
          </div>
        </div>

        {feedback && (
          <div
            className={`p-3.5 rounded-xl border flex items-center gap-3 text-sm font-semibold ${
              feedback.ok
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-amber-50 border-amber-300 text-amber-900'
            }`}
            role="status"
          >
            {feedback.ok ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- H07: PSEUDOCODE ---------------- */
const PSEUDO_CARDS = [
  'MULAI',
  'MAJU 2 LANGKAH',
  'BELOK KANAN',
  'AMBIL BINTANG',
  'SELESAI',
];

const SHUFFLED_CARDS = [
  'BELOK KANAN',
  'MULAI',
  'AMBIL BINTANG',
  'MAJU 2 LANGKAH',
  'SELESAI',
];

const H07_MAZE: MazeConfig = {
  cols: 4,
  rows: 3,
  start: { x: 0, y: 0 },
  startDir: 'RIGHT',
  goal: { x: 2, y: 1 },
  obstacles: [{ x: 1, y: 2 }],
};

export const SlideH07Pseudocode: React.FC<MaterialProps> = ({
  retrySignal,
  onUnlockBadge,
  onCompleteSlide,
}) => {
  const [ordered, setOrdered] = useState<string[]>([]);
  const [robotPos, setRobotPos] = useState<GridCoord>(H07_MAZE.start);
  const [robotDir, setRobotDir] = useState<Direction>('RIGHT');
  const [trail, setTrail] = useState<GridCoord[]>([H07_MAZE.start]);
  const [goalCollected, setGoalCollected] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const resetLab = () => {
    setOrdered([]);
    setRobotPos(H07_MAZE.start);
    setRobotDir('RIGHT');
    setTrail([H07_MAZE.start]);
    setGoalCollected(false);
    setIsRunning(false);
    setFeedback(null);
  };

  useEffect(() => {
    resetLab();
  }, [retrySignal]);

  const addCard = (card: string) => {
    if (isRunning || ordered.includes(card)) return;
    soundEngine.playClick();
    setOrdered([...ordered, card]);
    setFeedback(null);
  };

  const moveItem = (idx: number, delta: -1 | 1) => {
    if (isRunning) return;
    const target = idx + delta;
    if (target < 0 || target >= ordered.length) return;
    soundEngine.playClick();
    const copy = [...ordered];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setOrdered(copy);
  };

  const removeItem = (idx: number) => {
    if (isRunning) return;
    soundEngine.playClick();
    setOrdered(ordered.filter((_, i) => i !== idx));
  };

  const runSequence = async () => {
    if (ordered.length === 0 || isRunning) return;
    setIsRunning(true);
    setFeedback(null);
    setRobotPos(H07_MAZE.start);
    setRobotDir('RIGHT');
    setTrail([H07_MAZE.start]);
    setGoalCollected(false);

    const isExact =
      ordered.length === PSEUDO_CARDS.length &&
      ordered.every((item, i) => item === PSEUDO_CARDS[i]);

    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    let pos = { ...H07_MAZE.start };
    let dir: Direction = 'RIGHT';
    const pathTrail = [{ ...pos }];

    for (const cmd of ordered) {
      await wait(450);
      soundEngine.playStep();
      if (cmd === 'MAJU 2 LANGKAH') {
        pos = { x: Math.min(3, pos.x + 1), y: pos.y };
        pathTrail.push({ ...pos });
        setRobotPos({ ...pos });
        setTrail([...pathTrail]);
        await wait(320);
        soundEngine.playStep();
        pos = { x: Math.min(3, pos.x + 1), y: pos.y };
        pathTrail.push({ ...pos });
        setRobotPos({ ...pos });
        setTrail([...pathTrail]);
      } else if (cmd === 'BELOK KANAN') {
        dir = 'DOWN';
        setRobotDir('DOWN');
      } else if (cmd === 'AMBIL BINTANG') {
        pos = { x: pos.x, y: Math.min(2, pos.y + 1) };
        pathTrail.push({ ...pos });
        setRobotPos({ ...pos });
        setTrail([...pathTrail]);
        if (pos.x === H07_MAZE.goal.x && pos.y === H07_MAZE.goal.y) {
          setGoalCollected(true);
        }
      }
    }

    setIsRunning(false);
    if (isExact) {
      soundEngine.playSuccess();
      setFeedback({ ok: true, text: 'Urutannya benar!' });
      onCompleteSlide('H07');
      onUnlockBadge('badge_pseudo');
    } else {
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Belum tepat. Mulai dari perintah MULAI, lalu ikuti langkahnya.',
      });
    }
  };

  return (
    <div className="space-y-5">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
          Menulis Perintah Sederhana (Pseudocode)
        </h1>
        <p className="text-base text-slate-700 mt-1">
          <strong>Pseudocode</strong> adalah cara menulis langkah program dengan kalimat sederhana. Contoh:{' '}
          <span className="font-mono text-sm bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
            MULAI → MAJU 2 LANGKAH → BELOK KANAN → AMBIL BINTANG → SELESAI
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Card Builder */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-600">
              Bank Kartu Perintah (Klik untuk menambahkan)
            </div>
            <div className="flex flex-wrap gap-2">
              {SHUFFLED_CARDS.map((card) => {
                const used = ordered.includes(card);
                return (
                  <button
                    key={card}
                    type="button"
                    disabled={used || isRunning}
                    onClick={() => addCard(card)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl font-mono text-xs sm:text-sm font-bold border transition-colors ${
                      used
                        ? 'bg-slate-200 text-slate-400 border-slate-200 cursor-not-allowed'
                        : 'bg-white text-slate-900 border-slate-300 hover:border-blue-500 hover:bg-blue-50 cursor-pointer'
                    }`}
                  >
                    + {card}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5 min-h-[210px]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-600">
                Susunan Pseudocode Kamu
              </span>
              <button
                type="button"
                onClick={resetLab}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Kosongkan</span>
              </button>
            </div>

            {ordered.length === 0 ? (
              <div className="h-32 flex items-center justify-center text-sm text-slate-400 border border-dashed border-slate-200 rounded-lg">
                Klik kartu perintah di atas sesuai urutan yang benar.
              </div>
            ) : (
              <div className="space-y-2">
                {ordered.map((cmd, idx) => (
                  <div
                    key={cmd}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200"
                  >
                    <span className="font-mono text-sm font-bold text-slate-900">
                      {idx + 1}. {cmd}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveItem(idx, -1)}
                        className="p-1.5 rounded bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                        aria-label="Naikkan"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveItem(idx, 1)}
                        className="p-1.5 rounded bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                        aria-label="Turunkan"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(idx)}
                        className="p-1.5 rounded bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                        aria-label="Hapus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={runSequence}
            disabled={ordered.length === 0 || isRunning}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isRunning ? 'Robot Bergerak...' : 'Periksa & Jalankan'}</span>
          </button>

          {feedback && (
            <div
              className={`p-3.5 rounded-xl border flex items-center gap-3 text-sm font-semibold ${
                feedback.ok
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-amber-50 border-amber-300 text-amber-900'
              }`}
              role="status"
            >
              {feedback.ok ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}
        </div>

        {/* Right: Robot Grid Preview */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col items-center justify-center">
          <MazeSimulator
            config={H07_MAZE}
            robotPos={robotPos}
            robotDir={robotDir}
            robotMood={goalCollected ? 'celebrate' : 'idle'}
            goalCollected={goalCollected}
            visitedTrail={trail}
            compact
          />
        </div>
      </div>
    </div>
  );
};

/* ---------------- H08: IF-THEN-ELSE & PERULANGAN ---------------- */
export const SlideH08KondisiUlang: React.FC<MaterialProps> = ({
  retrySignal,
  onUnlockBadge,
  onCompleteSlide,
}) => {
  const [obstacleAction, setObstacleAction] = useState<'belok' | 'maju' | null>(null);
  const [repeatCount, setRepeatCount] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setObstacleAction(null);
    setRepeatCount(null);
    setFeedback(null);
  }, [retrySignal]);

  const checkAnswers = (action: 'belok' | 'maju' | null, count: number | null) => {
    if (!action || !count) return;
    if (action === 'belok' && count === 3) {
      soundEngine.playSuccess();
      setFeedback({
        ok: true,
        text: 'Benar, tindakan sesuai kondisi dan jumlah pengulangan tepat!',
      });
      onCompleteSlide('H08');
      onUnlockBadge('badge_logic');
    } else {
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Belum tepat. Baca kembali bagian jika dan jika tidak, serta hitung jejak langkahnya.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
          Robot Bisa Memilih dan Mengulang
        </h1>
        <p className="text-base text-slate-700 mt-1">
          Program dapat memilih tindakan berdasarkan kondisi (<strong>If-Then-Else</strong>) dan mengulang perintah yang sama (<strong>Perulangan</strong>).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Part 1: If-Then-Else */}
        <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-4">
          <div>
            <h2 className="text-base sm:text-lg font-display font-bold text-slate-900">
              1. Percabangan (Jika – Maka)
            </h2>
            <p className="text-sm text-slate-700 mt-1 font-mono bg-white border border-slate-200 p-3 rounded-xl">
              JIKA ada halangan → BELOK. <br />
              JIKA TIDAK ada halangan → MAJU.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-around gap-4">
            <RobotCharacter mood={obstacleAction === 'belok' ? 'happy' : 'thinking'} direction="RIGHT" size={70} />
            <div className="text-center">
              <div className="px-3 py-2 rounded-lg bg-amber-100 border border-amber-300 text-xs font-bold text-amber-900">
                Ada Halangan di Depan!
              </div>
              <div className="text-xs text-slate-500 mt-1">Apa tindakan robot?</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setObstacleAction('belok');
                checkAnswers('belok', repeatCount);
              }}
              className={`min-h-[48px] px-4 py-2.5 rounded-xl font-bold text-sm border cursor-pointer ${
                obstacleAction === 'belok'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
              }`}
            >
              BELOK (Hindari)
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playHint();
                setObstacleAction('maju');
                checkAnswers('maju', repeatCount);
              }}
              className={`min-h-[48px] px-4 py-2.5 rounded-xl font-bold text-sm border cursor-pointer ${
                obstacleAction === 'maju'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
              }`}
            >
              TERUS MAJU
            </button>
          </div>
        </div>

        {/* Part 2: Looping */}
        <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-4">
          <div>
            <h2 className="text-base sm:text-lg font-display font-bold text-slate-900">
              2. Perulangan (Looping)
            </h2>
            <p className="text-sm text-slate-700 mt-1 font-mono bg-white border border-slate-200 p-3 rounded-xl">
              ULANGI 3 KALI: maju satu langkah.
            </p>
          </div>

          {/* 3 footprints visualizer */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="grid grid-cols-4 gap-2 items-center">
              <div className="flex justify-center">
                <RobotCharacter mood={repeatCount === 3 ? 'happy' : 'idle'} direction="RIGHT" size={50} />
              </div>
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`h-12 rounded-lg border flex flex-col items-center justify-center text-xs font-bold transition-colors ${
                    repeatCount && step <= repeatCount
                      ? 'bg-blue-600 text-white border-blue-700'
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                  }`}
                >
                  <span>Langkah {step}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600 text-center">
              Berapa kali perintah “maju satu langkah” harus diulang agar robot melewati 3 kotak?
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[2, 3].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setRepeatCount(num);
                  checkAnswers(obstacleAction, num);
                }}
                className={`min-h-[48px] px-4 py-2.5 rounded-xl font-bold text-sm border cursor-pointer ${
                  repeatCount === num
                    ? num === 3
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Ulangi {num} kali
              </button>
            ))}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border flex items-center gap-3 text-sm font-semibold ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}
          role="status"
        >
          {feedback.ok ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}
    </div>
  );
};
