import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DATES,
  MOODS,
  THERAPISTS,
  createDefaultState,
} from './data/bloomwellData';
import { clearState, loadState, saveState } from './utils/storage';
import DesktopHeader from './components/layout/DesktopHeader';
import StatusBar from './components/layout/StatusBar';
import BottomNav from './components/layout/BottomNav';
import PetalConfetti from './components/feedback/PetalConfetti';
import Toast from './components/feedback/Toast';
import ModalSheet from './components/feedback/ModalSheet';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import TherapistsScreen from './screens/TherapistsScreen';
import BookingScreen from './screens/BookingScreen';
import JournalScreen from './screens/JournalScreen';
import ProfileModal from './components/modals/ProfileModal';
import AddQuestModal from './components/modals/AddQuestModal';
import EcoHabitsModal from './components/modals/EcoHabitsModal';
import BreathingModal from './components/modals/BreathingModal';
import WaitingRoomModal from './components/modals/WaitingRoomModal';
import LiveChatModal from './components/modals/LiveChatModal';
import TherapistDetailModal from './components/modals/TherapistDetailModal';
import TicketConfirmedModal from './components/modals/TicketConfirmedModal';

const PETAL_COLORS = ['#FFD6E0', '#FF8FAB', '#CBEAD3', '#E7DCFA', '#FFF2B2', '#A78BFA'];

export default function App() {
  const [state, setState] = useState(loadState);
  const [activeModal, setActiveModal] = useState(null);
  const [toast, setToast] = useState({ message: 'Saved with love!', visible: false });
  const [petals, setPetals] = useState([]);

  const viewportRef = useRef(null);
  const toastTimerRef = useRef(null);

  // Persist state to localStorage
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply dark mode class + theme-color meta tag
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.nightMode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.nightMode ? '#231C2E' : '#FFFDF7');
    }
  }, [state.nightMode]);

  // Apply fullscreen mode class on body
  useEffect(() => {
    document.body.classList.toggle('app-fullscreen', state.fullscreen);
    return () => {
      document.body.classList.remove('app-fullscreen');
    };
  }, [state.fullscreen]);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2500);
  }, []);

  const triggerPetalConfetti = useCallback(() => {
    const batchId = Date.now();
    const batch = Array.from({ length: 26 }, (_, i) => ({
      id: `${batchId}-${i}`,
      left: Math.random() * 94 + 3,
      size: Math.random() * 9 + 9,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
      drift: (Math.random() - 0.5) * 110,
      spin: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 220),
      dur: `${(1.9 + Math.random() * 1.3).toFixed(2)}s`,
    }));
    setPetals((prev) => [...prev, ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map((p) => p.id));
      setPetals((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 3400);
  }, []);

  const navigate = useCallback((screenName) => {
    setState((prev) => ({ ...prev, screen: screenName }));
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
    }
  }, []);

  const closeModal = useCallback(() => setActiveModal(null), []);

  const toggleNightMode = useCallback(() => {
    setState((prev) => ({ ...prev, nightMode: !prev.nightMode }));
  }, []);

  // --- Onboarding handlers ---
  const handleOnboardingNameChange = (name) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, name } }));
  };

  const handleOnboardingVibe = (moodId) => {
    const mood = MOODS.find((x) => x.id === moodId);
    setState((prev) => {
      const weeklyMoods = prev.weeklyMoods.map((item, idx) =>
        idx === prev.weeklyMoods.length - 1 && mood
          ? { ...item, score: mood.score, mood: mood.id }
          : item
      );
      return {
        ...prev,
        selectedMood: moodId,
        user: { ...prev.user, vibe: moodId },
        weeklyMoods,
      };
    });
  };

  const handleOnboardingFocus = (focus, filter) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, focus },
      therapistFilter: filter,
    }));
  };

  const handleOnboardingStyle = (sessionStyle, fmt) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, sessionStyle },
      booking: { ...prev.booking, format: fmt },
      bookings: prev.bookings.map((bk, idx) =>
        idx === 0 ? { ...bk, format: fmt } : bk
      ),
    }));
  };

  const handleOnboardingPrev = () => {
    setState((prev) => ({
      ...prev,
      onboardingStep: Math.max(1, prev.onboardingStep - 1),
    }));
  };

  const handleOnboardingNext = () => {
    if (state.onboardingStep < 3) {
      setState((prev) => ({ ...prev, onboardingStep: prev.onboardingStep + 1 }));
    } else {
      const finalName = state.user.name.trim() || 'Luna';
      setState((prev) => ({
        ...prev,
        onboarded: true,
        screen: 'home',
        user: { ...prev.user, name: finalName },
      }));
      triggerPetalConfetti();
      showToast(`Welcome to your garden, ${finalName}! 🌸`);
      if (viewportRef.current) viewportRef.current.scrollTop = 0;
    }
  };

  const handleOnboardingSkip = () => {
    setState((prev) => ({ ...prev, onboarded: true, screen: 'home' }));
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  };

  // --- Home handlers ---
  const handleSelectMood = (moodId) => {
    const mood = MOODS.find((x) => x.id === moodId);
    setState((prev) => {
      const weeklyMoods = prev.weeklyMoods.map((item, idx) =>
        idx === prev.weeklyMoods.length - 1 && mood
          ? { ...item, score: mood.score, mood: mood.id }
          : item
      );
      return {
        ...prev,
        selectedMood: moodId,
        journalSticker: moodId,
        weeklyMoods,
      };
    });
    if (mood) showToast(`Mood updated to ${mood.label}!`);
  };

  const handleToggleQuest = (questId) => {
    const target = state.quests.find((q) => q.id === questId);
    if (!target) return;
    const nextDone = !target.done;
    const updatedQuests = state.quests.map((q) =>
      q.id === questId ? { ...q, done: nextDone } : q
    );
    const completedAll = nextDone && updatedQuests.every((q) => q.done);

    setState((prev) => ({
      ...prev,
      quests: updatedQuests,
      streak: completedAll ? prev.streak + 1 : prev.streak,
    }));

    if (completedAll) {
      triggerPetalConfetti();
      showToast('Your flower is in full bloom! +1 streak 🌸');
    } else if (nextDone) {
      showToast('You watered your bloom! 💧');
    }
  };

  const handleDeleteQuest = (questId) => {
    setState((prev) => ({
      ...prev,
      quests: prev.quests.filter((q) => q.id !== questId),
    }));
  };

  const handleAddQuest = ({ icon, label }) => {
    setState((prev) => ({
      ...prev,
      quests: [
        ...prev.quests,
        { id: `q${Date.now()}`, label, icon, done: false, custom: true },
      ],
    }));
    showToast('New quest planted! 🌱');
  };

  const handleChangeWater = (delta) => {
    if (delta < 0 && state.waterCups <= 0) return;
    const nextCups = Math.max(0, Math.min(12, state.waterCups + delta));
    setState((prev) => ({ ...prev, waterCups: nextCups }));
    if (delta > 0) {
      if (nextCups === 8) {
        triggerPetalConfetti();
        showToast('Hydration goal reached! 8/8 cups 💧🌸');
      } else {
        showToast(`Sip! ${nextCups}/8 cups today 💧`);
      }
    }
  };

  const handleToggleEcoHabit = (habitId) => {
    const target = state.ecoHabits.find((e) => e.id === habitId);
    if (!target) return;
    const nextDone = !target.done;
    setState((prev) => ({
      ...prev,
      ecoHabits: prev.ecoHabits.map((e) =>
        e.id === habitId ? { ...e, done: nextDone } : e
      ),
    }));
    if (nextDone) {
      showToast(`+${target.co2} kg CO₂ saved! 🌍`);
    }
  };

  // --- Profile handlers ---
  const handleSaveProfile = ({ name, focus }) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, name, focus },
    }));
    showToast('Garden profile updated! 🌸');
  };

  const handleRevisitOnboarding = () => {
    closeModal();
    setState((prev) => ({ ...prev, onboardingStep: 1, screen: 'onboarding' }));
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  };

  const handleResetApp = () => {
    clearState();
    setState(createDefaultState());
    closeModal();
    showToast('Fresh garden started! 🌱');
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  };

  // --- Live Chat helper ---
  const openLiveChat = (therapist) => {
    setState((prev) => {
      if (prev.sessionMessages[therapist.id]) return prev;
      return {
        ...prev,
        sessionMessages: {
          ...prev.sessionMessages,
          [therapist.id]: [{ sender: 'them', text: therapist.greeting }],
        },
      };
    });
    setActiveModal({ type: 'chat', therapistId: therapist.id });
  };

  const handleAppendChatMessage = (therapistId, msg) => {
    setState((prev) => {
      const existing = prev.sessionMessages[therapistId] || [];
      return {
        ...prev,
        sessionMessages: {
          ...prev.sessionMessages,
          [therapistId]: [...existing, msg],
        },
      };
    });
  };

  // --- Therapists handlers ---
  const handleToggleFavorite = (therapistId) => {
    const isFav = state.favoriteTherapists.includes(therapistId);
    setState((prev) => ({
      ...prev,
      favoriteTherapists: isFav
        ? prev.favoriteTherapists.filter((id) => id !== therapistId)
        : [...prev.favoriteTherapists, therapistId],
    }));
    showToast(isFav ? 'Removed from saved companions' : 'Saved companion! ❤️');
  };

  const handleBookTherapist = (therapistId) => {
    closeModal();
    setState((prev) => ({
      ...prev,
      booking: { ...prev.booking, therapistId },
      screen: 'booking',
    }));
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  };

  // --- Booking handlers ---
  const handleUpdateBookingDraft = (patch) => {
    setState((prev) => ({
      ...prev,
      booking: { ...prev.booking, ...patch },
    }));
  };

  const handleConfirmBooking = () => {
    const t =
      THERAPISTS.find((x) => x.id === state.booking.therapistId) || THERAPISTS[0];
    const d = DATES[state.booking.dateIdx] || DATES[0];

    const duplicate = state.bookings.some(
      (b) =>
        b.therapistId === t.id &&
        b.dateIdx === state.booking.dateIdx &&
        b.time === state.booking.time
    );
    if (duplicate) {
      showToast('That time slot is already booked! ⏰');
      return;
    }

    const newBooking = {
      id: `b${Date.now()}`,
      therapistId: t.id,
      therapistName: t.name,
      dateIdx: state.booking.dateIdx,
      dateLabel: d.full,
      time: state.booking.time,
      format: state.booking.format,
      note: (state.booking.note || '').trim(),
    };

    setState((prev) => ({
      ...prev,
      bookings: [newBooking, ...prev.bookings],
      booking: { ...prev.booking, note: '' },
    }));
    triggerPetalConfetti();
    setActiveModal({ type: 'ticketConfirmed', booking: newBooking });
  };

  const handleCancelBooking = (bookingId) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((b) => b.id !== bookingId),
    }));
    showToast('Booking cancelled gently 🌷');
  };

  // --- Journal handlers ---
  const handleAddJournalEntry = (text) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const mood = MOODS.find((x) => x.id === state.journalSticker);

    setState((prev) => {
      const weeklyMoods = prev.weeklyMoods.map((item, idx) =>
        idx === prev.weeklyMoods.length - 1 && mood
          ? { ...item, score: mood.score, mood: mood.id }
          : item
      );
      return {
        ...prev,
        selectedMood: mood ? mood.id : prev.selectedMood,
        weeklyMoods,
        journalEntries: [
          {
            id: `j${Date.now()}`,
            date: `Just now · ${timeStr}`,
            mood: prev.journalSticker,
            starred: false,
            text,
          },
          ...prev.journalEntries,
        ],
      };
    });
    showToast('Saved to your scrapbook! 💌');
  };

  const handleToggleJournalStar = (entryId) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.map((entry) =>
        entry.id === entryId ? { ...entry, starred: !entry.starred } : entry
      ),
    }));
  };

  const handleDeleteJournalEntry = (entryId) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((entry) => entry.id !== entryId),
    }));
    showToast('Note removed 🗑️');
  };

  // Resolve modal content
  const renderModalContent = () => {
    if (!activeModal) return null;

    switch (activeModal.type) {
      case 'profile':
        return (
          <ProfileModal
            user={state.user}
            nightMode={state.nightMode}
            onToggleNightMode={toggleNightMode}
            onSaveProfile={handleSaveProfile}
            onRevisitOnboarding={handleRevisitOnboarding}
            onResetApp={handleResetApp}
            onClose={closeModal}
          />
        );

      case 'addQuest':
        return (
          <AddQuestModal
            onAddQuest={handleAddQuest}
            onNotify={showToast}
            onClose={closeModal}
          />
        );

      case 'eco':
        return (
          <EcoHabitsModal
            ecoHabits={state.ecoHabits}
            onToggleHabit={handleToggleEcoHabit}
            onClose={closeModal}
          />
        );

      case 'breathing':
        return (
          <BreathingModal
            onComplete={() => {
              triggerPetalConfetti();
              showToast('Calm breath complete! 🌸');
            }}
            onClose={closeModal}
          />
        );

      case 'waitingRoom':
        return (
          <WaitingRoomModal
            therapist={activeModal.therapist}
            booking={activeModal.booking}
            onEnterChat={() => openLiveChat(activeModal.therapist)}
            onLeave={() => {
              closeModal();
              showToast('See you soon in session! 🌷');
            }}
          />
        );

      case 'chat': {
        const therapist =
          THERAPISTS.find((t) => t.id === activeModal.therapistId) || THERAPISTS[0];
        const msgs = state.sessionMessages[therapist.id] || [
          { sender: 'them', text: therapist.greeting },
        ];
        return (
          <LiveChatModal
            therapist={therapist}
            messages={msgs}
            userName={state.user.name}
            onAppendMessage={handleAppendChatMessage}
            onClose={closeModal}
          />
        );
      }

      case 'therapistDetail':
        return (
          <TherapistDetailModal
            therapist={activeModal.therapist}
            onBook={handleBookTherapist}
            onClose={closeModal}
          />
        );

      case 'ticketConfirmed':
        return (
          <TicketConfirmedModal
            booking={activeModal.booking}
            onGoHome={() => {
              closeModal();
              showToast('Appointment saved to Home! 🎟️');
              navigate('home');
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Ambient Soft Pastel Gradient Blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sakura-200/55 dark:bg-sakura-400/15 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-lavender-200/60 dark:bg-lavender-400/15 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-matcha-200/55 dark:bg-matcha-400/15 blur-3xl" />
      </div>

      {/* Desktop App Bar */}
      <DesktopHeader
        activeScreen={state.screen}
        onNavigate={navigate}
        nightMode={state.nightMode}
        onToggleNightMode={toggleNightMode}
        onEnterFullscreen={() => setState((prev) => ({ ...prev, fullscreen: true }))}
      />

      {/* Main Stage: Interactive Mobile Phone Bezel */}
      <main
        id="mainStage"
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-3 py-5 sm:py-6"
      >
        <div
          id="phoneBezel"
          className="relative w-full max-w-[390px] sm:w-[390px] h-[790px] sm:h-[844px] max-h-[86vh] sm:max-h-[844px] rounded-[50px] bg-gradient-to-b from-[#4E3B52] via-[#3A2B3D] to-[#2C2030] p-[11px] shadow-[0_28px_70px_-14px_rgba(74,53,72,0.34)] dark:shadow-[0_30px_80px_-14px_rgba(0,0,0,0.75)] ring-4 ring-white/60 dark:ring-lavender-400/20 flex flex-col transition-all duration-300"
        >
          {/* Hardware Buttons */}
          <div className="hw-btn hidden sm:block absolute -left-[4px] top-28 w-[4px] h-8 bg-[#5F4963] rounded-l-full" />
          <div className="hw-btn hidden sm:block absolute -left-[4px] top-40 w-[4px] h-14 bg-[#5F4963] rounded-l-full" />
          <div className="hw-btn hidden sm:block absolute -left-[4px] top-56 w-[4px] h-14 bg-[#5F4963] rounded-l-full" />
          <div className="hw-btn hidden sm:block absolute -right-[4px] top-44 w-[4px] h-20 bg-[#5F4963] rounded-r-full" />

          {/* Inner App Screen */}
          <div
            id="phoneScreen"
            className="relative w-full h-full rounded-[40px] bg-oat dark:bg-twilight-bg text-cocoa dark:text-twilight-text overflow-hidden flex flex-col transition-colors duration-300"
          >
            <PetalConfetti petals={petals} />

            <StatusBar
              nightMode={state.nightMode}
              onToggleNightMode={toggleNightMode}
              onExitFullscreen={() => setState((prev) => ({ ...prev, fullscreen: false }))}
            />

            <div
              ref={viewportRef}
              id="screenViewport"
              className="flex-1 overflow-y-auto phone-scroll relative pb-24"
            >
              {state.screen === 'onboarding' && (
                <OnboardingScreen
                  step={state.onboardingStep}
                  user={state.user}
                  onNameChange={handleOnboardingNameChange}
                  onSelectVibe={handleOnboardingVibe}
                  onSelectFocus={handleOnboardingFocus}
                  onSelectSessionStyle={handleOnboardingStyle}
                  onPrevStep={handleOnboardingPrev}
                  onNextStep={handleOnboardingNext}
                  onSkip={handleOnboardingSkip}
                />
              )}

              {state.screen === 'home' && (
                <HomeScreen
                  state={state}
                  onSelectMood={handleSelectMood}
                  onToggleQuest={handleToggleQuest}
                  onDeleteQuest={handleDeleteQuest}
                  onChangeWater={handleChangeWater}
                  onOpenProfile={() => setActiveModal({ type: 'profile' })}
                  onOpenAddQuest={() => setActiveModal({ type: 'addQuest' })}
                  onOpenEcoHabits={() => setActiveModal({ type: 'eco' })}
                  onOpenBreathing={() => setActiveModal({ type: 'breathing' })}
                  onOpenWaitingRoom={(therapist, booking) =>
                    setActiveModal({ type: 'waitingRoom', therapist, booking })
                  }
                  onOpenLiveChat={openLiveChat}
                  onNavigateBooking={() => navigate('booking')}
                  onNotify={showToast}
                />
              )}

              {state.screen === 'therapists' && (
                <TherapistsScreen
                  search={state.therapistSearch}
                  filter={state.therapistFilter}
                  favorites={state.favoriteTherapists}
                  onSearchChange={(val) =>
                    setState((prev) => ({ ...prev, therapistSearch: val }))
                  }
                  onFilterChange={(val) =>
                    setState((prev) => ({ ...prev, therapistFilter: val }))
                  }
                  onClearFilters={() =>
                    setState((prev) => ({
                      ...prev,
                      therapistSearch: '',
                      therapistFilter: 'All',
                    }))
                  }
                  onToggleFavorite={handleToggleFavorite}
                  onOpenDetail={(therapist) =>
                    setActiveModal({ type: 'therapistDetail', therapist })
                  }
                  onOpenChat={openLiveChat}
                  onBookTherapist={handleBookTherapist}
                />
              )}

              {state.screen === 'booking' && (
                <BookingScreen
                  bookingDraft={state.booking}
                  bookings={state.bookings}
                  onUpdateDraft={handleUpdateBookingDraft}
                  onConfirmBooking={handleConfirmBooking}
                  onCancelBooking={handleCancelBooking}
                />
              )}

              {state.screen === 'journal' && (
                <JournalScreen
                  weeklyMoods={state.weeklyMoods}
                  selectedChartDayIdx={state.selectedChartDayIdx}
                  journalSticker={state.journalSticker}
                  journalFilter={state.journalFilter}
                  journalEntries={state.journalEntries}
                  onSelectChartDay={(idx) =>
                    setState((prev) => ({ ...prev, selectedChartDayIdx: idx }))
                  }
                  onSelectSticker={(moodId) =>
                    setState((prev) => ({ ...prev, journalSticker: moodId }))
                  }
                  onChangeFilter={(filter) =>
                    setState((prev) => ({ ...prev, journalFilter: filter }))
                  }
                  onAddEntry={handleAddJournalEntry}
                  onToggleStar={handleToggleJournalStar}
                  onDeleteEntry={handleDeleteJournalEntry}
                  onNotify={showToast}
                />
              )}
            </div>

            <BottomNav activeScreen={state.screen} onNavigate={navigate} />

            <Toast message={toast.message} visible={toast.visible} />

            <ModalSheet open={Boolean(activeModal)} onClose={closeModal}>
              {renderModalContent()}
            </ModalSheet>
          </div>
        </div>
      </main>
    </div>
  );
}
