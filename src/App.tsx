import { useCallback, useEffect, useState } from 'react';
import {
  BADGES,
  GamificationState,
  getSlideById,
  QuizResults,
  ReflectionAnswers,
  SlideId,
} from './types/storyline';
import { soundEngine, speakNarration, stopNarration } from './utils/audio';
import { StorylineShell } from './components/StorylineShell';
import {
  SlideH01Cover,
  SlideH02Menu,
  SlideH03Panduan,
  SlideH04Tujuan,
} from './components/slides/IntroSlides';
import {
  SlideH05Algoritma,
  SlideH06Flowchart,
  SlideH07Pseudocode,
  SlideH08KondisiUlang,
} from './components/slides/MaterialSlides';
import {
  SlideH09Praktik,
  SlideH10Debugging,
  SlideH11Rangkuman,
} from './components/slides/PracticeSlides';
import {
  SlideH12Kuis1,
  SlideH13Kuis2,
  SlideH14Kuis3,
  SlideH15Refleksi,
  SlideH16Selesai,
} from './components/slides/QuizAndClosingSlides';

const STORAGE_KEY = 'petualangan_koding_kka_v1';

const INITIAL_STATE: GamificationState = {
  xp: 0,
  stars: 0,
  completedSlides: [],
  unlockedBadges: [],
  quizResults: {
    H12: null,
    H13: null,
    H14: null,
  },
  reflection: {
    halBaru: '',
    palingMudah: '',
    masihSulit: '',
    caraPerbaiki: '',
    modeLisan: false,
  },
};

export default function App() {
  const [currentSlideId, setCurrentSlideId] = useState<SlideId>('H01');
  const [retrySignal, setRetrySignal] = useState(0);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [bgmEnabled, setBgmEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [floatingReward, setFloatingReward] = useState<{ text: string; key: number } | null>(null);

  const [gamification, setGamification] = useState<GamificationState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage read error
    }
    return INITIAL_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gamification));
    } catch {
      // Ignore storage write error
    }
  }, [gamification]);

  useEffect(() => {
    return () => {
      stopNarration();
      soundEngine.toggleBgm(false);
    };
  }, []);

  const currentSlide = getSlideById(currentSlideId);

  const showReward = useCallback((text: string) => {
    setFloatingReward({ text, key: Date.now() });
    setTimeout(() => {
      setFloatingReward((prev) => (prev && prev.text === text ? null : prev));
    }, 3200);
  }, []);

  const handleNavigate = useCallback((nextId: SlideId) => {
    stopNarration();
    setIsSpeaking(false);
    soundEngine.playClick();
    setCurrentSlideId(nextId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCompleteSlide = useCallback((slideId: SlideId) => {
    setGamification((prev) => {
      if (prev.completedSlides.includes(slideId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 10,
        stars: prev.stars + 1,
        completedSlides: [...prev.completedSlides, slideId],
      };
    });
  }, []);

  const handleUnlockBadge = useCallback(
    (badgeId: string) => {
      const badge = BADGES.find((b) => b.id === badgeId);
      if (!badge) return;

      setGamification((prev) => {
        if (prev.unlockedBadges.includes(badgeId)) return prev;
        soundEngine.playBadge();
        showReward(`Lencana Terbuka: ${badge.title} (+${badge.xpReward} XP)`);
        return {
          ...prev,
          xp: prev.xp + badge.xpReward,
          stars: prev.stars + 1,
          unlockedBadges: [...prev.unlockedBadges, badgeId],
        };
      });
    },
    [showReward]
  );

  const handleRecordQuiz = useCallback(
    (quizKey: keyof QuizResults, isCorrect: boolean) => {
      setGamification((prev) => {
        const alreadyCorrect = prev.quizResults[quizKey] === true;
        const nextResults = {
          ...prev.quizResults,
          [quizKey]: alreadyCorrect ? true : isCorrect,
        };
        if (isCorrect && !alreadyCorrect) {
          showReward(`Jawaban Kuis ${quizKey} Tepat! (+15 XP)`);
          return {
            ...prev,
            xp: prev.xp + 15,
            stars: prev.stars + 1,
            quizResults: nextResults,
          };
        }
        return {
          ...prev,
          quizResults: nextResults,
        };
      });
    },
    [showReward]
  );

  const handleSaveReflection = useCallback((reflection: ReflectionAnswers) => {
    setGamification((prev) => ({
      ...prev,
      reflection,
    }));
  }, []);

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    soundEngine.setSfxEnabled(next);
    if (next) soundEngine.playClick();
  };

  const handleToggleBgm = () => {
    const next = !bgmEnabled;
    setBgmEnabled(next);
    soundEngine.toggleBgm(next);
  };

  const handlePlayNarration = () => {
    if (!currentSlide.narrationText) return;
    setIsSpeaking(true);
    const started = speakNarration(currentSlide.narrationText, () => {
      setIsSpeaking(false);
    });
    if (!started) {
      setIsSpeaking(false);
    }
  };

  const handleStopNarration = () => {
    stopNarration();
    setIsSpeaking(false);
  };

  const handleRetrySlide = () => {
    soundEngine.playClick();
    setRetrySignal((n) => n + 1);
  };

  const handleResetAll = () => {
    stopNarration();
    setIsSpeaking(false);
    setGamification(INITIAL_STATE);
    localStorage.removeItem(STORAGE_KEY);
    setCurrentSlideId('H01');
    setRetrySignal((n) => n + 1);
  };

  const renderSlide = () => {
    switch (currentSlideId) {
      case 'H01':
        return (
          <SlideH01Cover
            gamification={gamification}
            onNavigate={handleNavigate}
            onCompleteSlide={handleCompleteSlide}
            onPlayNarration={handlePlayNarration}
          />
        );
      case 'H02':
        return (
          <SlideH02Menu
            gamification={gamification}
            onNavigate={handleNavigate}
            onCompleteSlide={handleCompleteSlide}
            onPlayNarration={handlePlayNarration}
          />
        );
      case 'H03':
        return (
          <SlideH03Panduan
            gamification={gamification}
            onNavigate={handleNavigate}
            onCompleteSlide={handleCompleteSlide}
            onPlayNarration={handlePlayNarration}
          />
        );
      case 'H04':
        return (
          <SlideH04Tujuan
            gamification={gamification}
            onNavigate={handleNavigate}
            onCompleteSlide={handleCompleteSlide}
            onPlayNarration={handlePlayNarration}
          />
        );
      case 'H05':
        return (
          <SlideH05Algoritma
            retrySignal={retrySignal}
            onUnlockBadge={handleUnlockBadge}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H06':
        return (
          <SlideH06Flowchart
            retrySignal={retrySignal}
            onUnlockBadge={handleUnlockBadge}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H07':
        return (
          <SlideH07Pseudocode
            retrySignal={retrySignal}
            onUnlockBadge={handleUnlockBadge}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H08':
        return (
          <SlideH08KondisiUlang
            retrySignal={retrySignal}
            onUnlockBadge={handleUnlockBadge}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H09':
        return (
          <SlideH09Praktik
            retrySignal={retrySignal}
            onUnlockBadge={handleUnlockBadge}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H10':
        return (
          <SlideH10Debugging
            retrySignal={retrySignal}
            onUnlockBadge={handleUnlockBadge}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H11':
        return (
          <SlideH11Rangkuman
            onCompleteSlide={handleCompleteSlide}
            onNavigate={handleNavigate}
          />
        );
      case 'H12':
        return (
          <SlideH12Kuis1
            retrySignal={retrySignal}
            gamification={gamification}
            onNavigate={handleNavigate}
            onRecordQuiz={handleRecordQuiz}
            onUnlockBadge={handleUnlockBadge}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H13':
        return (
          <SlideH13Kuis2
            retrySignal={retrySignal}
            gamification={gamification}
            onNavigate={handleNavigate}
            onRecordQuiz={handleRecordQuiz}
            onUnlockBadge={handleUnlockBadge}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H14':
        return (
          <SlideH14Kuis3
            retrySignal={retrySignal}
            gamification={gamification}
            onNavigate={handleNavigate}
            onRecordQuiz={handleRecordQuiz}
            onUnlockBadge={handleUnlockBadge}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H15':
        return (
          <SlideH15Refleksi
            gamification={gamification}
            onSaveReflection={handleSaveReflection}
            onCompleteSlide={handleCompleteSlide}
          />
        );
      case 'H16':
        return (
          <SlideH16Selesai
            gamification={gamification}
            onNavigate={handleNavigate}
            onCompleteSlide={handleCompleteSlide}
          />
        );
    }
  };

  return (
    <StorylineShell
      currentSlide={currentSlide}
      gamification={gamification}
      sfxEnabled={sfxEnabled}
      bgmEnabled={bgmEnabled}
      isSpeaking={isSpeaking}
      onNavigate={handleNavigate}
      onToggleSfx={handleToggleSfx}
      onToggleBgm={handleToggleBgm}
      onPlayNarration={handlePlayNarration}
      onStopNarration={handleStopNarration}
      onRetrySlide={currentSlide.hasRetry ? handleRetrySlide : undefined}
      onResetAll={handleResetAll}
      floatingReward={floatingReward}
    >
      {renderSlide()}
    </StorylineShell>
  );
}
