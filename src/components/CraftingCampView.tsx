import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import {
  CAMP_LEDGER,
  EXOTICS_STAGES,
  HUNTING_REQUESTS,
  MATERIALS,
  PEARSON_COSMETICS,
  PEARSON_SATCHELS,
  TRAPPER_ITEMS,
} from '../data';
import { CraftableItem, SaveProfile } from '../types/checklist';
import { matchesBilingualSearch } from '../utils/search';

type CraftTab =
  | 'ledger'
  | 'satchels'
  | 'cosmetics'
  | 'trapper-sets'
  | 'trapper-single'
  | 'trapper-acc'
  | 'trapper-saddles'
  | 'trapper-reinf'
  | 'exotics'
  | 'hunting';

interface Props {
  profile: SaveProfile;
  onToggleChecked: (id: string) => void;
}

export const CraftingCampView: React.FC<Props> = ({ profile, onToggleChecked }) => {
  const [tab, setTab] = useState<CraftTab>('satchels');
  const [search, setSearch] = useState('');
  const [onlyUnchecked, setOnlyUnchecked] = useState(false);

  const trapperSets = useMemo(() => TRAPPER_ITEMS.filter((t) => t.source === 'trapper-set'), []);
  const trapperSingle = useMemo(() => TRAPPER_ITEMS.filter((t) => t.source === 'trapper-single'), []);
  const trapperAcc = useMemo(() => TRAPPER_ITEMS.filter((t) => t.source === 'trapper-accessory'), []);
  const trapperSaddles = useMemo(() => TRAPPER_ITEMS.filter((t) => t.source === 'trapper-saddle'), []);
  const trapperReinf = useMemo(() => TRAPPER_ITEMS.filter((t) => t.source === 'trapper-reinforced'), []);

  const countDone = (arr: { id: string }[]) => arr.filter((x) => profile.checked[x.id]).length;

  const TABS: { id: CraftTab; label: string }[] = [
    { id: 'satchels', label: `Pearson Çantalar (${countDone(PEARSON_SATCHELS)}/7)` },
    { id: 'ledger', label: `Kamp Defteri (${countDone(CAMP_LEDGER)}/${CAMP_LEDGER.length})` },
    { id: 'cosmetics', label: `Pearson Kozmetik (${countDone(PEARSON_COSMETICS)}/17)` },
    { id: 'trapper-sets', label: `Tuzakçı 16 Set (${countDone(trapperSets)}/75)` },
    { id: 'trapper-single', label: `Tuzakçı Tekil (${countDone(trapperSingle)}/29)` },
    { id: 'trapper-acc', label: `Şapka Aksesuarı (${countDone(trapperAcc)}/12)` },
    { id: 'trapper-saddles', label: `Eyerler (${countDone(trapperSaddles)}/7)` },
    { id: 'trapper-reinf', label: `Takviyeli Ekipman (${countDone(trapperReinf)}/36)` },
    { id: 'exotics', label: `Egzotikler (${countDone(EXOTICS_STAGES)}/5)` },
    { id: 'hunting', label: `Avcılık İstekleri (${countDone(HUNTING_REQUESTS)}/5)` },
  ];

  const renderCraftCard = (item: CraftableItem) => {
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
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.2rem' }}>
            {item.price && <span className="badge badge-gold">{item.price}</span>}
            {item.unlockReqTr && <span className="badge badge-blue">{item.unlockReqTr}</span>}
            {item.missable && <span className="badge badge-red">Bölüm 4 PONR!</span>}
          </div>
          {item.ingredients.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem', marginTop: '0.35rem' }}>
              {item.ingredients.map((ing) => {
                const mat = MATERIALS[ing.materialId];
                return (
                  <span key={ing.materialId} className="badge badge-muted">
                    {ing.count}× {mat ? mat.nameTr : ing.materialId}
                  </span>
                );
              })}
            </div>
          )}
          {item.notesTr && (
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {item.notesTr}
            </div>
          )}
        </div>
      </div>
    );
  };

  const filterList = (list: CraftableItem[]) =>
    list.filter((item) => {
      if (onlyUnchecked && profile.checked[item.id]) return false;
      const matText = item.ingredients
        .map((i) => {
          const mat = MATERIALS[i.materialId];
          return mat ? `${mat.nameTr} ${mat.nameEn}` : '';
        })
        .join(' ');
      return matchesBilingualSearch(
        search,
        item.nameTr,
        item.nameEn,
        item.groupNameTr,
        item.groupNameEn,
        matText
      );
    });

  // Group 75 garment set pieces by their 16 Garment Sets
  const groupedGarmentSets = useMemo(() => {
    const map = new Map<string, { tr: string; en: string; items: CraftableItem[] }>();
    for (const item of trapperSets) {
      const k = item.groupNameEn ?? 'Set';
      if (!map.has(k)) {
        map.set(k, { tr: item.groupNameTr ?? k, en: k, items: [] });
      }
      map.get(k)!.items.push(item);
    }
    return Array.from(map.values());
  }, [trapperSets]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Kamp, Pearson, Tuzakçı (159) & Egzotikler</h1>
          <p className="page-desc">
            Burada işaretlediğin her Çanta, Kamp Kozmetiği, Tuzakçı parçası, Egzotik ve Avcılık İsteği{' '}
            <strong>Akıllı Avcılık & Post Sayacından</strong> otomatik olarak düşülür!
          </p>
        </div>
      </div>

      <div className="tab-strip">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-pill ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="filter-bar">
        <input
          className="search-input"
          style={{ flex: '1 1 220px', paddingLeft: '0.75rem' }}
          placeholder="Kıyafet, set veya gereken post ara (TR / EN)..."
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
      </div>

      {tab === 'ledger' && (
        <div>
          <div className="warning-box critical" style={{ marginBottom: '0.85rem' }}>
            <div className="warning-title">🔴 BÖLÜM 4 SON ŞANS (PONR): Banking, the Old American Art</div>
            <div className="warning-detail">
              Kamp Defteri Bölüm 4 finalinden sonra kalıcı olarak kaybolur! Özellikle Hızlı Seyahat Haritası,
              Deri İşleme Aletleri ve $250 Bağış başarımını Bölüm 2–3&apos;te tamamla.
            </div>
          </div>
          <div className="item-grid">
            {CAMP_LEDGER.filter((l) => {
              if (onlyUnchecked && profile.checked[l.id]) return false;
              return matchesBilingualSearch(search, l.nameTr, l.nameEn, l.effectTr, l.categoryTr);
            }).map((l) => {
              const done = Boolean(profile.checked[l.id]);
              return (
                <div key={l.id} className={`item-card ${done ? 'done' : ''} missable-border`}>
                  <button
                    type="button"
                    className={`checkbox-btn ${done ? 'checked' : ''}`}
                    onClick={() => onToggleChecked(l.id)}
                  >
                    {done && <Check size={14} />}
                  </button>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.87rem' }}>
                      {l.nameTr} <span className="en-sub">({l.nameEn})</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.2rem' }}>
                      <span className="badge badge-gold">{l.cost}</span>
                      <span className="badge badge-muted">{l.categoryTr}</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.22rem' }}>
                      {l.effectTr}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'satchels' && <div className="item-grid">{filterList(PEARSON_SATCHELS).map(renderCraftCard)}</div>}

      {tab === 'cosmetics' && (
        <div>
          <div className="warning-box critical" style={{ marginBottom: '0.85rem' }}>
            <div className="warning-title">🔴 KAÇIRILABİLİR: 17 Pearson Kamp Kozmetiği</div>
            <div className="warning-detail">
              Bölüm 4 &ldquo;Banking, the Old American Art&rdquo; sonrası Pearson kamp üretim masası kapanır!
              Çantalar Epilogue&apos;da Fence&apos;den alınabilir ama bu 17 kamp kozmetiği KALICI OLARAK KAÇIRILIR!
            </div>
          </div>
          <div className="item-grid">{filterList(PEARSON_COSMETICS).map(renderCraftCard)}</div>
        </div>
      )}

      {tab === 'trapper-sets' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {groupedGarmentSets.map((set) => {
            const visible = filterList(set.items);
            if (visible.length === 0) return null;
            const done = set.items.filter((i) => profile.checked[i.id]).length;
            return (
              <div key={set.en}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.45rem',
                  }}
                >
                  <h3 className="font-display" style={{ margin: 0, fontSize: '1rem' }}>
                    {set.tr} <span className="en-sub">({set.en})</span>
                  </h3>
                  <span className="badge badge-gold">
                    {done} / {set.items.length} Parça
                  </span>
                </div>
                <div className="item-grid">{visible.map(renderCraftCard)}</div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'trapper-single' && <div className="item-grid">{filterList(trapperSingle).map(renderCraftCard)}</div>}
      {tab === 'trapper-acc' && <div className="item-grid">{filterList(trapperAcc).map(renderCraftCard)}</div>}
      {tab === 'trapper-saddles' && <div className="item-grid">{filterList(trapperSaddles).map(renderCraftCard)}</div>}
      {tab === 'trapper-reinf' && <div className="item-grid">{filterList(trapperReinf).map(renderCraftCard)}</div>}
      {tab === 'exotics' && <div className="item-grid">{filterList(EXOTICS_STAGES).map(renderCraftCard)}</div>}
      {tab === 'hunting' && <div className="item-grid">{filterList(HUNTING_REQUESTS).map(renderCraftCard)}</div>}
    </div>
  );
};
