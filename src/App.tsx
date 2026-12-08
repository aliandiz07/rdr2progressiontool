import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Compass,
  Crosshair,
  Eye,
  EyeOff,
  Flame,
  Hammer,
  Map,
  Menu,
  Moon,
  Save,
  ScrollText,
  Search,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import {
  CIGARETTE_CARDS,
  ITEM_BY_ID,
  MISSIONS,
} from './data';
import {
  AnimalSubProgress,
  AppStorageState,
  Mission,
  SaveProfile,
} from './types/checklist';
import {
  getBlockingWarningsForMission,
  getUnlockedChapterOrder,
  isItemSatisfied,
  UnresolvedWarningItem,
} from './utils/dag';
import { computeProgress } from './utils/progress';
import { searchAllItems } from './utils/search';
import {
  createEmptyProfile,
  exportStateAsJson,
  importStateFromJson,
  loadAppState,
  saveAppState,
} from './utils/storage';
import {
  applySyncedAnimalAction,
  applySyncedAnimalAll,
  applySyncedStrangerPartToggle,
  applySyncedToggleChecked,
  applySyncedTreasureStepToggle,
} from './utils/sync';
import { ChallengesView } from './components/ChallengesView';
import { CompendiumView } from './components/CompendiumView';
import { CraftingCampView } from './components/CraftingCampView';
import { MissionFlowView } from './components/MissionFlowView';
import { ProfileModal } from './components/ProfileModal';
import { RegionExplorerView } from './components/RegionExplorerView';
import { SmartHuntingView } from './components/SmartHuntingView';
import { StopConfirmModal } from './components/StopConfirmModal';
import { WorldSideView } from './components/WorldSideView';

type MainSection =
  | 'missions'
  | 'hunting'
  | 'region'
  | 'compendium'
  | 'crafting'
  | 'challenges'
  | 'world';

export const App: React.FC = () => {
  const [appState, setAppState] = useState<AppStorageState>(() => loadAppState());
  const [section, setSection] = useState<MainSection>('missions');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const [profileModal, setProfileModal] = useState<'profiles' | 'progress' | null>(null);
  const [pendingStop, setPendingStop] = useState<{
    mission: Mission;
    blockers: UnresolvedWarningItem[];
  } | null>(null);

  // Sync theme to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', appState.theme);
  }, [appState.theme]);

  // Auto-save to localStorage
  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const activeProfile: SaveProfile = useMemo(() => {
    return (
      appState.profiles.find((p) => p.id === appState.activeProfileId) ??
      appState.profiles[0]
    );
  }, [appState]);

  const progress = useMemo(() => computeProgress(activeProfile), [activeProfile]);
  const unlockedOrder = useMemo(
    () => getUnlockedChapterOrder(activeProfile.checked),
    [activeProfile.checked]
  );

  const searchResults = useMemo(() => {
    if (!globalQuery.trim()) return [];
    return searchAllItems(globalQuery, appState.spoilerShield, unlockedOrder, 40);
  }, [globalQuery, appState.spoilerShield, unlockedOrder]);

  const updateActiveProfile = (updater: (prev: SaveProfile) => SaveProfile) => {
    setAppState((prev) => {
      const targetId = prev.profiles.some((p) => p.id === prev.activeProfileId)
        ? prev.activeProfileId
        : prev.profiles[0]?.id;
      return {
        ...prev,
        profiles: prev.profiles.map((p) =>
          p.id === targetId
            ? { ...updater(p), updatedAt: new Date().toISOString() }
            : p
        ),
      };
    });
  };

  const toggleChecked = (id: string) => {
    updateActiveProfile((p) => applySyncedToggleChecked(p, id));
  };

  const toggleStrangerPart = (strangerId: string, partId: string) => {
    updateActiveProfile((p) => applySyncedStrangerPartToggle(p, strangerId, partId));
  };

  const toggleTreasureStep = (treasureId: string, stepId: string) => {
    updateActiveProfile((p) => applySyncedTreasureStepToggle(p, treasureId, stepId));
  };

  const toggleAnimalAction = (animalId: string, action: keyof AnimalSubProgress) => {
    updateActiveProfile((p) => applySyncedAnimalAction(p, animalId, action));
  };

  const toggleAnimalAll = (animalId: string) => {
    updateActiveProfile((p) => applySyncedAnimalAll(p, animalId));
  };

  const toggleHorseCoat = (coatId: string) => {
    updateActiveProfile((p) => ({
      ...p,
      horseCoats: { ...p.horseCoats, [coatId]: !p.horseCoats[coatId] },
    }));
  };

  const quickToggleUnifiedItem = (itemId: string) => {
    const entry = ITEM_BY_ID[itemId];
    if (!entry) {
      toggleChecked(itemId);
      return;
    }
    if (entry.kind === 'animal') {
      toggleAnimalAll(itemId);
    } else if (entry.kind === 'horse-coat') {
      toggleHorseCoat(itemId);
    } else if (entry.sectionId === 'missions') {
      const m = MISSIONS.find((x) => x.id === itemId);
      if (m) attemptToggleMission(m);
      else toggleChecked(itemId);
    } else {
      toggleChecked(itemId);
    }
  };

  const attemptToggleMission = (mission: Mission) => {
    const isCurrentlyDone = Boolean(activeProfile.checked[mission.id]);
    if (isCurrentlyDone) {
      toggleChecked(mission.id);
      return;
    }
    const blockers = getBlockingWarningsForMission(mission, activeProfile);
    if (blockers.length > 0) {
      setPendingStop({ mission, blockers });
    } else {
      toggleChecked(mission.id);
    }
  };

  const confirmProceedStopModal = () => {
    if (!pendingStop) return;
    const { mission, blockers } = pendingStop;
    updateActiveProfile((p) => {
      const ack = { ...p.acknowledgedWarnings };
      for (const b of blockers) {
        ack[b.warning.id] = true;
      }
      return {
        ...p,
        checked: { ...p.checked, [mission.id]: true },
        acknowledgedWarnings: ack,
      };
    });
    setPendingStop(null);
  };

  const toggleGoldObjective = (objId: string) => {
    updateActiveProfile((p) => ({
      ...p,
      goldObjectives: { ...p.goldObjectives, [objId]: !p.goldObjectives[objId] },
    }));
  };

  const toggleAllGoldForMission = (mission: Mission) => {
    const allDone = mission.goldObjectives.every((g) => Boolean(activeProfile.goldObjectives[g.id]));
    updateActiveProfile((p) => {
      const next = { ...p.goldObjectives };
      for (const g of mission.goldObjectives) {
        next[g.id] = !allDone;
      }
      return { ...p, goldObjectives: next };
    });
  };

  const toggleCardSet = (setId: string) => {
    const cards = CIGARETTE_CARDS.filter((c) => c.setId === setId);
    const allDone = cards.every((c) => Boolean(activeProfile.checked[c.id]));
    updateActiveProfile((p) => {
      const next = { ...p.checked };
      for (const c of cards) {
        next[c.id] = !allDone;
      }
      return { ...p, checked: next };
    });
  };

  const toggleHerbalist9Plant = (plantId: string) => {
    updateActiveProfile((p) => ({
      ...p,
      herbalist9Plants: {
        ...p.herbalist9Plants,
        [plantId]: !p.herbalist9Plants[plantId],
      },
    }));
  };

  const resetHerbalist9 = () => {
    updateActiveProfile((p) => ({ ...p, herbalist9Plants: {} }));
  };

  const updateMaterialInventory = (materialId: string, delta: number) => {
    updateActiveProfile((p) => {
      const nextVal = Math.max(0, (p.materialInventory[materialId] ?? 0) + delta);
      return {
        ...p,
        materialInventory: { ...p.materialInventory, [materialId]: nextVal },
      };
    });
  };

  const setMaterialInventory = (materialId: string, value: number) => {
    updateActiveProfile((p) => ({
      ...p,
      materialInventory: { ...p.materialInventory, [materialId]: Math.max(0, value) },
    }));
  };

  // Profile Management Actions
  const handleCreateProfile = (name: string) => {
    const created = createEmptyProfile(name);
    setAppState((prev) => ({
      ...prev,
      activeProfileId: created.id,
      profiles: [...prev.profiles, created],
    }));
  };

  const handleDuplicateProfile = (id: string) => {
    const src = appState.profiles.find((p) => p.id === id);
    if (!src) return;
    const now = new Date().toISOString();
    const copy: SaveProfile = {
      ...JSON.parse(JSON.stringify(src)),
      id: `slot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${src.name} (Kopya)`,
      createdAt: now,
      updatedAt: now,
    };
    setAppState((prev) => ({
      ...prev,
      activeProfileId: copy.id,
      profiles: [...prev.profiles, copy],
    }));
  };

  const handleRenameProfile = (id: string, name: string) => {
    setAppState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === id ? { ...p, name } : p)),
    }));
  };

  const handleDeleteProfile = (id: string) => {
    setAppState((prev) => {
      if (prev.profiles.length <= 1) return prev;
      const remaining = prev.profiles.filter((p) => p.id !== id);
      return {
        ...prev,
        activeProfileId:
          prev.activeProfileId === id ? remaining[0].id : prev.activeProfileId,
        profiles: remaining,
      };
    });
  };

  const handleResetActiveProfile = () => {
    const fresh = createEmptyProfile(activeProfile.name);
    fresh.id = activeProfile.id;
    setAppState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === activeProfile.id ? fresh : p)),
    }));
  };

  const handleExportJson = () => {
    const json = exportStateAsJson(appState);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rdr2-true100-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (text: string): { ok: boolean; error?: string } => {
    try {
      const nextState = importStateFromJson(text);
      setAppState(nextState);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Geçersiz JSON dosyası.',
      };
    }
  };

  const NAV_ITEMS: {
    id: MainSection;
    label: string;
    icon: React.ReactNode;
    badge: string;
  }[] = [
    {
      id: 'missions',
      label: 'Ana Görev Akışı (DAG)',
      icon: <ScrollText size={17} />,
      badge: `${progress.true100.categories[0].done}/${progress.true100.categories[0].total}`,
    },
    {
      id: 'hunting',
      label: 'Akıllı Avcılık & Post',
      icon: <Crosshair size={17} />,
      badge: 'Canlı',
    },
    {
      id: 'region',
      label: 'Bölge & Harita Rehberi',
      icon: <Map size={17} />,
      badge: 'Eyalet',
    },
    {
      id: 'compendium',
      label: 'Compendium (560)',
      icon: <BookOpen size={17} />,
      badge: `${progress.compendiumCount.done}/560`,
    },
    {
      id: 'crafting',
      label: 'Kamp, Pearson & Tuzakçı',
      icon: <Hammer size={17} />,
      badge: `${progress.true100.categories[5].done}/${progress.true100.categories[5].total}`,
    },
    {
      id: 'challenges',
      label: '90 Mücadele & Herb. 9',
      icon: <Flame size={17} />,
      badge: `${progress.true100.categories[6].done}/90`,
    },
    {
      id: 'world',
      label: 'Yan Görevler & Dünya',
      icon: <Compass size={17} />,
      badge: 'Tümü',
    },
  ];

  return (
    <div className="app-shell">
      {/* TOP BAR */}
      <header className="topbar">
        <button
          type="button"
          className="btn btn-icon mobile-menu-btn"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Menüyü Aç"
        >
          <Menu size={18} />
        </button>

        <div className="topbar-brand">
          <div className="brand-badge">R2</div>
          <div>
            <h1 className="brand-title font-display">RDR2 TRUE %100</h1>
            <span className="brand-sub">Kanun Kaçağının Eksiksiz Rehberi</span>
          </div>
        </div>

        {/* Dual Progress Gauges */}
        <div className="topbar-gauges">
          <div
            className="gauge-pill"
            onClick={() => setProfileModal('progress')}
            title="Detaylı True %100 dağılımını gör"
          >
            <div className="gauge-header">
              <span>TRUE %100</span>
              <span className="gauge-val red">%{progress.true100.percent.toFixed(1)}</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress.true100.percent}%` }} />
            </div>
          </div>

          <div
            className="gauge-pill"
            onClick={() => setProfileModal('progress')}
            title="Resmi Oyun İçi %100 (Best in the West) kriterlerini gör"
          >
            <div className="gauge-header">
              <span>RESMİ %100</span>
              <span className="gauge-val">%{progress.official100.percent.toFixed(1)}</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill green"
                style={{ width: `${progress.official100.percent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Global Bilingual Search */}
        <div className="topbar-search">
          <Search size={15} className="search-icon" />
          <input
            className="search-input"
            placeholder="Her şeyde ara (TR / EN: Makav, Scout, LeMat...)"
            value={globalQuery}
            onChange={(e) => setGlobalQuery(e.target.value)}
          />
          {globalQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setGlobalQuery('')}
              aria-label="Temizle"
            >
              <X size={14} />
            </button>
          )}

          {globalQuery.trim().length > 0 && (
            <div className="search-dropdown">
              {searchResults.length === 0 ? (
                <div style={{ padding: '0.85rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Sonuç bulunamadı. (Spoiler Kalkanı açıksa gelecek bölüm öğeleri gizlenir.)
                </div>
              ) : (
                searchResults.map((item) => {
                  const done = isItemSatisfied(item.id, activeProfile);
                  return (
                    <div
                      key={item.id}
                      className="search-result-row"
                      onClick={() => {
                        setSection(item.sectionId);
                        setGlobalQuery('');
                      }}
                    >
                      <button
                        type="button"
                        className={`checkbox-btn ${done ? 'checked' : ''}`}
                        style={{ width: 20, height: 20, marginTop: 0 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          quickToggleUnifiedItem(item.id);
                        }}
                      >
                        {done && <Check size={12} />}
                      </button>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                          {item.nameTr} <span className="en-sub">({item.nameEn})</span>
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {item.categoryLabelTr}
                          {item.missable ? ' • 🔴 KAÇIRILABİLİR' : ''}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="topbar-actions">
          <button
            type="button"
            className={`btn btn-sm ${appState.spoilerShield ? 'btn-gold' : ''}`}
            onClick={() =>
              setAppState((prev) => ({ ...prev, spoilerShield: !prev.spoilerShield }))
            }
            title="Gelecek bölümleri gizle / tüm rehberi göster"
          >
            {appState.spoilerShield ? <EyeOff size={14} /> : <Eye size={14} />}
            {appState.spoilerShield ? 'Spoiler Kalkanı: Açık' : 'Tüm Rehber Açık'}
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() =>
              setAppState((prev) => ({
                ...prev,
                theme: prev.theme === 'outlaw' ? 'journal' : 'outlaw',
              }))
            }
            title="Temayı değiştir: Kanun Kaçağı (Koyu) / Arthur'un Günlüğü (Parşömen)"
          >
            {appState.theme === 'outlaw' ? <Sun size={14} /> : <Moon size={14} />}
            {appState.theme === 'outlaw' ? 'Parşömen Tema' : 'Kanun Kaçağı'}
          </button>

          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => setProfileModal('profiles')}
            title="Çoklu Kayıt Profili & JSON Yedekleme"
          >
            <Save size={14} />
            <span style={{ maxWidth: 110, overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {activeProfile.name}
            </span>
          </button>
        </div>
      </header>

      {/* BODY */}
      <div className="app-body">
        <div
          className={`sidebar-backdrop ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(false)}
        />
        <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.2rem 0.5rem 0.5rem',
            }}
          >
            <span
              className="font-display"
              style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}
            >
              REHBER BÖLÜMLERİ
            </span>
            <button
              type="button"
              className="btn btn-icon btn-ghost mobile-menu-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Menüyü Kapat"
            >
              <X size={16} />
            </button>
          </div>

          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${section === item.id ? 'active' : ''}`}
              onClick={() => {
                setSection(item.id);
                setMobileMenuOpen(false);
              }}
            >
              <span className="nav-item-left">
                {item.icon}
                <span>{item.label}</span>
              </span>
              <span className="nav-badge">{item.badge}</span>
            </button>
          ))}

          <div className="nav-divider" />

          <button
            type="button"
            className="nav-item"
            onClick={() => {
              setProfileModal('progress');
              setMobileMenuOpen(false);
            }}
          >
            <span className="nav-item-left">
              <Trophy size={17} color="var(--accent-gold)" />
              <span>Resmi %100 & İstatistik</span>
            </span>
            <span className="nav-badge">%{progress.official100.percent.toFixed(0)}</span>
          </button>

          <div
            style={{
              marginTop: 'auto',
              padding: '0.7rem',
              borderRadius: '10px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.74rem',
              color: 'var(--text-muted)',
            }}
          >
            <div style={{ fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '0.2rem' }}>
              Otomatik Yerel Kayıt Aktif
            </div>
            <div>
              True %100: <strong>{progress.true100.done}</strong> / {progress.true100.total}
            </div>
            <div>
              Altın Madalya: <strong>{progress.true100.categories[1].done}</strong> / 104
            </div>
          </div>
        </aside>

        <main className="main-content">
          {section === 'missions' && (
            <MissionFlowView
              profile={activeProfile}
              spoilerShield={appState.spoilerShield}
              onToggleSpoilerShield={() =>
                setAppState((prev) => ({ ...prev, spoilerShield: !prev.spoilerShield }))
              }
              onAttemptToggleMission={attemptToggleMission}
              onToggleGoldObjective={toggleGoldObjective}
              onToggleAllGoldForMission={toggleAllGoldForMission}
              onQuickToggleItem={quickToggleUnifiedItem}
            />
          )}

          {section === 'hunting' && (
            <SmartHuntingView
              profile={activeProfile}
              onUpdateInventory={updateMaterialInventory}
              onSetInventory={setMaterialInventory}
              onToggleCraftable={toggleChecked}
            />
          )}

          {section === 'region' && (
            <RegionExplorerView
              profile={activeProfile}
              spoilerShield={appState.spoilerShield}
              onQuickToggleItem={quickToggleUnifiedItem}
            />
          )}

          {section === 'compendium' && (
            <CompendiumView
              profile={activeProfile}
              onToggleChecked={toggleChecked}
              onToggleAnimalAction={toggleAnimalAction}
              onToggleAnimalAll={toggleAnimalAll}
              onToggleHorseCoat={toggleHorseCoat}
              onToggleCardSet={toggleCardSet}
            />
          )}

          {section === 'crafting' && (
            <CraftingCampView profile={activeProfile} onToggleChecked={toggleChecked} />
          )}

          {section === 'challenges' && (
            <ChallengesView
              profile={activeProfile}
              onToggleChecked={toggleChecked}
              onToggleHerbalist9Plant={toggleHerbalist9Plant}
              onResetHerbalist9={resetHerbalist9}
            />
          )}

          {section === 'world' && (
            <WorldSideView
              profile={activeProfile}
              onToggleChecked={toggleChecked}
              onToggleStrangerPart={toggleStrangerPart}
              onToggleTreasureStep={toggleTreasureStep}
            />
          )}
        </main>
      </div>

      {/* DUR! (STOP!) Confirmation Shield Modal */}
      {pendingStop && (
        <StopConfirmModal
          mission={pendingStop.mission}
          blockers={pendingStop.blockers}
          profile={activeProfile}
          onQuickToggleItem={quickToggleUnifiedItem}
          onConfirmProceed={confirmProceedStopModal}
          onCancel={() => setPendingStop(null)}
        />
      )}

      {/* Multi-Profile & Progress Modal */}
      {profileModal && (
        <ProfileModal
          state={appState}
          progress={progress}
          initialTab={profileModal}
          onClose={() => setProfileModal(null)}
          onSelectProfile={(id) =>
            setAppState((prev) => ({ ...prev, activeProfileId: id }))
          }
          onCreateProfile={handleCreateProfile}
          onDuplicateProfile={handleDuplicateProfile}
          onRenameProfile={handleRenameProfile}
          onDeleteProfile={handleDeleteProfile}
          onResetActiveProfile={handleResetActiveProfile}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
        />
      )}
    </div>
  );
};

export default App;
