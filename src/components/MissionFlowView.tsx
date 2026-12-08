import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  GitBranch,
  Info,
  Lock,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import { ITEM_BY_ID, MISSIONS } from '../data';
import { CHAPTER_META, ChapterId, Mission, REGION_META, SaveProfile } from '../types/checklist';
import {
  getMissionStatus,
  getUnlockedChapterOrder,
  isChapterHiddenBySpoiler,
  isItemSatisfied,
} from '../utils/dag';
import { matchesBilingualSearch } from '../utils/search';

interface Props {
  profile: SaveProfile;
  spoilerShield: boolean;
  onToggleSpoilerShield: () => void;
  onAttemptToggleMission: (mission: Mission) => void;
  onToggleGoldObjective: (objId: string) => void;
  onToggleAllGoldForMission: (mission: Mission) => void;
  onQuickToggleItem: (itemId: string) => void;
}

const CHAPTER_ORDER: ChapterId[] = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ep1', 'ep2'];

export const MissionFlowView: React.FC<Props> = ({
  profile,
  spoilerShield,
  onToggleSpoilerShield,
  onAttemptToggleMission,
  onToggleGoldObjective,
  onToggleAllGoldForMission,
  onQuickToggleItem,
}) => {
  const [viewMode, setViewMode] = useState<'order' | 'available'>('order');
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [search, setSearch] = useState('');
  const [expandedGold, setExpandedGold] = useState<Record<string, boolean>>({});
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});

  const unlockedOrder = useMemo(
    () => getUnlockedChapterOrder(profile.checked),
    [profile.checked]
  );

  const missionMap = useMemo(
    () => Object.fromEntries(MISSIONS.map((m) => [m.id, m])),
    []
  );

  const filteredMissions = useMemo(() => {
    const hasSearch = search.trim().length > 0;
    return MISSIONS.filter((m) => {
      if (chapterFilter !== 'all' && m.chapter !== chapterFilter) return false;
      if (hasSearch && isChapterHiddenBySpoiler(m.chapter, spoilerShield, unlockedOrder)) {
        return false;
      }
      if (viewMode === 'available') {
        const st = getMissionStatus(m, profile.checked);
        if (st !== 'available') return false;
      }
      if (
        hasSearch &&
        !matchesBilingualSearch(search, m.nameTr, m.nameEn, m.giver, m.locationTr)
      ) {
        return false;
      }
      return true;
    });
  }, [chapterFilter, viewMode, profile.checked, search, spoilerShield, unlockedOrder]);

  const availableCount = useMemo(
    () => MISSIONS.filter((m) => getMissionStatus(m, profile.checked) === 'available').length,
    [profile.checked]
  );

  const completedCount = useMemo(
    () => MISSIONS.filter((m) => !m.isSpecialEdition && profile.checked[m.id]).length,
    [profile.checked]
  );

  const totalMain = useMemo(
    () => MISSIONS.filter((m) => !m.isSpecialEdition).length,
    []
  );

  const goldEarned = useMemo(
    () =>
      MISSIONS.filter(
        (m) =>
          m.hasGoldMedal &&
          m.goldObjectives.length > 0 &&
          m.goldObjectives.every((g) => Boolean(profile.goldObjectives[g.id]))
      ).length,
    [profile.goldObjectives]
  );

  const renderMissionCard = (m: Mission) => {
    const status = getMissionStatus(m, profile.checked);
    const isGoldOpen = Boolean(expandedGold[m.id]);
    const goldDoneCount = m.goldObjectives.filter((g) => profile.goldObjectives[g.id]).length;
    const isGoldComplete = m.hasGoldMedal && goldDoneCount === m.goldObjectives.length;
    const hasCritical = m.beforeWarnings.some((w) => w.severity === 'critical');

    return (
      <div key={m.id} className={`mission-card ${status}`}>
        <div className="mission-row">
          <button
            type="button"
            className={`checkbox-btn ${status === 'completed' ? 'checked' : ''}`}
            onClick={() => onAttemptToggleMission(m)}
            title={
              status === 'completed'
                ? 'Görevi tamamlanmadı olarak işaretle'
                : 'Görevi tamamlandı olarak işaretle (Uyarı kalkanı aktif!)'
            }
          >
            {status === 'completed' ? <Check size={15} /> : status === 'locked' ? <Lock size={12} color="var(--text-muted)" /> : null}
          </button>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.4rem',
                marginBottom: '0.2rem',
              }}
            >
              <span className="badge badge-muted">#{m.order}</span>
              <strong style={{ fontSize: '0.96rem' }}>{m.nameTr}</strong>
              <span className="en-sub">({m.nameEn})</span>

              {status === 'available' && <span className="badge badge-gold">Şu An Açık</span>}
              {status === 'locked' && <span className="badge badge-muted">Önkoşul Bekliyor</span>}
              {status === 'completed' && <span className="badge badge-green">Tamamlandı</span>}
              {m.isOptional && <span className="badge badge-orange">Kaçırılabilir Opsiyonel</span>}
              {m.isSpecialEdition && <span className="badge badge-blue">Special Edition</span>}
              {hasCritical && status !== 'completed' && (
                <span className="badge badge-red">🔴 PONR / Son Şans</span>
              )}
              {isGoldComplete && (
                <span className="badge badge-gold">
                  <Award size={12} /> Altın Madalya
                </span>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem',
                fontSize: '0.77rem',
                color: 'var(--text-muted)',
              }}
            >
              <span>Görev Veren: <strong>{m.giver}</strong></span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                <MapPin size={12} />
                {REGION_META[m.region].labelTr} — {m.locationTr}
              </span>
              {m.prerequisites.length > 0 && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                  <GitBranch size={12} />
                  Önkoşul:{' '}
                  {m.prerequisites
                    .map((pid) => {
                      const pm = missionMap[pid];
                      const done = Boolean(profile.checked[pid]);
                      return `${done ? '✓' : '○'} ${pm?.nameTr ?? pid}`;
                    })
                    .join(', ')}
                </span>
              )}
            </div>

            {/* 3-Layer Warning Shield */}
            {(m.beforeWarnings.length > 0 ||
              m.duringWarnings.length > 0 ||
              m.tipWarnings.length > 0) && (
              <div className="warning-stack">
                {m.beforeWarnings.map((w) => (
                  <div key={w.id} className={`warning-box ${w.severity}`}>
                    <div className="warning-title">
                      <ShieldAlert size={14} />
                      <span>🔴 ÖNCE YAP: {w.titleTr}</span>
                    </div>
                    <div className="warning-detail">{w.detailTr}</div>
                    {w.linkedItemIds && w.linkedItemIds.length > 0 && (
                      <div className="sub-checks">
                        {w.linkedItemIds.map((lid) => {
                          const entry = ITEM_BY_ID[lid];
                          const ok = isItemSatisfied(lid, profile);
                          return (
                            <button
                              key={lid}
                              type="button"
                              className={`mini-check ${ok ? 'checked' : ''}`}
                              onClick={() => onQuickToggleItem(lid)}
                              title={entry?.locationTr}
                            >
                              {ok ? <Check size={11} /> : <span>○</span>}
                              {entry ? entry.nameTr : lid}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}

                {m.duringWarnings.map((w) => (
                  <div key={w.id} className={`warning-box ${w.severity}`}>
                    <div className="warning-title">
                      <AlertTriangle size={14} />
                      <span>🟠 GÖREV İÇİNDE KAÇIRMA: {w.titleTr}</span>
                    </div>
                    <div className="warning-detail">{w.detailTr}</div>
                    {w.linkedItemIds && w.linkedItemIds.length > 0 && (
                      <div className="sub-checks">
                        {w.linkedItemIds.map((lid) => {
                          const entry = ITEM_BY_ID[lid];
                          const ok = isItemSatisfied(lid, profile);
                          return (
                            <button
                              key={lid}
                              type="button"
                              className={`mini-check ${ok ? 'checked' : ''}`}
                              onClick={() => onQuickToggleItem(lid)}
                            >
                              {ok ? <Check size={11} /> : <span>○</span>}
                              {entry ? entry.nameTr : lid}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}

                {m.tipWarnings.map((w) => (
                  <div key={w.id} className="warning-box tip">
                    <div className="warning-title">
                      <Info size={14} />
                      <span>🔵 MÜCADELE & VERİMLİLİK İPUCU: {w.titleTr}</span>
                    </div>
                    <div className="warning-detail">{w.detailTr}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Gold Medal Checklist */}
            {m.hasGoldMedal && (
              <div style={{ marginTop: '0.55rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() =>
                      setExpandedGold((prev) => ({ ...prev, [m.id]: !prev[m.id] }))
                    }
                  >
                    {isGoldOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    <Award size={13} color="var(--accent-gold)" />
                    Altın Madalya Hedefleri ({goldDoneCount}/{m.goldObjectives.length})
                  </button>
                  {isGoldOpen && (
                    <button
                      type="button"
                      className="btn btn-sm btn-gold"
                      onClick={() => onToggleAllGoldForMission(m)}
                    >
                      {isGoldComplete ? 'Tümünü Kaldır' : 'Altını Tamamla'}
                    </button>
                  )}
                </div>

                {isGoldOpen && (
                  <div
                    style={{
                      marginTop: '0.45rem',
                      padding: '0.55rem 0.7rem',
                      background: 'var(--bg-elevated)',
                      borderRadius: '8px',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.35rem',
                    }}
                  >
                    {m.goldObjectives.map((g) => {
                      const done = Boolean(profile.goldObjectives[g.id]);
                      return (
                        <label
                          key={g.id}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.45rem',
                            cursor: 'pointer',
                            fontSize: '0.79rem',
                            color: done ? 'var(--text-muted)' : 'var(--text-primary)',
                            textDecoration: done ? 'line-through' : 'none',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={done}
                            onChange={() => onToggleGoldObjective(g.id)}
                            style={{ marginTop: 3, accentColor: 'var(--accent-gold)' }}
                          />
                          <span>
                            {g.textTr}{' '}
                            <span className="en-sub">({g.textEn})</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Ana Görev Akışı & 3 Katmanlı Uyarı Kalkanı</h1>
          <p className="page-desc">
            Gerçek DAG önkoşul grafiği ile görevleri tamamladıkça yeni paralel görevler açılır.
            Kritik <strong>🔴 Önce Yap (PONR)</strong> veya <strong>🟠 Görev İçinde Kaçırma</strong>{' '}
            eksikleri varsa görev işaretlenirken kesin <strong>DUR!</strong> kalkanı devreye girer.
          </p>
        </div>
        <button type="button" className="btn btn-gold" onClick={onToggleSpoilerShield}>
          {spoilerShield ? <Eye size={15} /> : <EyeOff size={15} />}
          {spoilerShield
            ? 'Tüm Rehberi Göster (Spoiler Kalkanını Kapat)'
            : 'Spoiler Kalkanını Aç (Gelecek Bölümleri Gizle)'}
        </button>
      </div>

      {/* Quick Stats */}
      <div className="stats-strip">
        <div className="stat-tile">
          <div className="stat-label">ANA GÖREVLER</div>
          <div className="stat-value">
            {completedCount} / {totalMain}
          </div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">ŞU AN AÇIK (DAG)</div>
          <div className="stat-value" style={{ color: 'var(--accent-green)' }}>
            {availableCount} Görev
          </div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">ALTIN MADALYALAR</div>
          <div className="stat-value">{goldEarned} / 104</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">AKTİF BÖLÜM (SPOILER)</div>
          <div className="stat-value" style={{ fontSize: '0.95rem' }}>
            {spoilerShield
              ? CHAPTER_META[CHAPTER_ORDER[unlockedOrder - 1]]?.labelTr
              : 'Tüm Bölümler Açık'}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <button
          className={`tab-pill ${viewMode === 'order' ? 'active' : ''}`}
          onClick={() => setViewMode('order')}
        >
          Önerilen True %100 Sırası
        </button>
        <button
          className={`tab-pill ${viewMode === 'available' ? 'active' : ''}`}
          onClick={() => setViewMode('available')}
        >
          Sadece Şu An Açık Olanlar ({availableCount})
        </button>

        <select
          className="select-input"
          value={chapterFilter}
          onChange={(e) => setChapterFilter(e.target.value as ChapterId | 'all')}
        >
          <option value="all">Tüm Bölümler (Ch 1 – Epilogue 2)</option>
          {CHAPTER_ORDER.map((cid) => (
            <option key={cid} value={cid}>
              {CHAPTER_META[cid].labelTr}
            </option>
          ))}
        </select>

        <input
          className="search-input"
          style={{ flex: '1 1 200px', paddingLeft: '0.75rem' }}
          placeholder="Görev ara (TR / EN)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Grouped by Chapter */}
      {CHAPTER_ORDER.map((cid) => {
        const chMissions = filteredMissions.filter((m) => m.chapter === cid);
        if (chMissions.length === 0) return null;
        const meta = CHAPTER_META[cid];
        const hiddenBySpoiler = isChapterHiddenBySpoiler(cid, spoilerShield, unlockedOrder);
        const chDone = chMissions.filter((m) => profile.checked[m.id]).length;
        const isCollapsed = Boolean(collapsedChapters[cid]);

        if (hiddenBySpoiler) {
          return (
            <div key={cid} className="spoiler-blur-card">
              <Lock size={22} color="var(--accent-gold)" />
              <h3 className="font-display" style={{ margin: '0.4rem 0 0.25rem' }}>
                {meta.labelTr} — Spoiler Kalkanı ile Kilitli ({chMissions.length} görev)
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0 0 0.7rem' }}>
                Önceki bölümdeki ana görevleri tamamladıkça bu bölüm otomatik açılır.
              </p>
              <button className="btn btn-sm btn-gold" onClick={onToggleSpoilerShield}>
                <Eye size={14} /> Tüm Rehberi Göster
              </button>
            </div>
          );
        }

        return (
          <section key={cid} style={{ marginBottom: '1.15rem' }}>
            <button
              type="button"
              className="chapter-header-btn"
              onClick={() =>
                setCollapsedChapters((prev) => ({ ...prev, [cid]: !prev[cid] }))
              }
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                {isCollapsed ? <ChevronRight size={18} /> : <ChevronDown size={18} />}
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: meta.color,
                    display: 'inline-block',
                  }}
                />
                <span className="font-display" style={{ fontWeight: 700, fontSize: '1.02rem' }}>
                  {meta.labelTr}
                </span>
                <span className="en-sub">({meta.campTr})</span>
              </div>
              <span className="badge badge-gold">
                {chDone} / {chMissions.length} Tamamlandı
              </span>
            </button>

            {!isCollapsed && <div>{chMissions.map(renderMissionCard)}</div>}
          </section>
        );
      })}
    </div>
  );
};
