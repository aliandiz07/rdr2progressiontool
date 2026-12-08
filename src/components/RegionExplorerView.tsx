import React, { useMemo, useState } from 'react';
import { Check, Compass, ExternalLink, MapPin } from 'lucide-react';
import { REGION_META, RegionId, SaveProfile } from '../types/checklist';
import { getUnlockedChapterOrder, isItemSatisfied } from '../utils/dag';
import { getRegionActionableItems, getRdr2MapUrl, matchesBilingualSearch } from '../utils/search';

interface Props {
  profile: SaveProfile;
  spoilerShield: boolean;
  onQuickToggleItem: (itemId: string) => void;
}

const REGIONS: RegionId[] = [
  'new-hanover',
  'lemoyne',
  'west-elizabeth',
  'ambarino',
  'new-austin',
  'guarma',
  'various',
];

export const RegionExplorerView: React.FC<Props> = ({
  profile,
  spoilerShield,
  onQuickToggleItem,
}) => {
  const [region, setRegion] = useState<RegionId>('new-hanover');
  const [onlyUnchecked, setOnlyUnchecked] = useState(true);
  const [onlyMissable, setOnlyMissable] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(120);

  const unlockedOrder = useMemo(
    () => getUnlockedChapterOrder(profile.checked),
    [profile.checked]
  );

  const regionItems = useMemo(
    () =>
      getRegionActionableItems(
        region,
        profile,
        spoilerShield,
        unlockedOrder,
        onlyUnchecked,
        onlyMissable
      ),
    [region, profile, spoilerShield, unlockedOrder, onlyUnchecked, onlyMissable]
  );

  const categories = useMemo(() => {
    const s = new Set(regionItems.map((i) => i.categoryLabelTr));
    return Array.from(s).sort((a, b) => a.localeCompare(b, 'tr'));
  }, [regionItems]);

  const visible = useMemo(() => {
    return regionItems.filter((item) => {
      if (categoryFilter !== 'all' && item.categoryLabelTr !== categoryFilter) return false;
      return matchesBilingualSearch(
        search,
        item.nameTr,
        item.nameEn,
        item.categoryLabelTr,
        item.locationTr,
        item.notesTr
      );
    });
  }, [regionItems, categoryFilter, search]);

  const shownItems = visible.slice(0, visibleLimit);
  const remainingCount = Math.max(0, visible.length - shownItems.length);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Bölge & Lokasyon Filtresi (Harita Rehberi)</h1>
          <p className="page-desc">
            &ldquo;Şu an bulunduğum bölgede yapabileceğim her şeyi göster!&rdquo; — Eyaleti seç,
            o bölgedeki tüm eksik görev, hayvan, POI, şapka, belge, kart, hazine ve ödül avlarını tek
            ekranda görüp <code>rdr2map.com</code> üzerinde aç!
          </p>
        </div>
        <a
          href="https://rdr2map.com/"
          target="_blank"
          rel="noreferrer"
          className="btn btn-gold"
        >
          <Compass size={15} />
          İnteraktif Haritayı Aç (rdr2map.com)
          <ExternalLink size={13} />
        </a>
      </div>

      <div className="tab-strip">
        {REGIONS.map((rid) => {
          const count = getRegionActionableItems(
            rid,
            profile,
            spoilerShield,
            unlockedOrder,
            true,
            false
          ).length;
          return (
            <button
              key={rid}
              type="button"
              className={`tab-pill ${region === rid ? 'active' : ''}`}
              onClick={() => {
                setRegion(rid);
                setCategoryFilter('all');
                setVisibleLimit(120);
              }}
            >
              <MapPin size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
              {REGION_META[rid].labelTr} ({count})
            </button>
          );
        })}
      </div>

      <div className="filter-bar">
        <select
          className="select-input"
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setVisibleLimit(120);
          }}
        >
          <option value="all">Tüm Kategoriler ({regionItems.length})</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={onlyUnchecked}
            onChange={(e) => {
              setOnlyUnchecked(e.target.checked);
              setVisibleLimit(120);
            }}
            style={{ accentColor: 'var(--accent-gold)' }}
          />
          Sadece Yapılmamışlar
        </label>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={onlyMissable}
            onChange={(e) => {
              setOnlyMissable(e.target.checked);
              setVisibleLimit(120);
            }}
            style={{ accentColor: 'var(--accent-red)' }}
          />
          Sadece Kaçırılabilirler
        </label>

        <input
          className="search-input"
          style={{ flex: '1 1 200px', paddingLeft: '0.75rem' }}
          placeholder="Bu bölgede ara (TR / EN)..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setVisibleLimit(120);
          }}
        />
      </div>

      {visible.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Bu bölgede seçili filtrelere uyan öğe bulunamadı. (Spoiler Kalkanı açıksa gelecek bölümlerin
            içerikleri gizleniyor olabilir.)
          </p>
        </div>
      ) : (
        <>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
            Gösterilen: <strong>{shownItems.length}</strong> / {visible.length} öğe
          </div>
          <div className="item-grid">
            {shownItems.map((item) => {
              const done = isItemSatisfied(item.id, profile);
              return (
                <div
                  key={item.id}
                  className={`item-card ${done ? 'done' : ''} ${item.missable ? 'missable-border' : ''}`}
                >
                  <button
                    type="button"
                    className={`checkbox-btn ${done ? 'checked' : ''}`}
                    onClick={() => onQuickToggleItem(item.id)}
                  >
                    {done && <Check size={14} />}
                  </button>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                      {item.nameTr} <span className="en-sub">({item.nameEn})</span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem', marginTop: '0.2rem' }}>
                      <span className="badge badge-muted">{item.categoryLabelTr}</span>
                      {item.missable && <span className="badge badge-red">KAÇIRILABİLİR!</span>}
                    </div>
                    {item.locationTr && (
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.22rem' }}>
                        {item.locationTr}{' '}
                        <a
                          href={getRdr2MapUrl(item.nameEn)}
                          target="_blank"
                          rel="noreferrer"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.12rem' }}
                        >
                          rdr2map <ExternalLink size={10} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          {remainingCount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => setVisibleLimit((n) => n + 120)}
              >
                Daha Fazla Göster (+{Math.min(120, remainingCount)} / kalan {remainingCount})
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => setVisibleLimit(visible.length)}
              >
                Tümünü Göster ({visible.length})
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
