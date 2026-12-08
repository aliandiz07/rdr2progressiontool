import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Trophy,
} from 'lucide-react';
import {
  BOUNTIES,
  CAMP_REQUESTS,
  COMPANION_ACTIVITIES,
  DINOSAUR_BONES,
  DOCUMENT_ARCHIVE,
  DREAMCATCHERS,
  GRAVES,
  HATS_AND_MASKS,
  HIDDEN_MAPS,
  LEGENDARY_ANIMALS,
  LEGENDARY_FISH,
  MISSABLE_DOCUMENTS,
  OFFICIAL_100_PLAYER_CHECKS,
  POIS,
  RANDOM_ENCOUNTERS,
  ROBBERIES,
  ROCK_CARVINGS,
  SHACKS_BONUS,
  SHACKS_OFFICIAL,
  STRANGER_MISSIONS,
  TREASURE_MAPS,
  WORLD_LOOT,
} from '../data';
import {
  ArchiveDocCategory,
  CHAPTER_META,
  CollectibleEntry,
  REGION_META,
  SaveProfile,
  WorldLootCategory,
} from '../types/checklist';
import { getRdr2MapUrl, matchesBilingualSearch } from '../utils/search';
import { isStrangerPartChecked, isTreasureStepChecked } from '../utils/sync';

export type WorldTab =
  | 'strangers'
  | 'camp-requests'
  | 'companion'
  | 'hats-masks'
  | 'documents'
  | 'documents-archive'
  | 'world-loot'
  | 'collectibles'
  | 'bounties'
  | 'pois'
  | 'shacks'
  | 'robberies'
  | 'legendaries'
  | 'random'
  | 'official-misc';

const LOOT_CATEGORY_LABELS: Record<WorldLootCategory, string> = {
  gold: 'Altın Külçe / Parça',
  pamphlet: 'Ücretsiz Broşür',
  unique: 'Benzersiz Eşya',
  elixir: 'Stat İksiri',
  'lockbox-stash': 'Kilitli Kutu / Zula',
  'special-spot': 'Özel Nokta',
};

const DOC_ARCHIVE_LABELS: Record<ArchiveDocCategory, string> = {
  letter: 'Mektup (Letter)',
  note: 'Not (Note)',
  book: 'Kitap (Book)',
  photograph: 'Fotoğraf (Photograph)',
  handbill: 'El İlanı / Kartvizit',
  newspaper: 'Gazete (Newspaper)',
  map: 'Harita (Map)',
};

interface Props {
  profile: SaveProfile;
  initialTab?: WorldTab;
  onToggleChecked: (id: string) => void;
  onToggleStrangerPart?: (strangerId: string, partId: string) => void;
  onToggleTreasureStep?: (treasureId: string, stepId: string) => void;
}

export const WorldSideView: React.FC<Props> = ({
  profile,
  initialTab = 'strangers',
  onToggleChecked,
  onToggleStrangerPart,
  onToggleTreasureStep,
}) => {
  const [tab, setTab] = useState<WorldTab>(initialTab);
  const [search, setSearch] = useState('');
  const [onlyUnchecked, setOnlyUnchecked] = useState(false);
  const [onlyMissable, setOnlyMissable] = useState(false);
  const [expandedStrangers, setExpandedStrangers] = useState<Record<string, boolean>>({});
  const [expandedTreasures, setExpandedTreasures] = useState<Record<string, boolean>>({});
  const [lootCategoryFilter, setLootCategoryFilter] = useState<'all' | WorldLootCategory>('all');
  const [docCategoryFilter, setDocCategoryFilter] = useState<'all' | ArchiveDocCategory>('all');

  const toggleExpandStranger = (id: string) => {
    setExpandedStrangers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExpandTreasure = (id: string) => {
    setExpandedTreasures((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllStrangers = () => {
    const all: Record<string, boolean> = {};
    for (const s of STRANGER_MISSIONS) all[s.id] = true;
    setExpandedStrangers(all);
  };

  const collapseAllStrangers = () => {
    setExpandedStrangers({});
  };

  const totalStrangerParts = STRANGER_MISSIONS.reduce((acc, s) => acc + s.parts.length, 0);
  const doneStrangerParts = STRANGER_MISSIONS.reduce(
    (acc, s) =>
      acc + s.parts.filter((p) => isStrangerPartChecked(profile, s, p.id)).length,
    0
  );

  const cnt = (arr: { id: string }[]) => arr.filter((x) => profile.checked[x.id]).length;

  const TABS: { id: WorldTab; label: string }[] = [
    { id: 'strangers', label: `Yabancı Görevleri (${cnt(STRANGER_MISSIONS)}/${STRANGER_MISSIONS.length})` },
    { id: 'camp-requests', label: `Kamp İstekleri (${cnt(CAMP_REQUESTS)}/22)` },
    { id: 'companion', label: `Yoldaş Aktiviteleri (${cnt(COMPANION_ACTIVITIES)}/${COMPANION_ACTIVITIES.length})` },
    { id: 'hats-masks', label: `Şapkalar & Maskeler (${cnt(HATS_AND_MASKS)}/${HATS_AND_MASKS.length})` },
    { id: 'documents', label: `Kaçırılabilir Belgeler (${cnt(MISSABLE_DOCUMENTS)}/${MISSABLE_DOCUMENTS.length})` },
    { id: 'documents-archive', label: `Belgeler Arşivi (${cnt(DOCUMENT_ARCHIVE)}/${DOCUMENT_ARCHIVE.length})` },
    { id: 'world-loot', label: `Dünya Ganimetleri / Kilitli Kutular & Tarifler (${cnt(WORLD_LOOT)}/${WORLD_LOOT.length})` },
    { id: 'collectibles', label: `Kemik/Oyma/Rüya/Mezar/Hazine` },
    { id: 'bounties', label: `Ödül Avları (${cnt(BOUNTIES)}/14)` },
    { id: 'pois', label: `Günlük Çizimleri / POI (${cnt(POIS)}/50)` },
    { id: 'shacks', label: `Kulübeler (${cnt([...SHACKS_OFFICIAL, ...SHACKS_BONUS])}/39)` },
    { id: 'robberies', label: `Soygunlar (${cnt(ROBBERIES)}/11)` },
    { id: 'legendaries', label: `Efsanevi Hayvan & Balık (${cnt([...LEGENDARY_ANIMALS, ...LEGENDARY_FISH])}/31)` },
    { id: 'random', label: `Rastgele Karşılaşmalar (${cnt(RANDOM_ENCOUNTERS)}/${RANDOM_ENCOUNTERS.length})` },
    { id: 'official-misc', label: `Resmi %100 Oyuncu & Çeşitli (${cnt(OFFICIAL_100_PLAYER_CHECKS)}/${OFFICIAL_100_PLAYER_CHECKS.length})` },
  ];

  const renderGenericCard = (item: {
    id: string;
    nameTr: string;
    nameEn: string;
    locationTr?: string;
    notesTr?: string;
    region?: keyof typeof REGION_META;
    chapter?: keyof typeof CHAPTER_META;
    missable?: boolean;
    missableNoteTr?: string | null;
    extraBadges?: string[];
    extraLine?: string;
  }) => {
    const done = Boolean(profile.checked[item.id]);
    return (
      <div
        key={item.id}
        className={`item-card ${done ? 'done' : ''} ${item.missable ? 'missable-border' : ''}`}
      >
        <button
          type="button"
          className={`checkbox-btn ${done ? 'checked' : ''}`}
          onClick={() => onToggleChecked(item.id)}
        >
          {done && <Check size={14} />}
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.87rem' }}>
            {item.nameTr} <span className="en-sub">({item.nameEn})</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem', marginTop: '0.22rem' }}>
            {item.missable && <span className="badge badge-red">KAÇIRILABİLİR!</span>}
            {item.chapter && <span className="badge badge-gold">{CHAPTER_META[item.chapter].labelTr.split(':')[0]}</span>}
            {item.region && <span className="badge badge-blue">{REGION_META[item.region].labelTr}</span>}
            {item.extraBadges?.map((b) => (
              <span key={b} className="badge badge-muted">
                {b}
              </span>
            ))}
          </div>
          {item.locationTr && (
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {item.locationTr}{' '}
              <a
                href={getRdr2MapUrl(item.nameEn)}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.12rem' }}
              >
                Harita <ExternalLink size={10} />
              </a>
            </div>
          )}
          {item.notesTr && item.notesTr !== item.locationTr && (
            <div className="item-note">
              <strong>Not / Loot:</strong> {item.notesTr}
            </div>
          )}
          {item.extraLine && (
            <div style={{ fontSize: '0.74rem', color: 'var(--accent-gold)', marginTop: '0.2rem' }}>
              {item.extraLine}
            </div>
          )}
          {item.missableNoteTr && item.missableNoteTr !== item.locationTr && (
            <div style={{ fontSize: '0.74rem', color: 'var(--accent-red)', marginTop: '0.2rem', fontWeight: 600 }}>
              ⚠️ {item.missableNoteTr}
            </div>
          )}
        </div>
      </div>
    );
  };

  const passFilters = (
    item: { id: string; nameTr: string; nameEn: string; locationTr?: string; notesTr?: string; missable?: boolean },
    extraText = ''
  ) => {
    if (onlyUnchecked && profile.checked[item.id]) return false;
    if (onlyMissable && !item.missable) return false;
    return matchesBilingualSearch(search, item.nameTr, item.nameEn, item.locationTr, item.notesTr, extraText);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Yan Görevler, Kaçırılabilirler & Dünya Keşfi</h1>
          <p className="page-desc">
            Yabancı görevleri, kamp eşya istekleri, yoldaş aktiviteleri, 42+11 şapka & 8 maske,
            36 kaçırılabilir belge, 14 doğrulanmış ödül avı, 50 POI, 39 kulübe, soygunlar ve rastgele karşılaşmalar.
          </p>
        </div>
      </div>

      <div className="tab-strip">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-pill ${tab === t.id ? 'active' : ''}`}
            onClick={() => {
              setTab(t.id);
              setSearch('');
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="filter-bar">
        <input
          className="search-input"
          style={{ flex: '1 1 220px', paddingLeft: '0.75rem' }}
          placeholder="Türkçe veya İngilizce ad / konum ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={onlyUnchecked}
            onChange={(e) => setOnlyUnchecked(e.target.checked)}
            style={{ accentColor: 'var(--accent-gold)' }}
          />
          Sadece Eksikler
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={onlyMissable}
            onChange={(e) => setOnlyMissable(e.target.checked)}
            style={{ accentColor: 'var(--accent-red)' }}
          />
          Sadece Kaçırılabilirler
        </label>
      </div>

      {tab === 'strangers' && (() => {
        const filteredStrangers = STRANGER_MISSIONS.filter((s) => {
          const partsSearchText = s.parts
            .map(
              (p) =>
                `${p.partLabelTr} ${p.partLabelEn} ${p.titleTr} ${p.titleEn} ${p.waitTimeTr} ${p.locationTr} ${p.whatToDoTr} ${p.missableNoteTr ?? ''} ${p.rewardTr ?? ''}`
            )
            .join(' ');
          return passFilters(
            s,
            `${s.availabilityTr} ${s.partsTr} ${s.missableNoteTr ?? ''} ${partsSearchText}`
          );
        });
        const hasSearch = search.trim().length > 0;

        return (
          <div>
            <div className="stranger-toolbar">
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--accent-gold)' }}>
                  {cnt(STRANGER_MISSIONS)}/{STRANGER_MISSIONS.length} Yabancı Görevi
                </strong>{' '}
                ·{' '}
                <strong>
                  {doneStrangerParts}/{totalStrangerParts} Bölüm (Part)
                </strong>{' '}
                tamamlandı.{' '}
                <span style={{ color: 'var(--text-muted)' }}>
                  Tüm bölümleri işaretlediğinde görev otomatik tamamlanır.
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn" onClick={expandAllStrangers}>
                  Tüm Bölümleri Aç
                </button>
                <button type="button" className="btn" onClick={collapseAllStrangers}>
                  Tümünü Daralt
                </button>
              </div>
            </div>

            <div className="stranger-list">
              {filteredStrangers.map((s) => {
                const done = Boolean(profile.checked[s.id]);
                const partCount = s.parts.length;
                const doneParts = s.parts.filter((p) =>
                  isStrangerPartChecked(profile, s, p.id)
                ).length;
                const isExpanded = hasSearch || Boolean(expandedStrangers[s.id]);
                const pct = partCount > 0 ? Math.round((doneParts / partCount) * 100) : 0;

                return (
                  <div
                    key={s.id}
                    className={`stranger-card ${done ? 'done' : ''} ${
                      s.missable ? 'missable-border' : ''
                    }`}
                  >
                    <div className="stranger-card-top">
                      <button
                        type="button"
                        className={`checkbox-btn ${done ? 'checked' : ''}`}
                        title={
                          done
                            ? 'Tüm görevin ve bölümlerinin işaretini kaldır'
                            : 'Görevi ve tüm bölümlerini tamamlandı olarak işaretle'
                        }
                        onClick={() => onToggleChecked(s.id)}
                      >
                        {done && <Check size={14} />}
                      </button>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                          {s.nameTr} <span className="en-sub">({s.nameEn})</span>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.28rem',
                            marginTop: '0.28rem',
                          }}
                        >
                          {s.missable && <span className="badge badge-red">KAÇIRILABİLİR!</span>}
                          {s.arthurOnly && (
                            <span className="badge badge-red">SADECE ARTHUR!</span>
                          )}
                          {s.chapter && (
                            <span className="badge badge-gold">
                              {CHAPTER_META[s.chapter].labelTr.split(':')[0]}
                            </span>
                          )}
                          {s.region && (
                            <span className="badge badge-blue">
                              {REGION_META[s.region].labelTr}
                            </span>
                          )}
                          <span
                            className={`badge ${
                              doneParts === partCount && partCount > 0
                                ? 'badge-green'
                                : doneParts > 0
                                ? 'badge-gold'
                                : 'badge-muted'
                            }`}
                          >
                            {doneParts}/{partCount} Bölüm
                          </span>
                          {!s.arthurOnly && (
                            <span className="badge badge-muted">{s.availabilityTr}</span>
                          )}
                        </div>

                        {s.locationTr && (
                          <div
                            style={{
                              fontSize: '0.78rem',
                              color: 'var(--text-secondary)',
                              marginTop: '0.32rem',
                            }}
                          >
                            {s.locationTr}{' '}
                            <a
                              href={getRdr2MapUrl(s.nameEn)}
                              target="_blank"
                              rel="noreferrer"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.12rem',
                              }}
                            >
                              Harita <ExternalLink size={10} />
                            </a>
                          </div>
                        )}

                        <div
                          style={{
                            fontSize: '0.76rem',
                            color: 'var(--accent-gold)',
                            marginTop: '0.22rem',
                          }}
                        >
                          Bölümler: {s.partsTr}
                        </div>

                        {s.missableNoteTr && (
                          <div
                            style={{
                              fontSize: '0.77rem',
                              color: 'var(--accent-red)',
                              marginTop: '0.26rem',
                              fontWeight: 600,
                            }}
                          >
                            ⚠️ {s.missableNoteTr}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="stranger-parts-bar">
                      <button
                        type="button"
                        className="stranger-parts-toggle"
                        aria-expanded={isExpanded}
                        onClick={() => toggleExpandStranger(s.id)}
                      >
                        {isExpanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                        <span>
                          {isExpanded
                            ? `Bölümleri Gizle (${doneParts}/${partCount})`
                            : `Bölümleri & Bekleme Sürelerini Göster (${doneParts}/${partCount})`}
                        </span>
                      </button>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          flex: '0 1 180px',
                          minWidth: '120px',
                        }}
                      >
                        <div className="progress-track" style={{ flex: 1 }}>
                          <div
                            className={`progress-fill ${pct === 100 ? 'green' : ''}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            color: pct === 100 ? 'var(--accent-green)' : 'var(--text-muted)',
                            minWidth: '2.4rem',
                            textAlign: 'right',
                          }}
                        >
                          %{pct}
                        </span>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="stranger-parts-panel">
                        {s.parts.map((part) => {
                          const partDone = isStrangerPartChecked(profile, s, part.id);
                          return (
                            <div
                              key={part.id}
                              className={`stranger-part-row ${partDone ? 'done' : ''} ${
                                part.missableNoteTr ? 'has-missable' : ''
                              }`}
                            >
                              <button
                                type="button"
                                className={`checkbox-btn ${partDone ? 'checked' : ''}`}
                                aria-label={`${s.nameTr} — ${part.partLabelTr}: ${part.titleTr}`}
                                onClick={() =>
                                  onToggleStrangerPart
                                    ? onToggleStrangerPart(s.id, part.id)
                                    : onToggleChecked(s.id)
                                }
                              >
                                {partDone && <Check size={14} />}
                              </button>

                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>
                                  <span style={{ color: 'var(--accent-gold)' }}>
                                    {part.partLabelTr}
                                  </span>{' '}
                                  — {part.titleTr}{' '}
                                  <span className="en-sub">
                                    ({part.partLabelEn} · {part.titleEn})
                                  </span>
                                </div>

                                <div className="stranger-wait-pill">
                                  <Clock size={12} style={{ flexShrink: 0 }} />
                                  <span>{part.waitTimeTr}</span>
                                </div>

                                <div className="stranger-part-loc">
                                  <MapPin
                                    size={12}
                                    style={{
                                      verticalAlign: '-2px',
                                      marginRight: '0.25rem',
                                      color: 'var(--accent-gold)',
                                    }}
                                  />
                                  <strong>Konum:</strong> {part.locationTr}{' '}
                                  <a
                                    href={getRdr2MapUrl(`${s.nameEn} ${part.titleEn}`)}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.12rem',
                                    }}
                                  >
                                    Harita <ExternalLink size={10} />
                                  </a>
                                </div>

                                <div className="stranger-part-desc">
                                  <strong>Ne Yapılacak:</strong> {part.whatToDoTr}
                                </div>

                                {part.missableNoteTr && (
                                  <div className="stranger-part-missable">
                                    <AlertTriangle
                                      size={13}
                                      style={{
                                        verticalAlign: '-2px',
                                        marginRight: '0.3rem',
                                        color: 'var(--accent-red)',
                                      }}
                                    />
                                    {part.missableNoteTr}
                                  </div>
                                )}

                                {part.rewardTr && (
                                  <div className="stranger-part-reward">
                                    <Trophy
                                      size={12}
                                      style={{
                                        verticalAlign: '-2px',
                                        marginRight: '0.28rem',
                                      }}
                                    />
                                    Ödül: {part.rewardTr}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {tab === 'camp-requests' && (
        <div className="item-grid">
          {CAMP_REQUESTS.filter((r) => passFilters(r, r.triggerTipTr + ' ' + r.requester)).map((r) =>
            renderGenericCard({
              ...r,
              locationTr: r.triggerTipTr,
              extraBadges: [r.availabilityTr, `Ödül: ${r.rewardTr}`],
            })
          )}
        </div>
      )}

      {tab === 'companion' && (
        <div className="item-grid">
          {COMPANION_ACTIVITIES.filter((a) => passFilters(a, a.ponrTr + ' ' + a.companion)).map((a) =>
            renderGenericCard({
              ...a,
              locationTr: a.ponrTr,
              extraBadges: [a.activityTypeTr, ...(a.isSpecialEdition ? ['Special Edition'] : [])],
            })
          )}
        </div>
      )}

      {tab === 'hats-masks' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {(
            [
              ['stolen', 'Çalınabilir & Kalıcı Kaydedilebilir Şapkalar (40 + 2 Epilogue 1 John Şapkası)'],
              ['found', 'Dünyada Bulunabilir Şapkalar (11)'],
              ['mask', 'Maskeler (8 — Cat Skull Mask Dahil!)'],
            ] as const
          ).map(([htype, title]) => {
            const list = HATS_AND_MASKS.filter((h) => h.hatType === htype && passFilters(h));
            if (list.length === 0) return null;
            return (
              <div key={htype}>
                <h3 className="font-display" style={{ fontSize: '1rem', margin: '0 0 0.45rem' }}>
                  {title}
                </h3>
                <div className="item-grid">{list.map((h) => renderGenericCard(h))}</div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'documents' && (
        <div className="item-grid">
          {MISSABLE_DOCUMENTS.filter((d) => passFilters(d, d.availabilityTr)).map((d) =>
            renderGenericCard({
              ...d,
              extraBadges: [d.availabilityTr],
            })
          )}
        </div>
      )}

      {tab === 'documents-archive' && (() => {
        const docCategories = Object.keys(DOC_ARCHIVE_LABELS) as ArchiveDocCategory[];
        const filteredDocs = DOCUMENT_ARCHIVE.filter((d) => {
          if (docCategoryFilter !== 'all' && d.docCategory !== docCategoryFilter) return false;
          return passFilters(
            d,
            `${d.availabilityTr ?? ''} ${DOC_ARCHIVE_LABELS[d.docCategory]} ${d.docCategory}`
          );
        });
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              <button
                type="button"
                className={`tab-pill ${docCategoryFilter === 'all' ? 'active' : ''}`}
                onClick={() => setDocCategoryFilter('all')}
              >
                Tümü ({DOCUMENT_ARCHIVE.length})
              </button>
              {docCategories.map((cat) => {
                const countInCat = DOCUMENT_ARCHIVE.filter((d) => d.docCategory === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`tab-pill ${docCategoryFilter === cat ? 'active' : ''}`}
                    onClick={() => setDocCategoryFilter(cat)}
                  >
                    {DOC_ARCHIVE_LABELS[cat]} ({countInCat})
                  </button>
                );
              })}
            </div>
            <div className="item-grid">
              {filteredDocs.map((d) =>
                renderGenericCard({
                  ...d,
                  missable: false,
                  extraBadges: [
                    DOC_ARCHIVE_LABELS[d.docCategory],
                    ...(d.availabilityTr ? [d.availabilityTr] : []),
                  ],
                })
              )}
            </div>
          </div>
        );
      })()}

      {tab === 'world-loot' && (() => {
        const lootCategories = Object.keys(LOOT_CATEGORY_LABELS) as WorldLootCategory[];
        const filteredLoot = WORLD_LOOT.filter((w) => {
          if (lootCategoryFilter !== 'all' && w.lootCategory !== lootCategoryFilter) return false;
          return passFilters(
            w,
            `${w.rewardTr ?? ''} ${LOOT_CATEGORY_LABELS[w.lootCategory]} ${w.lootCategory}`
          );
        });
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              <button
                type="button"
                className={`tab-pill ${lootCategoryFilter === 'all' ? 'active' : ''}`}
                onClick={() => setLootCategoryFilter('all')}
              >
                Tümü ({WORLD_LOOT.length})
              </button>
              {lootCategories.map((cat) => {
                const countInCat = WORLD_LOOT.filter((w) => w.lootCategory === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`tab-pill ${lootCategoryFilter === cat ? 'active' : ''}`}
                    onClick={() => setLootCategoryFilter(cat)}
                  >
                    {LOOT_CATEGORY_LABELS[cat]} ({countInCat})
                  </button>
                );
              })}
            </div>
            <div className="item-grid">
              {filteredLoot.map((w) =>
                renderGenericCard({
                  ...w,
                  extraBadges: [LOOT_CATEGORY_LABELS[w.lootCategory]],
                  extraLine: w.rewardTr ? `🏆 Ödül / İçerik: ${w.rewardTr}` : undefined,
                })
              )}
            </div>
          </div>
        );
      })()}

      {tab === 'collectibles' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          {[
            { title: `30 Dinozor Kemiği (${cnt(DINOSAUR_BONES)}/30)`, items: DINOSAUR_BONES },
            { title: `20 Rüya Kapanı — Ödül: Elysian Pool Antik Ok Ucu (${cnt(DREAMCATCHERS)}/20)`, items: DREAMCATCHERS },
            { title: `10 Kaya Oyması — Francis Sinclair (${cnt(ROCK_CARVINGS)}/10)`, items: ROCK_CARVINGS },
            { title: `9 Mezar — Paying Respects (${cnt(GRAVES)}/9)`, items: GRAVES },
            { title: `9 Hazine Haritası Zinciri (${cnt(TREASURE_MAPS)}/9)`, items: TREASURE_MAPS },
            { title: `Gizli Haritalar (${cnt(HIDDEN_MAPS)}/${HIDDEN_MAPS.length})`, items: HIDDEN_MAPS },
          ].map((sec) => {
            const filtered = sec.items.filter((i) => {
              const stepsText = (i.steps ?? [])
                .map((st) => `${st.titleTr} ${st.titleEn} ${st.locationTr} ${st.rewardTr ?? ''}`)
                .join(' ');
              return passFilters(i, `${i.rewardTr ?? ''} ${stepsText}`);
            });
            if (filtered.length === 0) return null;
            return (
              <div key={sec.title}>
                <h3 className="font-display" style={{ fontSize: '1rem', margin: '0 0 0.45rem' }}>
                  {sec.title}
                </h3>
                <div className="item-grid">
                  {filtered.map((i: CollectibleEntry) => {
                    const steps = i.steps ?? [];
                    if (steps.length === 0) {
                      return renderGenericCard({
                        ...i,
                        extraLine: i.rewardTr ? `🏆 Ödül: ${i.rewardTr}` : undefined,
                      });
                    }
                    const done = Boolean(profile.checked[i.id]);
                    const doneSteps = steps.filter((st) =>
                      isTreasureStepChecked(profile, i, st.id)
                    ).length;
                    const isExpanded = Boolean(expandedTreasures[i.id]);
                    return (
                      <div
                        key={i.id}
                        className={`item-card ${done ? 'done' : ''} ${i.missable ? 'missable-border' : ''}`}
                      >
                        <button
                          type="button"
                          className={`checkbox-btn ${done ? 'checked' : ''}`}
                          onClick={() => onToggleChecked(i.id)}
                        >
                          {done && <Check size={14} />}
                        </button>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.87rem' }}>
                            {i.nameTr} <span className="en-sub">({i.nameEn})</span>
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem', marginTop: '0.22rem' }}>
                            {i.missable && <span className="badge badge-red">KAÇIRILABİLİR!</span>}
                            {i.chapter && (
                              <span className="badge badge-gold">
                                {CHAPTER_META[i.chapter].labelTr.split(':')[0]}
                              </span>
                            )}
                            {i.region && (
                              <span className="badge badge-blue">{REGION_META[i.region].labelTr}</span>
                            )}
                            <span className="badge badge-muted">
                              {doneSteps}/{steps.length} Adım
                            </span>
                          </div>
                          {i.locationTr && (
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                              {i.locationTr}{' '}
                              <a
                                href={getRdr2MapUrl(i.nameEn)}
                                target="_blank"
                                rel="noreferrer"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.12rem' }}
                              >
                                Harita <ExternalLink size={10} />
                              </a>
                            </div>
                          )}
                          {i.notesTr && i.notesTr !== i.locationTr && (
                            <div className="item-note">
                              <strong>Not / Loot:</strong> {i.notesTr}
                            </div>
                          )}
                          {i.rewardTr && (
                            <div style={{ fontSize: '0.74rem', color: 'var(--accent-gold)', marginTop: '0.2rem' }}>
                              🏆 Ödül: {i.rewardTr}
                            </div>
                          )}
                          <div style={{ marginTop: '0.35rem' }}>
                            <button
                              type="button"
                              className="btn btn-sm"
                              aria-expanded={isExpanded}
                              onClick={() => toggleExpandTreasure(i.id)}
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                            >
                              {isExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                              {isExpanded
                                ? 'Adımları Gizle'
                                : `Adımları Göster (${doneSteps}/${steps.length})`}
                            </button>
                          </div>
                          {isExpanded && (
                            <div
                              className="treasure-steps-panel"
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.35rem',
                                marginTop: '0.5rem',
                                paddingTop: '0.45rem',
                                borderTop: '1px solid var(--border-subtle)',
                              }}
                            >
                              {steps.map((st) => {
                                const stepDone = isTreasureStepChecked(profile, i, st.id);
                                return (
                                  <div
                                    key={st.id}
                                    className={`treasure-step-row ${stepDone ? 'done' : ''}`}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'flex-start',
                                      gap: '0.45rem',
                                      fontSize: '0.76rem',
                                    }}
                                  >
                                    <button
                                      type="button"
                                      className={`checkbox-btn ${stepDone ? 'checked' : ''}`}
                                      aria-label={`${st.stepNumber}. ${st.titleTr}`}
                                      onClick={() => onToggleTreasureStep?.(i.id, st.id)}
                                    >
                                      {stepDone && <Check size={12} />}
                                    </button>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                      <div style={{ fontWeight: 600 }}>
                                        {st.stepNumber}. {st.titleTr}{' '}
                                        <span className="en-sub">({st.titleEn})</span>
                                      </div>
                                      <div style={{ color: 'var(--text-secondary)' }}>
                                        {st.locationTr}
                                      </div>
                                      {st.rewardTr && (
                                        <div style={{ color: 'var(--accent-gold)', fontSize: '0.72rem' }}>
                                          🏆 {st.rewardTr}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'bounties' && (
        <div>
          <div className="warning-box critical" style={{ marginBottom: '0.85rem' }}>
            <div className="warning-title">🔴 KRİTİK: Anthony Foreman Ödül Avı (Bölüm 4 Seçimi!)</div>
            <div className="warning-detail">
              Bölüm 4 &ldquo;No, No and Thrice, No&rdquo; görevinde Anthony Foreman&apos;ı KESİNLİKLE ÖLDÜRME,
              serbest bırak! Aksi halde Epilogue Saint Denis ödül avı kalıcı olarak kapanır.
            </div>
          </div>
          <div className="item-grid">
            {BOUNTIES.filter((b) => passFilters(b)).map((b) =>
              renderGenericCard({
                ...b,
                extraBadges: b.rewardTr ? [`Ödül: ${b.rewardTr}`] : [],
              })
            )}
          </div>
        </div>
      )}

      {tab === 'pois' && (
        <div className="item-grid">
          {POIS.filter((p) => passFilters(p)).map((p) => renderGenericCard(p))}
        </div>
      )}

      {tab === 'shacks' && (() => {
        const offList = SHACKS_OFFICIAL.filter((s) => passFilters(s));
        const bonList = SHACKS_BONUS.filter((s) => passFilters(s));
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {offList.length > 0 && (
              <div>
                <h3 className="font-display" style={{ fontSize: '1rem', margin: '0 0 0.45rem' }}>
                  19 Resmi Kulübe ({cnt(SHACKS_OFFICIAL)}/19 — Resmi %100 için 5 adet)
                </h3>
                <div className="item-grid">{offList.map((s) => renderGenericCard(s))}</div>
              </div>
            )}
            {bonList.length > 0 && (
              <div>
                <h3 className="font-display" style={{ fontSize: '1rem', margin: '0 0 0.45rem' }}>
                  20 Bonus Önemli Kulübe & Çiftlik ({cnt(SHACKS_BONUS)}/20)
                </h3>
                <div className="item-grid">{bonList.map((s) => renderGenericCard(s))}</div>
              </div>
            )}
          </div>
        );
      })()}

      {tab === 'robberies' && (() => {
        const storeList = ROBBERIES.filter((r) => r.collectibleType === 'robbery-store' && passFilters(r));
        const homeList = ROBBERIES.filter((r) => r.collectibleType === 'robbery-home' && passFilters(r));
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {storeList.length > 0 && (
              <div>
                <h3 className="font-display" style={{ fontSize: '1rem', margin: '0 0 0.45rem' }}>
                  4 Dükkan Arka Oda Soygunu
                </h3>
                <div className="item-grid">{storeList.map((r) => renderGenericCard(r))}</div>
              </div>
            )}
            {homeList.length > 0 && (
              <div>
                <h3 className="font-display" style={{ fontSize: '1rem', margin: '0 0 0.45rem' }}>
                  7 Ev / Çiftlik Soygunu
                </h3>
                <div className="item-grid">{homeList.map((r) => renderGenericCard(r))}</div>
              </div>
            )}
          </div>
        );
      })()}

      {tab === 'legendaries' && (() => {
        const legAnimList = LEGENDARY_ANIMALS.filter((a) => passFilters(a));
        const legFishList = LEGENDARY_FISH.filter((f) => passFilters(f));
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {legAnimList.length > 0 && (
              <div>
                <h3 className="font-display" style={{ fontSize: '1rem', margin: '0 0 0.45rem' }}>
                  16 Efsanevi Hayvan ({cnt(LEGENDARY_ANIMALS)}/16)
                </h3>
                <div className="item-grid">{legAnimList.map((a) => renderGenericCard(a))}</div>
              </div>
            )}
            {legFishList.length > 0 && (
              <div>
                <h3 className="font-display" style={{ fontSize: '1rem', margin: '0 0 0.45rem' }}>
                  15 Efsanevi Balık — 13 Jeremy Gill + 2 Özel ({cnt(LEGENDARY_FISH)}/15)
                </h3>
                <div className="item-grid">{legFishList.map((f) => renderGenericCard(f))}</div>
              </div>
            )}
          </div>
        );
      })()}

      {tab === 'random' && (
        <div className="item-grid">
          {RANDOM_ENCOUNTERS.filter((e) => passFilters(e, e.subGroupTr ?? '')).map((e) =>
            renderGenericCard({
              ...e,
              extraBadges: e.subGroupTr ? [e.subGroupTr] : [],
            })
          )}
        </div>
      )}

      {tab === 'official-misc' && (
        <div className="item-grid">
          {OFFICIAL_100_PLAYER_CHECKS.filter((c) => {
            if (onlyUnchecked && profile.checked[c.id]) return false;
            if (onlyMissable) return false;
            return matchesBilingualSearch(search, c.nameTr, c.nameEn, c.detailTr);
          }).map((c) =>
            renderGenericCard({
              id: c.id,
              nameTr: c.nameTr,
              nameEn: c.nameEn,
              locationTr: c.detailTr,
              extraBadges: [c.group === 'player' ? 'Oyuncu İstatistiği' : 'Resmi %100 Çeşitli'],
            })
          )}
        </div>
      )}
    </div>
  );
};
