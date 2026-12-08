import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Crosshair, ExternalLink, RotateCcw } from 'lucide-react';
import { REGION_META, RegionId, SaveProfile } from '../types/checklist';
import { computeHuntingRequirements, HuntingSourceFilter } from '../utils/huntingCalculator';
import { getRdr2MapUrl, matchesBilingualSearch } from '../utils/search';

interface Props {
  profile: SaveProfile;
  onUpdateInventory: (materialId: string, delta: number) => void;
  onSetInventory: (materialId: string, value: number) => void;
  onToggleCraftable: (itemId: string) => void;
}

const SOURCE_TABS: { id: HuntingSourceFilter; label: string }[] = [
  { id: 'all', label: 'Tümü (Canlı Toplam)' },
  { id: 'pearson-satchel', label: 'Pearson Çantalar (7)' },
  { id: 'pearson-cosmetic', label: 'Pearson Kamp Kozmetik (17)' },
  { id: 'trapper', label: 'Tuzakçı (123 Üretilebilir)' },
  { id: 'exotic', label: 'Algernon Egzotikleri (5)' },
  { id: 'hunting-request', label: 'Avcılık İstekleri (5)' },
];

export const SmartHuntingView: React.FC<Props> = ({
  profile,
  onUpdateInventory,
  onSetInventory,
  onToggleCraftable,
}) => {
  const [sourceFilter, setSourceFilter] = useState<HuntingSourceFilter>('all');
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [hideSatisfied, setHideSatisfied] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const allRows = useMemo(
    () =>
      computeHuntingRequirements(
        profile.checked,
        profile.materialInventory,
        sourceFilter,
        regionFilter
      ),
    [profile.checked, profile.materialInventory, sourceFilter, regionFilter]
  );

  const visibleRows = useMemo(() => {
    return allRows.filter((r) => {
      if (catFilter !== 'all' && r.material.category !== catFilter) return false;
      if (hideSatisfied && r.netToHunt === 0) return false;
      if (
        search.trim() &&
        !matchesBilingualSearch(
          search,
          r.material.nameTr,
          r.material.nameEn,
          r.material.huntingTipTr
        )
      ) {
        return false;
      }
      return true;
    });
  }, [allRows, catFilter, hideSatisfied, search]);

  const totalRemainingUnits = useMemo(
    () => allRows.reduce((s, r) => s + r.remainingNeeded, 0),
    [allRows]
  );
  const totalNetToHunt = useMemo(
    () => allRows.reduce((s, r) => s + r.netToHunt, 0),
    [allRows]
  );
  const uniqueRemainingTypes = useMemo(
    () => allRows.filter((r) => r.netToHunt > 0).length,
    [allRows]
  );

  const CAT_LABELS: Record<string, string> = {
    pelt: '3★ Post / Deri',
    carcass: '3★ Bütün Leş',
    legendary: 'Efsanevi Post',
    feather: 'Tüy',
    orchid: 'Orkide',
    other: 'Boynuz / Yumurta',
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Akıllı Avcılık & Post Sayacı</h1>
          <p className="page-desc">
            Pearson Çantalar, Pearson Kamp Kozmetikleri, Tuzakçı (123 üretilebilir), Algernon Wasp
            Egzotikleri ve Avcılık İstekleri için gereken <strong>tüm post, leş, tüy ve orkideler</strong>{' '}
            reçetelerden dinamik hesaplanır. Parçaları ürettikçe veya &ldquo;Elimde / Sattım&rdquo;
            sayacını artırdıkça kalan ihtiyaç canlı düşer!
          </p>
        </div>
      </div>

      <div className="stats-strip">
        <div className="stat-tile">
          <div className="stat-label">AVLANMASI GEREKEN NET ADET</div>
          <div className="stat-value" style={{ color: 'var(--accent-red)' }}>
            {totalNetToHunt}
          </div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">KALAN TOPLAM REÇETE İHTİYACI</div>
          <div className="stat-value">{totalRemainingUnits}</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">KALAN MALZEME TÜRÜ</div>
          <div className="stat-value">{uniqueRemainingTypes} Tür</div>
        </div>
      </div>

      <div className="tab-strip">
        {SOURCE_TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-pill ${sourceFilter === t.id ? 'active' : ''}`}
            onClick={() => setSourceFilter(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="filter-bar">
        <select
          className="select-input"
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
        >
          <option value="all">Tüm Malzeme Türleri</option>
          {Object.entries(CAT_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>

        <select
          className="select-input"
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value as RegionId | 'all')}
        >
          <option value="all">Tüm Bölgeler</option>
          {Object.entries(REGION_META).map(([k, v]) => (
            <option key={k} value={k}>
              {v.labelTr}
            </option>
          ))}
        </select>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={hideSatisfied}
            onChange={(e) => setHideSatisfied(e.target.checked)}
            style={{ accentColor: 'var(--accent-gold)' }}
          />
          Tamamlananları Gizle
        </label>

        <input
          className="search-input"
          style={{ flex: '1 1 200px', paddingLeft: '0.75rem' }}
          placeholder="Post, tüy, orkide ara (örn: Puma, Cougar, Egret, Moose)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {visibleRows.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <Crosshair size={28} color="var(--accent-green)" />
          <p style={{ margin: '0.5rem 0 0', fontWeight: 600 }}>
            Bu filtrede avlanması gereken eksik malzeme kalmadı!
          </p>
        </div>
      ) : (
        <div>
          {visibleRows.map((row) => {
            const isOpen = Boolean(expanded[row.material.id]);
            const isDone = row.netToHunt === 0;
            return (
              <div
                key={row.material.id}
                className={`hunting-row ${isDone ? 'satisfied' : ''}`}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.6rem',
                  }}
                >
                  <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem' }}>
                      <button
                        type="button"
                        className="btn btn-sm btn-ghost btn-icon"
                        onClick={() =>
                          setExpanded((prev) => ({
                            ...prev,
                            [row.material.id]: !prev[row.material.id],
                          }))
                        }
                        title="Hangi parçalar istiyor?"
                      >
                        {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                      </button>
                      <strong>{row.material.nameTr}</strong>
                      <span className="en-sub">({row.material.nameEn})</span>
                      <span className="badge badge-muted">
                        {CAT_LABELS[row.material.category]}
                      </span>
                      <span className="badge badge-blue">
                        {REGION_META[row.material.region].labelTr}
                      </span>
                    </div>
                    {row.material.huntingTipTr && (
                      <div
                        style={{
                          fontSize: '0.77rem',
                          color: 'var(--text-secondary)',
                          marginTop: '0.25rem',
                          paddingLeft: '2rem',
                        }}
                      >
                        🎯 {row.material.huntingTipTr}{' '}
                        <a
                          href={getRdr2MapUrl(row.material.nameEn.replace(/^Perfect\s+/i, '').replace(/\s+(Pelt|Hide|Skin|Carcass|Feather|Plume)$/i, ''))}
                          target="_blank"
                          rel="noreferrer"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.15rem', marginLeft: '0.3rem' }}
                        >
                          Haritada Gör <ExternalLink size={11} />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Live Counters */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                    <div style={{ textAlign: 'right', fontSize: '0.76rem' }}>
                      <div>
                        Kalan Gereken: <strong>{row.remainingNeeded}</strong>{' '}
                        <span style={{ color: 'var(--text-muted)' }}>(Toplam {row.totalNeeded})</span>
                      </div>
                      <div
                        style={{
                          fontWeight: 800,
                          color: isDone ? 'var(--accent-green)' : 'var(--accent-red)',
                        }}
                      >
                        {isDone ? '✓ Yeterli!' : `Avla: ${row.netToHunt} adet`}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.15rem' }}>
                      <span style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
                        Elimde / Sattım
                      </span>
                      <div className="stepper">
                        <button
                          type="button"
                          onClick={() => onUpdateInventory(row.material.id, -1)}
                          aria-label="Azalt"
                        >
                          −
                        </button>
                        <span style={{ minWidth: 22, textAlign: 'center', fontWeight: 700, fontSize: '0.82rem' }}>
                          {row.inInventory}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateInventory(row.material.id, 1)}
                          aria-label="Artır"
                        >
                          +
                        </button>
                        {row.inInventory > 0 && (
                          <button
                            type="button"
                            onClick={() => onSetInventory(row.material.id, 0)}
                            title="Sıfırla"
                          >
                            <RotateCcw size={11} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expandable list of craftables requiring this material */}
                {isOpen && (
                  <div
                    style={{
                      marginTop: '0.6rem',
                      paddingTop: '0.55rem',
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.4rem',
                      paddingLeft: '2rem',
                    }}
                  >
                    {row.usedBy.map(({ item, count, completed }) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`mini-check ${completed ? 'checked' : ''}`}
                        onClick={() => onToggleCraftable(item.id)}
                        title="Üretildi olarak işaretle -> kalan post ihtiyacı otomatik düşer!"
                      >
                        {completed ? <Check size={11} /> : <span>○</span>}
                        {item.nameTr} ({count}×)
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
