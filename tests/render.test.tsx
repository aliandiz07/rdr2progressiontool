import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { ChallengesView } from '../src/components/ChallengesView';
import { CompendiumView } from '../src/components/CompendiumView';
import { CraftingCampView } from '../src/components/CraftingCampView';
import { MissionFlowView } from '../src/components/MissionFlowView';
import { ProfileModal } from '../src/components/ProfileModal';
import { RegionExplorerView } from '../src/components/RegionExplorerView';
import { SmartHuntingView } from '../src/components/SmartHuntingView';
import { StopConfirmModal } from '../src/components/StopConfirmModal';
import { WorldSideView } from '../src/components/WorldSideView';
import { MISSIONS } from '../src/data';
import { getBlockingWarningsForMission } from '../src/utils/dag';
import { computeProgress } from '../src/utils/progress';
import { createDefaultState } from '../src/utils/storage';

const noop = () => undefined;

describe('React Bileşen Render Doğrulaması (Tüm Görünümler)', () => {
  const state = createDefaultState();
  const profile = state.profiles[0];
  const progress = computeProgress(profile);

  it('Ana App kabuğu, MissionFlowView ve DUR! modalı sıfır hata ile render edilir', () => {
    const appHtml = renderToString(<App />);
    expect(appHtml).toContain('RDR2 TRUE %100');
    expect(appHtml).toContain('Ana Görev Akışı');
    expect(appHtml).toContain('Batıdan Gelen Kanun Kaçakları');
    // Spoiler shield default ON should lock Chapter 2 initially
    expect(appHtml).toContain('Spoiler Kalkanı ile Kilitli');

    const cornwall = MISSIONS.find((m) => m.id === 'ch1-05')!;
    const blockers = getBlockingWarningsForMission(cornwall, profile);
    const stopHtml = renderToString(
      <StopConfirmModal
        mission={cornwall}
        blockers={blockers}
        profile={profile}
        onQuickToggleItem={noop}
        onConfirmProceed={noop}
        onCancel={noop}
      />
    );
    expect(stopHtml).toContain('DUR! KAÇIRILABİLİR İÇERİK UYARISI');
    expect(stopHtml).toContain('Mining Company Letter to Cornwall');
  });

  it('MissionFlowView Spoiler Kalkanı kapalıyken tüm bölümleri render eder', () => {
    const html = renderToString(
      <MissionFlowView
        profile={profile}
        spoilerShield={false}
        onToggleSpoilerShield={noop}
        onAttemptToggleMission={noop}
        onToggleGoldObjective={noop}
        onToggleAllGoldForMission={noop}
        onQuickToggleItem={noop}
      />
    );
    expect(html).toContain('Bölüm 5: Guarma');
    expect(html).toContain('Epilogue 2');
    expect(html).toContain('Amerikan Zehri');
  });

  it('SmartHuntingView, RegionExplorerView, CompendiumView, CraftingCampView, ChallengesView, WorldSideView ve ProfileModal render edilir', () => {
    expect(
      renderToString(
        <SmartHuntingView
          profile={profile}
          onUpdateInventory={noop}
          onSetInventory={noop}
          onToggleCraftable={noop}
        />
      )
    ).toContain('Akıllı Avcılık &amp; Post Sayacı');

    expect(
      renderToString(
        <RegionExplorerView
          profile={profile}
          spoilerShield={false}
          onQuickToggleItem={noop}
        />
      )
    ).toContain('rdr2map.com');

    expect(
      renderToString(
        <CompendiumView
          profile={profile}
          onToggleChecked={noop}
          onToggleAnimalAction={noop}
          onToggleAnimalAll={noop}
          onToggleHorseCoat={noop}
          onToggleCardSet={noop}
        />
      )
    ).toContain('560/560');

    expect(
      renderToString(<CraftingCampView profile={profile} onToggleChecked={noop} />)
    ).toContain('Tuzakçı (159)');

    const challengesHtml = renderToString(
      <ChallengesView
        profile={profile}
        onToggleChecked={noop}
        onToggleHerbalist9Plant={noop}
        onResetHerbalist9={noop}
      />
    );
    expect(challengesHtml).toContain('Herbalist 9');
    expect(challengesHtml).toContain('İpucu:');
    expect(challengesHtml).toContain('bandana takarak');

    const worldHtml = renderToString(
      <WorldSideView
        profile={profile}
        onToggleChecked={noop}
        onToggleStrangerPart={noop}
      />
    );
    expect(worldHtml).toContain('Yabancı Görevleri');
    expect(worldHtml).toContain('Bölümleri &amp; Bekleme Sürelerini Göster');
    expect(worldHtml).toContain('Tüm Bölümleri Aç');

    expect(
      renderToString(
        <ProfileModal
          state={state}
          progress={progress}
          initialTab="progress"
          onClose={noop}
          onSelectProfile={noop}
          onCreateProfile={noop}
          onDuplicateProfile={noop}
          onRenameProfile={noop}
          onDeleteProfile={noop}
          onResetActiveProfile={noop}
          onExportJson={noop}
          onImportJson={() => ({ ok: true })}
        />
      )
    ).toContain('Best in the West');
  });
});
