import React, { useEffect, useMemo, useRef, useState } from 'react';
import { STAGES } from './data/gameData';
import { soundFX } from './utils/sound';
import {
  getAllStageVideos,
  type CustomVideoSource,
} from './utils/videoStorage';
import { TopBar } from './components/TopBar';
import { TitleScreen } from './components/TitleScreen';
import { MapScreen } from './components/MapScreen';
import { RulesScreen } from './components/RulesScreen';
import { StageQuestionScreen } from './components/StageQuestionScreen';
import { CutsceneScreen } from './components/CutsceneScreen';
import { CertificateScreen } from './components/CertificateScreen';

type ScreenState =
  | { view: 'title' }
  | { view: 'map' }
  | { view: 'rules' }
  | { view: 'question'; stageId: number }
  | { view: 'cutscene'; stageId: number; selectedIndex: number }
  | { view: 'certificate' };

interface StageAttempt {
  selectedIndex: number;
  isCorrect: boolean;
}

export default function App() {
  const [screen, setScreen] = useState<ScreenState>({ view: 'title' });
  const [playerName, setPlayerName] = useState<string>('');
  const [attempts, setAttempts] = useState<Record<number, StageAttempt>>({});
  const [muted, setMuted] = useState<boolean>(false);

  const [storedVideos, setStoredVideos] = useState<Record<number, CustomVideoSource>>({});
  const [videoUrls, setVideoUrls] = useState<Record<number, string>>({});
  const objectUrlMapRef = useRef<Record<number, string>>({});

  // Load embedded cutscene videos from public/videos/ and IndexedDB / localStorage on mount
  useEffect(() => {
    let active = true;

    async function loadVideos() {
      const staticFound: Record<number, CustomVideoSource> = {};

      await Promise.all(
        STAGES.map(async (stage) => {
          for (const candidate of stage.embeddedVideoCandidates) {
            try {
              const encoded = encodeURI(candidate);
              const res = await fetch(encoded, { method: 'HEAD' });
              const ctype = (res.headers.get('content-type') || '').toLowerCase();
              if (res.ok && !ctype.includes('text/html')) {
                staticFound[stage.id] = {
                  kind: 'url',
                  stageId: stage.id,
                  url: encoded,
                  updatedAt: Date.now(),
                };
                break;
              }
            } catch {
              // ignore missing candidate
            }
          }
        })
      );

      const entries = await getAllStageVideos();
      if (!active) return;

      // Prefer user-saved IndexedDB/localStorage videos if present, otherwise use public/videos/
      const merged: Record<number, CustomVideoSource> = {
        ...staticFound,
        ...entries,
      };
      setStoredVideos(merged);

      const urlMap: Record<number, string> = {};
      for (const [idStr, entry] of Object.entries(merged)) {
        if (entry.kind === 'file') {
          const url = URL.createObjectURL(entry.blob);
          objectUrlMapRef.current[Number(idStr)] = url;
          urlMap[Number(idStr)] = url;
        }
      }
      setVideoUrls(urlMap);
    }

    loadVideos();

    return () => {
      active = false;
      Object.values(objectUrlMapRef.current).forEach((u) => URL.revokeObjectURL(u));
      objectUrlMapRef.current = {};
    };
  }, []);

  const score = useMemo(() => {
    return Object.values(attempts).reduce(
      (sum, item) => sum + (item.isCorrect ? 10 : 0),
      0
    );
  }, [attempts]);

  const nextUnlockedStage = useMemo(() => {
    for (const s of STAGES) {
      if (!attempts[s.id]) return s.id;
    }
    return STAGES.length;
  }, [attempts]);

  const handleToggleMute = () => {
    const next = !muted;
    soundFX.muted = next;
    setMuted(next);
    if (!next) {
      soundFX.playClick();
    }
  };

  const handleStartGame = () => {
    soundFX.playClick();
    setScreen({ view: 'map' });
  };

  const handleSelectStage = (stageId: number) => {
    soundFX.playClick();
    setScreen({ view: 'question', stageId });
  };

  const handleSelectAnswer = (stageId: number, optionIndex: number) => {
    const stage = STAGES.find((s) => s.id === stageId);
    if (!stage) return;
    const isCorrect = optionIndex === stage.correctIndex;

    if (isCorrect) {
      soundFX.playCorrect();
    } else {
      soundFX.playWrong();
    }

    setAttempts((prev) => {
      const existing = prev[stageId];
      if (existing?.isCorrect) {
        return prev;
      }
      return {
        ...prev,
        [stageId]: { selectedIndex: optionIndex, isCorrect },
      };
    });

    setScreen({ view: 'cutscene', stageId, selectedIndex: optionIndex });
  };

  const handleNextAfterCutscene = (stageId: number) => {
    soundFX.playClick();
    if (stageId < STAGES.length) {
      setScreen({ view: 'question', stageId: stageId + 1 });
    } else {
      soundFX.playVictory();
      setScreen({ view: 'certificate' });
    }
  };

  const handlePlayAgain = () => {
    soundFX.playClick();
    setAttempts({});
    setScreen({ view: 'title' });
  };

  const activeStageNumber =
    screen.view === 'question' || screen.view === 'cutscene'
      ? screen.stageId
      : screen.view === 'certificate'
      ? 6
      : undefined;

  const currentStageData =
    screen.view === 'question' || screen.view === 'cutscene'
      ? STAGES.find((s) => s.id === screen.stageId)
      : undefined;

  return (
    <div className="min-h-screen flex flex-col">
      {screen.view === 'title' ? (
        <TitleScreen
          playerName={playerName}
          onChangeName={setPlayerName}
          onStartGame={handleStartGame}
        />
      ) : (
        <>
          <TopBar
            currentStage={activeStageNumber}
            score={score}
            muted={muted}
            onToggleMute={handleToggleMute}
            showMapButton={screen.view !== 'map'}
            onGoToMap={() => {
              soundFX.playClick();
              setScreen({ view: 'map' });
            }}
          />

          {screen.view === 'map' && (
            <MapScreen
              playerName={playerName}
              score={score}
              completedStages={attempts}
              nextUnlockedStage={nextUnlockedStage}
              onSelectStage={handleSelectStage}
              onOpenRules={() => {
                soundFX.playClick();
                setScreen({ view: 'rules' });
              }}
              onOpenCertificate={() => {
                soundFX.playVictory();
                setScreen({ view: 'certificate' });
              }}
            />
          )}

          {screen.view === 'rules' && (
            <RulesScreen
              onStartAdventure={() => {
                soundFX.playClick();
                setScreen({ view: 'question', stageId: nextUnlockedStage });
              }}
              onBackToMap={() => {
                soundFX.playClick();
                setScreen({ view: 'map' });
              }}
            />
          )}

          {screen.view === 'question' && currentStageData && (
            <StageQuestionScreen
              stage={currentStageData}
              onSelectAnswer={(idx) => handleSelectAnswer(currentStageData.id, idx)}
            />
          )}

          {screen.view === 'cutscene' && currentStageData && (
            <CutsceneScreen
              stage={currentStageData}
              selectedOptionIndex={screen.selectedIndex}
              customVideo={storedVideos[currentStageData.id]}
              customVideoUrl={videoUrls[currentStageData.id]}
              onNext={() => handleNextAfterCutscene(currentStageData.id)}
            />
          )}

          {screen.view === 'certificate' && (
            <CertificateScreen
              playerName={playerName}
              score={score}
              onPlayAgain={handlePlayAgain}
            />
          )}
        </>
      )}
    </div>
  );
}
