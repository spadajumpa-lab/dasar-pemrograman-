import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Bug,
  CheckCircle2,
  CornerUpLeft,
  CornerUpRight,
  Flag,
  GitBranch,
  Layers,
  Play,
  Plus,
  Repeat,
  RotateCcw,
  Star,
  Trash2,
  Wrench,
} from 'lucide-react';
import { SlideId } from '../../types/storyline';
import { Direction, RobotMood } from '../RobotGraphics';
import { GridCoord, MazeConfig, MazeSimulator } from '../MazeSimulator';
import { soundEngine } from '../../utils/audio';

interface PracticeProps {
  retrySignal: number;
  onUnlockBadge: (badgeId: string) => void;
  onCompleteSlide: (id: SlideId) => void;
}

/* ---------------- SHARED HELPER FOR ROBOT MOVEMENT ---------------- */
function turnLeft(dir: Direction): Direction {
  switch (dir) {
    case 'UP':
      return 'LEFT';
    case 'LEFT':
      return 'DOWN';
    case 'DOWN':
      return 'RIGHT';
    case 'RIGHT':
      return 'UP';
  }
}

function turnRight(dir: Direction): Direction {
  switch (dir) {
    case 'UP':
      return 'RIGHT';
    case 'RIGHT':
      return 'DOWN';
    case 'DOWN':
      return 'LEFT';
    case 'LEFT':
      return 'UP';
  }
}

function stepForward(pos: GridCoord, dir: Direction): GridCoord {
  switch (dir) {
    case 'UP':
      return { x: pos.x, y: pos.y - 1 };
    case 'RIGHT':
      return { x: pos.x + 1, y: pos.y };
    case 'DOWN':
      return { x: pos.x, y: pos.y + 1 };
    case 'LEFT':
      return { x: pos.x - 1, y: pos.y };
  }
}

function isBlocked(pos: GridCoord, config: MazeConfig): boolean {
  if (pos.x < 0 || pos.y < 0 || pos.x >= config.cols || pos.y >= config.rows) {
    return true;
  }
  return config.obstacles.some((o) => o.x === pos.x && o.y === pos.y);
}

/* ---------------- H09: PRAKTIK BLOK KODE ---------------- */
type BlockType =
  | 'MULAI'
  | 'MAJU'
  | 'BELOK KIRI'
  | 'BELOK KANAN'
  | 'JIKA ADA HALANGAN'
  | 'JIKA TIDAK'
  | 'ULANGI 2 KALI'
  | 'AMBIL BINTANG'
  | 'SELESAI';

interface BlockDef {
  type: BlockType;
  shapeLabel: string;
  style: string;
  icon: React.ReactNode;
}

const BLOCK_BANK: BlockDef[] = [
  {
    type: 'MULAI',
    shapeLabel: 'Awal',
    style: 'bg-emerald-50 border-emerald-400 text-emerald-950 rounded-full',
    icon: <Flag className="w-4 h-4 text-emerald-700" />,
  },
  {
    type: 'MAJU',
    shapeLabel: 'Gerak',
    style: 'bg-blue-50 border-blue-400 text-blue-950 rounded-xl',
    icon: <ArrowUp className="w-4 h-4 text-blue-700" />,
  },
  {
    type: 'BELOK KIRI',
    shapeLabel: 'Arah',
    style: 'bg-sky-50 border-sky-400 text-sky-950 rounded-xl',
    icon: <CornerUpLeft className="w-4 h-4 text-sky-700" />,
  },
  {
    type: 'BELOK KANAN',
    shapeLabel: 'Arah',
    style: 'bg-sky-50 border-sky-400 text-sky-950 rounded-xl',
    icon: <CornerUpRight className="w-4 h-4 text-sky-700" />,
  },
  {
    type: 'JIKA ADA HALANGAN',
    shapeLabel: 'Kondisi',
    style: 'bg-amber-50 border-amber-400 text-amber-950 rounded-lg',
    icon: <GitBranch className="w-4 h-4 text-amber-700" />,
  },
  {
    type: 'JIKA TIDAK',
    shapeLabel: 'Kondisi',
    style: 'bg-amber-50 border-amber-400 text-amber-950 rounded-lg',
    icon: <GitBranch className="w-4 h-4 text-amber-700" />,
  },
  {
    type: 'ULANGI 2 KALI',
    shapeLabel: 'Ulang',
    style: 'bg-violet-50 border-violet-400 text-violet-950 rounded-xl',
    icon: <Repeat className="w-4 h-4 text-violet-700" />,
  },
  {
    type: 'AMBIL BINTANG',
    shapeLabel: 'Aksi',
    style: 'bg-yellow-50 border-yellow-500 text-yellow-950 rounded-xl',
    icon: <Star className="w-4 h-4 text-yellow-600" />,
  },
  {
    type: 'SELESAI',
    shapeLabel: 'Akhir',
    style: 'bg-slate-100 border-slate-400 text-slate-900 rounded-full',
    icon: <Flag className="w-4 h-4 text-slate-700" />,
  },
];

interface WorkspaceBlock {
  uid: string;
  type: BlockType;
}

const H09_MAZE: MazeConfig = {
  cols: 4,
  rows: 3,
  start: { x: 0, y: 0 },
  startDir: 'RIGHT',
  goal: { x: 1, y: 2 },
  obstacles: [
    { x: 2, y: 0 },
    { x: 0, y: 2 },
  ],
};

export const SlideH09Praktik: React.FC<PracticeProps> = ({
  retrySignal,
  onUnlockBadge,
  onCompleteSlide,
}) => {
  const [program, setProgram] = useState<WorkspaceBlock[]>([]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [robotPos, setRobotPos] = useState<GridCoord>(H09_MAZE.start);
  const [robotDir, setRobotDir] = useState<Direction>(H09_MAZE.startDir);
  const [robotMood, setRobotMood] = useState<RobotMood>('idle');
  const [trail, setTrail] = useState<GridCoord[]>([H09_MAZE.start]);
  const [goalCollected, setGoalCollected] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [activeExecIdx, setActiveExecIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [explainedBlock, setExplainedBlock] = useState<string>('');

  const resetAll = () => {
    setProgram([]);
    setSelectedIdx(null);
    setRobotPos(H09_MAZE.start);
    setRobotDir(H09_MAZE.startDir);
    setRobotMood('idle');
    setTrail([H09_MAZE.start]);
    setGoalCollected(false);
    setIsRunning(false);
    setActiveExecIdx(null);
    setFeedback(null);
  };

  useEffect(() => {
    resetAll();
  }, [retrySignal]);

  const addBlock = (type: BlockType) => {
    if (isRunning) return;
    soundEngine.playClick();
    const newItem: WorkspaceBlock = {
      uid: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
    };
    const next = [...program, newItem];
    setProgram(next);
    setSelectedIdx(next.length - 1);
    setFeedback(null);
  };

  const removeSelected = () => {
    if (isRunning || selectedIdx === null) return;
    soundEngine.playClick();
    const next = program.filter((_, idx) => idx !== selectedIdx);
    setProgram(next);
    setSelectedIdx(next.length > 0 ? Math.min(selectedIdx, next.length - 1) : null);
  };

  const moveSelected = (delta: -1 | 1) => {
    if (isRunning || selectedIdx === null) return;
    const target = selectedIdx + delta;
    if (target < 0 || target >= program.length) return;
    soundEngine.playClick();
    const copy = [...program];
    [copy[selectedIdx], copy[target]] = [copy[target], copy[selectedIdx]];
    setProgram(copy);
    setSelectedIdx(target);
  };

  const loadExampleHint = () => {
    if (isRunning) return;
    soundEngine.playClick();
    const example: BlockType[] = [
      'MULAI',
      'MAJU',
      'JIKA ADA HALANGAN',
      'BELOK KANAN',
      'ULANGI 2 KALI',
      'MAJU',
      'AMBIL BINTANG',
      'SELESAI',
    ];
    setProgram(
      example.map((type, idx) => ({
        uid: `hint-${idx}-${Date.now()}`,
        type,
      }))
    );
    setSelectedIdx(0);
    setFeedback(null);
  };

  const runProgram = async () => {
    if (isRunning || program.length === 0) return;
    setIsRunning(true);
    setFeedback(null);
    setRobotPos(H09_MAZE.start);
    setRobotDir(H09_MAZE.startDir);
    setRobotMood('idle');
    setTrail([H09_MAZE.start]);
    setGoalCollected(false);

    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    if (program[0]?.type !== 'MULAI') {
      soundEngine.playHint();
      setRobotMood('oops');
      setFeedback({
        ok: false,
        text: 'Belum berhasil. Program harus diawali dengan blok MULAI. Periksa urutan dan coba lagi.',
      });
      setIsRunning(false);
      return;
    }

    let pos = { ...H09_MAZE.start };
    let dir: Direction = H09_MAZE.startDir;
    const pathTrail = [{ ...pos }];
    let collected = false;
    let crashed = false;
    let lastConditionResult: boolean | null = null;

    const executeSingleAction = async (cmd: BlockType): Promise<boolean> => {
      if (cmd === 'MAJU') {
        const nextPos = stepForward(pos, dir);
        if (isBlocked(nextPos, H09_MAZE)) {
          return false;
        }
        pos = nextPos;
        pathTrail.push({ ...pos });
        setRobotPos({ ...pos });
        setTrail([...pathTrail]);
        soundEngine.playStep();
        return true;
      }
      if (cmd === 'BELOK KIRI') {
        dir = turnLeft(dir);
        setRobotDir(dir);
        soundEngine.playStep();
        return true;
      }
      if (cmd === 'BELOK KANAN') {
        dir = turnRight(dir);
        setRobotDir(dir);
        soundEngine.playStep();
        return true;
      }
      if (cmd === 'AMBIL BINTANG') {
        if (pos.x === H09_MAZE.goal.x && pos.y === H09_MAZE.goal.y) {
          collected = true;
          setGoalCollected(true);
          soundEngine.playSuccess();
        }
        return true;
      }
      return true;
    };

    let i = 0;
    while (i < program.length) {
      setActiveExecIdx(i);
      const current = program[i].type;
      await wait(450);

      if (current === 'MULAI') {
        i += 1;
        continue;
      }

      if (current === 'SELESAI') {
        break;
      }

      if (current === 'JIKA ADA HALANGAN') {
        const ahead = stepForward(pos, dir);
        const blocked = isBlocked(ahead, H09_MAZE);
        lastConditionResult = blocked;
        if (blocked && i + 1 < program.length) {
          i += 1;
          setActiveExecIdx(i);
          await wait(350);
          const ok = await executeSingleAction(program[i].type);
          if (!ok) {
            crashed = true;
            break;
          }
        } else {
          // Skip the 'then' action block if not blocked
          i += 1;
        }
        i += 1;
        continue;
      }

      if (current === 'JIKA TIDAK') {
        if (lastConditionResult === false && i + 1 < program.length) {
          i += 1;
          setActiveExecIdx(i);
          await wait(350);
          const ok = await executeSingleAction(program[i].type);
          if (!ok) {
            crashed = true;
            break;
          }
        } else {
          // Skip the 'else' action block if condition was true
          i += 1;
        }
        i += 1;
        continue;
      }

      if (current === 'ULANGI 2 KALI') {
        if (i + 1 < program.length) {
          const nextCmd = program[i + 1].type;
          setActiveExecIdx(i + 1);
          for (let r = 0; r < 2; r++) {
            await wait(380);
            const ok = await executeSingleAction(nextCmd);
            if (!ok) {
              crashed = true;
              break;
            }
          }
          if (crashed) break;
          i += 2;
          continue;
        }
      }

      const ok = await executeSingleAction(current);
      if (!ok) {
        crashed = true;
        break;
      }
      i += 1;
    }

    setActiveExecIdx(null);
    setIsRunning(false);

    const reachedGoal = pos.x === H09_MAZE.goal.x && pos.y === H09_MAZE.goal.y;
    const endedWithSelesai = program[program.length - 1]?.type === 'SELESAI';

    if (!crashed && (collected || reachedGoal) && endedWithSelesai) {
      setGoalCollected(true);
      setRobotMood('celebrate');
      soundEngine.playSuccess();
      setFeedback({
        ok: true,
        text: 'Hebat! Robot sampai di tujuan.',
      });
      onCompleteSlide('H09');
      onUnlockBadge('badge_builder');
    } else if (!crashed && (collected || reachedGoal) && !endedWithSelesai) {
      setRobotMood('thinking');
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Robot sudah dekat tujuan! Jangan lupa tambahkan blok AMBIL BINTANG dan SELESAI di akhir.',
      });
    } else {
      setRobotMood('oops');
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Belum berhasil. Periksa urutan dan arah perintah, lalu coba lagi.',
      });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Praktik Blok Kode: Bantu Robot Mengambil Bintang!
          </h1>
          <p className="text-sm sm:text-base text-slate-700 mt-1">
            Susun perintah sesuai jalan. Gunakan urutan, pilihan jika ada halangan, dan perulangan jika langkahnya sama.
          </p>
        </div>
        <button
          type="button"
          onClick={loadExampleHint}
          className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Muat Contoh Susunan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Block Bank & Program Workspace */}
        <div className="lg:col-span-7 space-y-4">
          {/* Bank Blok */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-600">
              Bank Blok Kode (Klik atau Seret ke Area Susunan)
            </div>
            <div className="flex flex-wrap gap-2">
              {BLOCK_BANK.map((block) => (
                <button
                  key={block.type}
                  type="button"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', block.type)}
                  onClick={() => addBlock(block.type)}
                  disabled={isRunning}
                  className={`min-h-[44px] px-3 py-2 border font-mono text-xs font-bold inline-flex items-center gap-2 transition-transform active:scale-95 cursor-pointer ${block.style}`}
                >
                  {block.icon}
                  <span>{block.type}</span>
                  <Plus className="w-3.5 h-3.5 opacity-60" />
                </button>
              ))}
            </div>
          </div>

          {/* Workspace */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const dropped = e.dataTransfer.getData('text/plain') as BlockType;
              if (BLOCK_BANK.some((b) => b.type === dropped)) {
                addBlock(dropped);
              }
            }}
            className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-600">
                Area Susunan Kode ({program.length} blok)
              </span>

              {/* IFP Control Buttons: Hapus, Naik, Turun, Reset */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => moveSelected(-1)}
                  disabled={selectedIdx === null || selectedIdx === 0 || isRunning}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>Naik</span>
                </button>
                <button
                  type="button"
                  onClick={() => moveSelected(1)}
                  disabled={selectedIdx === null || selectedIdx >= program.length - 1 || isRunning}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>Turun</span>
                </button>
                <button
                  type="button"
                  onClick={removeSelected}
                  disabled={selectedIdx === null || isRunning}
                  className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 disabled:opacity-40 text-rose-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
                <button
                  type="button"
                  onClick={resetAll}
                  disabled={isRunning}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {program.length === 0 ? (
              <div className="h-36 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-sm text-slate-400 text-center px-4">
                Klik atau seret blok kode dari bank di atas untuk mulai menyusun program robot.
              </div>
            ) : (
              <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                {program.map((item, idx) => {
                  const def = BLOCK_BANK.find((b) => b.type === item.type)!;
                  const isSel = selectedIdx === idx;
                  const isExec = activeExecIdx === idx;
                  return (
                    <button
                      key={item.uid}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedIdx(idx);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        isExec
                          ? 'ring-2 ring-blue-600 bg-blue-50 border-blue-500'
                          : isSel
                          ? 'ring-2 ring-slate-900 bg-slate-50 border-slate-400'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono text-slate-400 w-5 tabular-nums">
                          {idx + 1}.
                        </span>
                        {def.icon}
                        <span className="font-mono text-xs sm:text-sm font-bold text-slate-900">
                          {item.type}
                        </span>
                      </div>
                      <span className="text-[11px] font-medium text-slate-500">{def.shapeLabel}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={runProgram}
              disabled={program.length === 0 || isRunning}
              className="w-full min-h-[50px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>{isRunning ? 'Menjalankan Robot...' : 'Jalankan Program'}</span>
            </button>
          </div>

          {feedback && (
            <div
              className={`p-4 rounded-xl border flex items-center gap-3 text-sm font-semibold ${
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

        {/* Right: Maze & Student Explanation */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center">
            <MazeSimulator
              config={H09_MAZE}
              robotPos={robotPos}
              robotDir={robotDir}
              robotMood={robotMood}
              goalCollected={goalCollected}
              visitedTrail={trail}
            />
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
            <label
              htmlFor="h09-explain"
              className="block text-xs font-bold uppercase tracking-wide text-slate-700"
            >
              Ceritakan / Jelaskan 1 Blok yang Kamu Gunakan (Lisan atau Tulis)
            </label>
            <input
              id="h09-explain"
              type="text"
              value={explainedBlock}
              onChange={(e) => setExplainedBlock(e.target.value)}
              placeholder="Contoh: ULANGI 2 KALI supaya robot maju dua kotak..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- H10: DEBUGGING ---------------- */
const H10_MAZE: MazeConfig = {
  cols: 3,
  rows: 3,
  start: { x: 1, y: 2 },
  startDir: 'UP',
  goal: { x: 0, y: 1 },
  obstacles: [{ x: 2, y: 1 }],
};

export const SlideH10Debugging: React.FC<PracticeProps> = ({
  retrySignal,
  onUnlockBadge,
  onCompleteSlide,
}) => {
  const [turnCmd, setTurnCmd] = useState<'BELOK KANAN' | 'BELOK KIRI'>('BELOK KANAN');
  const [editingBug, setEditingBug] = useState(false);
  const [robotPos, setRobotPos] = useState<GridCoord>(H10_MAZE.start);
  const [robotDir, setRobotDir] = useState<Direction>(H10_MAZE.startDir);
  const [robotMood, setRobotMood] = useState<RobotMood>('idle');
  const [trail, setTrail] = useState<GridCoord[]>([H10_MAZE.start]);
  const [goalCollected, setGoalCollected] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const resetDebug = () => {
    setTurnCmd('BELOK KANAN');
    setEditingBug(false);
    setRobotPos(H10_MAZE.start);
    setRobotDir(H10_MAZE.startDir);
    setRobotMood('idle');
    setTrail([H10_MAZE.start]);
    setGoalCollected(false);
    setIsRunning(false);
    setFeedback(null);
  };

  useEffect(() => {
    resetDebug();
  }, [retrySignal]);

  const runDebugCode = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setFeedback(null);
    setRobotPos(H10_MAZE.start);
    setRobotDir(H10_MAZE.startDir);
    setRobotMood('idle');
    setTrail([H10_MAZE.start]);
    setGoalCollected(false);

    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    let pos = { ...H10_MAZE.start };
    let dir: Direction = H10_MAZE.startDir;
    const pathTrail = [{ ...pos }];

    // Step 1: MAJU -> (1, 1)
    await wait(450);
    pos = stepForward(pos, dir);
    pathTrail.push({ ...pos });
    setRobotPos({ ...pos });
    setTrail([...pathTrail]);
    soundEngine.playStep();

    // Step 2: Turn
    await wait(450);
    dir = turnCmd === 'BELOK KANAN' ? turnRight(dir) : turnLeft(dir);
    setRobotDir(dir);
    soundEngine.playStep();

    // Step 3: MAJU
    await wait(450);
    const nextPos = stepForward(pos, dir);
    if (isBlocked(nextPos, H10_MAZE)) {
      setRobotMood('oops');
      soundEngine.playHint();
      setFeedback({
        ok: false,
        text: 'Belum tepat! Robot menabrak halangan. Bandingkan arah pada peta dengan perintah.',
      });
      setIsRunning(false);
      return;
    }

    pos = nextPos;
    pathTrail.push({ ...pos });
    setRobotPos({ ...pos });
    setTrail([...pathTrail]);
    soundEngine.playStep();

    await wait(350);
    setIsRunning(false);

    if (pos.x === H10_MAZE.goal.x && pos.y === H10_MAZE.goal.y) {
      setGoalCollected(true);
      setRobotMood('celebrate');
      soundEngine.playSuccess();
      setFeedback({
        ok: true,
        text: 'Benar, kamu berhasil memperbaiki kode!',
      });
      onCompleteSlide('H10');
      onUnlockBadge('badge_debug');
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
          Debugging: Mencari dan Memperbaiki Kesalahan
        </h1>
        <p className="text-base text-slate-700 mt-1">
          <strong>Debugging</strong> adalah mencari dan memperbaiki kesalahan pada program. Periksa perintah yang membuat robot salah jalan!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Bug className="w-4 h-4 text-rose-600" />
              <span>Susunan Kode Saat Ini (Klik blok yang bertanda salah untuk mengubahnya):</span>
            </div>

            <div className="space-y-2">
              <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 font-mono text-sm font-bold text-slate-800">
                1. MULAI
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 font-mono text-sm font-bold text-slate-800">
                2. MAJU
              </div>

              {/* Suspect / Buggy Block */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setEditingBug(!editingBug);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 font-mono text-sm font-bold flex items-center justify-between cursor-pointer transition-colors ${
                  turnCmd === 'BELOK KANAN'
                    ? 'bg-rose-50 border-rose-400 text-rose-950'
                    : 'bg-emerald-50 border-emerald-400 text-emerald-950'
                }`}
              >
                <span>3. {turnCmd}</span>
                <span className="text-xs font-sans font-semibold inline-flex items-center gap-1">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>{turnCmd === 'BELOK KANAN' ? 'Salah! Klik untuk ganti' : 'Sudah diperbaiki'}</span>
                </span>
              </button>

              {editingBug && (
                <div className="p-3 rounded-xl bg-white border border-blue-300 space-y-2">
                  <div className="text-xs font-bold text-slate-700">
                    Pilih perintah pengganti untuk baris ke-3:
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setTurnCmd('BELOK KANAN');
                        setEditingBug(false);
                      }}
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 font-mono text-xs font-bold cursor-pointer hover:bg-slate-100"
                    >
                      BELOK KANAN
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playSuccess();
                        setTurnCmd('BELOK KIRI');
                        setEditingBug(false);
                      }}
                      className="px-3 py-2 rounded-lg border border-blue-400 bg-blue-50 text-blue-900 font-mono text-xs font-bold cursor-pointer hover:bg-blue-100"
                    >
                      BELOK KIRI
                    </button>
                  </div>
                </div>
              )}

              <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 font-mono text-sm font-bold text-slate-800">
                4. MAJU
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 font-mono text-sm font-bold text-slate-800">
                5. AMBIL BINTANG
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 font-mono text-sm font-bold text-slate-800">
                6. SELESAI
              </div>
            </div>

            <button
              type="button"
              onClick={runDebugCode}
              disabled={isRunning}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isRunning ? 'Menguji Kode...' : 'Jalankan & Uji Kode'}</span>
            </button>
          </div>

          {feedback && (
            <div
              className={`p-4 rounded-xl border flex items-center gap-3 text-sm font-semibold ${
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

        <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center">
          <MazeSimulator
            config={H10_MAZE}
            robotPos={robotPos}
            robotDir={robotDir}
            robotMood={robotMood}
            goalCollected={goalCollected}
            visitedTrail={trail}
          />
        </div>
      </div>
    </div>
  );
};

/* ---------------- H11: RANGKUMAN ---------------- */
export const SlideH11Rangkuman: React.FC<{
  onCompleteSlide: (id: SlideId) => void;
  onNavigate: (id: SlideId) => void;
}> = ({ onCompleteSlide, onNavigate }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const concepts = [
    {
      num: '1',
      title: 'Algoritma',
      meaning: 'Langkah-langkah untuk menyelesaikan pekerjaan.',
      example: 'Contoh: langkah menggosok gigi dari awal hingga selesai.',
    },
    {
      num: '2',
      title: 'Urutan (Sequence)',
      meaning: 'Melakukan perintah secara berurutan sesuai susunan.',
      example: 'Contoh: ambil sikat → beri pasta → sikat gigi.',
    },
    {
      num: '3',
      title: 'Percabangan (Branching)',
      meaning: 'Memilih tindakan berdasarkan kondisi tertentu.',
      example: 'Contoh: jika ada halangan belok; jika tidak ada maju.',
    },
    {
      num: '4',
      title: 'Perulangan (Looping)',
      meaning: 'Mengulang perintah yang sama beberapa kali.',
      example: 'Contoh: ulangi 3 kali maju satu langkah.',
    },
    {
      num: '5',
      title: 'Flowchart',
      meaning: 'Gambar alur yang menunjukkan langkah-langkah kegiatan.',
      example: 'Contoh: oval (mulai/selesai), belah ketupat (pilihan).',
    },
    {
      num: '6',
      title: 'Pseudocode',
      meaning: 'Tulisan perintah program dengan kalimat sederhana.',
      example: 'Contoh: MULAI → MAJU → BELOK KIRI → SELESAI.',
    },
    {
      num: '7',
      title: 'Debugging',
      meaning: 'Mencari dan memperbaiki kesalahan pada kode program.',
      example: 'Contoh: mengganti BELOK KANAN menjadi BELOK KIRI.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Apa yang Sudah Kita Pelajari?
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Peta ringkas tujuh konsep dasar pemrograman. Klik kartu konsep untuk melihat contohnya.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
          <Layers className="w-4 h-4" />
          <span>7 Konsep Utama</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {concepts.map((c, idx) => {
          const active = selectedIdx === idx;
          return (
            <button
              key={c.title}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedIdx(idx);
                onCompleteSlide('H11');
              }}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                active
                  ? 'bg-blue-50 border-blue-400 shadow-xs'
                  : 'bg-white border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="text-xs font-mono font-bold text-blue-700">Konsep {c.num}</div>
              <h2 className="text-base font-display font-bold text-slate-900 mt-0.5">{c.title}</h2>
              <p className="text-sm text-slate-700 mt-1">{c.meaning}</p>
              <p className="text-xs text-slate-500 mt-2 font-medium">{c.example}</p>
            </button>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm font-medium text-emerald-950">
          <strong>Diskusi Kelas:</strong> Coba sebutkan satu contoh penerapan konsep di atas dalam kegiatanmu sehari-hari!
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.playSuccess();
            onCompleteSlide('H11');
            onNavigate('H12');
          }}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer whitespace-nowrap"
        >
          Siap Uji Kuis (H12) →
        </button>
      </div>
    </div>
  );
};
