import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutGrid,
  Music,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  BADGES,
  GamificationState,
  getNextSlideId,
  getPrevSlideId,
  SLIDES,
  SlideId,
  SlideMeta,
} from '../types/storyline';

interface StorylineShellProps {
  currentSlide: SlideMeta;
  gamification: GamificationState;
  sfxEnabled: boolean;
  bgmEnabled: boolean;
  isSpeaking: boolean;
  onNavigate: (slideId: SlideId) => void;
  onToggleSfx: () => void;
  onToggleBgm: () => void;
  onPlayNarration: () => void;
  onStopNarration: () => void;
  onRetrySlide?: () => void;
  onResetAll: () => void;
  floatingReward: { text: string; key: number } | null;
  children: React.ReactNode;
}

export const StorylineShell: React.FC<StorylineShellProps> = ({
  currentSlide,
  gamification,
  sfxEnabled,
  bgmEnabled,
  isSpeaking,
  onNavigate,
  onToggleSfx,
  onToggleBgm,
  onPlayNarration,
  onStopNarration,
  onRetrySlide,
  onResetAll,
  floatingReward,
  children,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [badgesOpen, setBadgesOpen] = useState(false);

  const prevSlideId = getPrevSlideId(currentSlide.id);
  const nextSlideId = getNextSlideId(currentSlide.id);
  const progressPercent = Math.round((currentSlide.order / SLIDES.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* Top 3-Zone Header Bar */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8 shrink-0">
        {/* Zone 1: Single wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('H01')}
          className="text-base sm:text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-600 transition-colors cursor-pointer"
        >
          Petualangan Koding
        </button>

        {/* Zone 2: Clean single-line section links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onNavigate('H02')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentSlide.id === 'H02' ? 'text-blue-600 font-semibold underline underline-offset-4' : ''
            }`}
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => onNavigate('H05')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              ['H05', 'H06', 'H07', 'H08'].includes(currentSlide.id)
                ? 'text-blue-600 font-semibold underline underline-offset-4'
                : ''
            }`}
          >
            Materi
          </button>
          <button
            type="button"
            onClick={() => onNavigate('H09')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              ['H09', 'H10'].includes(currentSlide.id)
                ? 'text-blue-600 font-semibold underline underline-offset-4'
                : ''
            }`}
          >
            Praktik
          </button>
          <button
            type="button"
            onClick={() => onNavigate('H12')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              ['H12', 'H13', 'H14'].includes(currentSlide.id)
                ? 'text-blue-600 font-semibold underline underline-offset-4'
                : ''
            }`}
          >
            Kuis
          </button>
          <button
            type="button"
            onClick={() => onNavigate('H15')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              ['H15', 'H16'].includes(currentSlide.id)
                ? 'text-blue-600 font-semibold underline underline-offset-4'
                : ''
            }`}
          >
            Refleksi
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Daftar Slide</span>
          </button>
        </div>
      </header>

      {/* Main Responsive Storyline Player Frame */}
      <main className="flex-1 flex flex-col max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 gap-3">
        {/* Storyline Player Toolbar (Gamification, Narration, Progress) */}
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Left: Slide identity & unboxed metadata */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 min-w-0">
            <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
              {currentSlide.id}
            </span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-slate-900 truncate">{currentSlide.title}</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-slate-500 whitespace-nowrap">
              {currentSlide.durationLabel}
            </span>
          </div>

          {/* Right: Audio controls & Gamification button */}
          <div className="flex items-center gap-2 flex-wrap">
            {currentSlide.narrationText && (
              <button
                type="button"
                onClick={isSpeaking ? onStopNarration : onPlayNarration}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[36px] ${
                  isSpeaking
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
                aria-label={isSpeaking ? 'Hentikan narasi suara' : 'Putar narasi suara'}
              >
                <Volume2 className="w-4 h-4" />
                <span>{isSpeaking ? 'Hentikan Narasi' : 'Dengar Narasi'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleSfx}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[36px] ${
                sfxEnabled
                  ? 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  : 'bg-slate-100 text-slate-400 border-slate-200'
              }`}
              title="Aktif/nonaktifkan efek suara"
            >
              {sfxEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">Efek Suara</span>
            </button>

            <button
              type="button"
              onClick={onToggleBgm}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[36px] ${
                bgmEnabled
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
              title="Aktif/nonaktifkan musik latar lembut"
            >
              <Music className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{bgmEnabled ? 'Musik Nyala' : 'Musik Mati'}</span>
            </button>

            <button
              type="button"
              onClick={() => setBadgesOpen(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer min-h-[36px] tabular-nums"
            >
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
              <span>{gamification.stars} Bintang</span>
              <span aria-hidden="true">·</span>
              <span>{gamification.xp} XP</span>
              <span aria-hidden="true">·</span>
              <Award className="w-3.5 h-3.5 text-amber-700" />
              <span>{gamification.unlockedBadges.length}/{BADGES.length}</span>
            </button>
          </div>
        </div>

        {/* Slide Progress Bar */}
        <div className="bg-white border border-slate-200 rounded-lg px-4 py-2 flex items-center gap-3">
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap tabular-nums">
            Halaman {currentSlide.order} dari {SLIDES.length}
          </span>
          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-slate-700 tabular-nums whitespace-nowrap">
            {progressPercent}%
          </span>
        </div>

        {/* Floating Gamification Reward Notification */}
        {floatingReward && (
          <div
            key={floatingReward.key}
            className="bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-md flex items-center justify-center gap-2 text-sm font-semibold animate-bounce"
            role="status"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{floatingReward.text}</span>
          </div>
        )}

        {/* Active Slide Stage */}
        <section
          className="flex-1 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col justify-between shadow-xs"
          aria-live="polite"
        >
          {children}
        </section>

        {/* Bottom Storyline Navigation Bar (Large IFP-ready buttons) */}
        <footer className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {currentSlide.id !== 'H02' && (
              <button
                type="button"
                onClick={() => onNavigate('H02')}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Menu</span>
              </button>
            )}

            {prevSlideId && (
              <button
                type="button"
                onClick={() => onNavigate(prevSlideId)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Kembali ({prevSlideId})</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {currentSlide.hasRetry && onRetrySlide && (
              <button
                type="button"
                onClick={onRetrySlide}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Coba Lagi</span>
              </button>
            )}

            {nextSlideId && currentSlide.id !== 'H01' && (
              <button
                type="button"
                onClick={() => onNavigate(nextSlideId)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
              >
                <span>Lanjut ({nextSlideId})</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}

            {currentSlide.id !== 'H16' && ['H12', 'H13', 'H14', 'H15'].includes(currentSlide.id) && (
              <button
                type="button"
                onClick={() => onNavigate('H16')}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                Selesai (H16)
              </button>
            )}
          </div>
        </footer>
      </main>

      {/* Slide Index Drawer Modal */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-xl flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-display font-bold text-slate-900">Daftar Halaman (H01–H16)</h2>
                <p className="text-xs text-slate-500">Pilih halaman untuk langsung berpindah</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                aria-label="Tutup daftar slide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {SLIDES.map((s) => {
                const isActive = s.id === currentSlide.id;
                const isDone = gamification.completedSlides.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      onNavigate(s.id);
                      setDrawerOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 border-blue-300 text-blue-950'
                        : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-slate-500">
                        {s.id} · {s.section}
                      </div>
                      <div className="text-sm font-semibold truncate">{s.title}</div>
                    </div>
                    <div className="shrink-0 flex items-center gap-2 text-xs">
                      {isDone && (
                        <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          Selesai
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                SDN Pakukerto II Sukorejo · KKA Kelas VI
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setDrawerOpen(false);
                }}
                className="px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 cursor-pointer"
              >
                Reset Progres
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Badges & Gamification Modal */}
      {badgesOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-amber-600" />
                <h2 className="text-lg font-display font-bold text-slate-900">
                  Pencapaian & Lencana Petualangan
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setBadgesOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                aria-label="Tutup jendela lencana"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-3 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
                <div>
                  <div className="text-xs text-slate-500">Total XP</div>
                  <div className="text-2xl font-display font-bold text-slate-900 tabular-nums">
                    {gamification.xp}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Bintang Misi</div>
                  <div className="text-2xl font-display font-bold text-amber-600 tabular-nums">
                    {gamification.stars}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Halaman Selesai</div>
                  <div className="text-2xl font-display font-bold text-emerald-700 tabular-nums">
                    {gamification.completedSlides.length}/{SLIDES.length}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BADGES.map((badge) => {
                  const unlocked = gamification.unlockedBadges.includes(badge.id);
                  return (
                    <button
                      key={badge.id}
                      type="button"
                      onClick={() => {
                        onNavigate(badge.slideId);
                        setBadgesOpen(false);
                      }}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 ${
                        unlocked
                          ? 'bg-amber-50/70 border-amber-300'
                          : 'bg-slate-50 border-slate-200 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                          unlocked ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          <span className="truncate">{badge.title}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          {badge.description}
                        </p>
                        <div className="text-xs font-semibold mt-1.5 text-slate-700">
                          {unlocked ? `Terbuka · +${badge.xpReward} XP` : `Buka di ${badge.slideId} · +${badge.xpReward} XP`}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
