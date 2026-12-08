import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';
import {
  ANIMALS,
  BONUS_WEAPONS,
  CIGARETTE_CARDS,
  CIGARETTE_SETS,
  EQUIPMENT,
  FISH,
  GANGS,
  HORSES,
  PLANTS,
  WEAPONS,
} from '../data';
import { AnimalSubProgress, REGION_META, SaveProfile } from '../types/checklist';
import { isAnimalCompleted } from '../utils/dag';
import { getRdr2MapUrl, matchesBilingualSearch } from '../utils/search';

type CompTab =
  | 'animals'
  | 'equipment'
  | 'fish'
  | 'gangs'
  | 'horses'
  | 'plants'
  | 'weapons'
  | 'cards';

interface Props {
  profile: SaveProfile;
  onToggleChecked: (id: string) => void;
  onToggleAnimalAction: (animalId: string, action: keyof AnimalSubProgress) => void;
  onToggleAnimalAll: (animalId: string) => void;
  onToggleHorseCoat: (coatId: string) => void;
  onToggleCardSet: (setId: string) => void;
}

export const CompendiumView: React.FC<Props> = ({
  profile,
  onToggleChecked,
  onToggleAnimalAction,
  onToggleAnimalAll,
  onToggleHorseCoat,
  onToggleCardSet,
}) => {
  const [tab, setTab] = useState<CompTab>('animals');
  const [search, setSearch] = useState('');
  const [onlyUnchecked, setOnlyUnchecked] = useState(false);
  const [onlyMissable, setOnlyMissable] = useState(false);
  const [expandedHorses, setExpandedHorses] = useState<Record<string, boolean>>({});
  const [expandedSets, setExpandedSets] = useState<Record<string, boolean>>({
    'famous-gunslingers': true,
  });

  const counts = useMemo(() => {
    const aDone = ANIMALS.filter((a) => isAnimalCompleted(a.id, profile)).length;
    const eqDone = EQUIPMENT.filter((e) => profile.checked[e.id]).length;
    const fDone = FISH.filter((f) => profile.checked[f.id]).length;
    const gDone = GANGS.filter((g) => profile.checked[g.id]).length;
    const hDone = HORSES.filter((h) => h.coats.some((c) => profile.horseCoats[c.id])).length;
    const pDone = PLANTS.filter((p) => profile.checked[p.id]).length;
    const wDone = WEAPONS.filter((w) => profile.checked[w.id]).length;
    const cDone = CIGARETTE_CARDS.filter((c) => profile.checked[c.id]).length;
    return {
      animals: [aDone, ANIMALS.length],
      equipment: [eqDone, EQUIPMENT.length],
      fish: [fDone, FISH.length],
      gangs: [gDone, GANGS.length],
      horses: [hDone, HORSES.length],
      plants: [pDone, PLANTS.length],
      weapons: [wDone, WEAPONS.length],
      cards: [cDone, CIGARETTE_CARDS.length],
      totalDone: aDone + eqDone + fDone + gDone + hDone + pDone + wDone + cDone,
    };
  }, [profile]);

  const TABS: { id: CompTab; label: string }[] = [
    { id: 'animals', label: `Hayvanlar (${counts.animals[0]}/${counts.animals[1]})` },
    { id: 'equipment', label: `Ekipman (${counts.equipment[0]}/${counts.equipment[1]})` },
    { id: 'fish', label: `Balıklar (${counts.fish[0]}/${counts.fish[1]})` },
    { id: 'gangs', label: `Çeteler (${counts.gangs[0]}/${counts.gangs[1]})` },
    { id: 'horses', label: `Atlar (${counts.horses[0]}/${counts.horses[1]})` },
    { id: 'plants', label: `Bitkiler (${counts.plants[0]}/${counts.plants[1]})` },
    { id: 'weapons', label: `Silahlar (${counts.weapons[0]}/${counts.weapons[1]})` },
    { id: 'cards', label: `Sigara Kartları (${counts.cards[0]}/${counts.cards[1]})` },
  ];

  const EQ_GROUP_TR: Record<string, string> = {
    tools: 'Temel Aletler (6)',
    gunsmith: 'Silahçı Yükseltmeleri (4)',
    satchels: 'Çantalar (7)',
    trinkets: 'Tılsımlar & Muskalar (24)',
    reinforced: 'Mücadele Takviyeli Ekipmanları (36)',
  };

  const WEAPON_CAT_TR: Record<string, string> = {
    revolver: 'Altıpatlarlar (Revolvers)',
    pistol: 'Tabancalar (Pistols)',
    rifle: 'Tüfekler (Rifles)',
    repeater: 'Tekrarlı Tüfekler (Repeaters)',
    shotgun: 'Pompalı Tüfekler (Shotguns)',
    sniper: 'Keskin Nişancı Tüfekleri (Sniper Rifles)',
    bow: 'Yaylar (Bows)',
    throwable: 'Fırlatılabilirler (Throwables)',
    melee: 'Yakın Dövüş Silahları (Melee)',
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Compendium — 560/560 Ansiklopedi</h1>
          <p className="page-desc">
            Oyundaki tüm <strong>{counts.totalDone} / 560</strong> Compendium girdisi: Hayvanlarda
            İncele / İz Sür / Öldür / Yüz alt-takibi, Atlarda 69 hikaye kürk varyantı, Silahlarda
            Patch 1.21+ kesin 63 silah (LeMat dahil, RDO hariç).
          </p>
        </div>
        <span className="badge badge-gold" style={{ fontSize: '0.88rem', padding: '0.35rem 0.7rem' }}>
          {counts.totalDone} / 560 (%{( (counts.totalDone / 560) * 100 ).toFixed(1)})
        </span>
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
          placeholder="Türkçe veya İngilizce adla ara..."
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

      {/* 1. ANIMALS (178) */}
      {tab === 'animals' && (
        <div className="item-grid">
          {ANIMALS.filter((a) => {
            if (onlyMissable && !a.missable) return false;
            if (onlyUnchecked && isAnimalCompleted(a.id, profile)) return false;
            return matchesBilingualSearch(search, a.nameTr, a.nameEn, a.locationTr);
          }).map((a) => {
            const p = profile.animalProgress[a.id] ?? {};
            const fullDone = isAnimalCompleted(a.id, profile);
            return (
              <div
                key={a.id}
                className={`item-card ${fullDone ? 'done' : ''} ${a.missable ? 'missable-border' : ''}`}
              >
                <button
                  type="button"
                  className={`checkbox-btn ${fullDone ? 'checked' : ''}`}
                  onClick={() => onToggleAnimalAll(a.id)}
                  title="Tüm alt kutucukları doldur / kaldır"
                >
                  {fullDone && <Check size={14} />}
                </button>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.3rem' }}>
                    <span className="badge badge-muted">#{a.index}</span>
                    <strong style={{ fontSize: '0.88rem' }}>{a.nameTr}</strong>
                    <span className="en-sub">({a.nameEn})</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.25rem' }}>
                    {a.isGuarma && <span className="badge badge-red">Guarma (Bölüm 5 PONR!)</span>}
                    {a.missable && !a.isGuarma && <span className="badge badge-red">Kaçırılabilir!</span>}
                    {a.isLegendary && <span className="badge badge-gold">Efsanevi</span>}
                    {a.region && <span className="badge badge-blue">{REGION_META[a.region].labelTr}</span>}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                    {a.locationTr}
                  </div>
                  <div className="sub-checks">
                    <button
                      type="button"
                      className={`mini-check ${p.study ? 'checked' : ''}`}
                      onClick={() => onToggleAnimalAction(a.id, 'study')}
                    >
                      {p.study ? '✓' : '○'} İncele
                    </button>
                    {a.canTrack && (
                      <button
                        type="button"
                        className={`mini-check ${p.track ? 'checked' : ''}`}
                        onClick={() => onToggleAnimalAction(a.id, 'track')}
                      >
                        {p.track ? '✓' : '○'} İz Sür
                      </button>
                    )}
                    {a.canKill && (
                      <button
                        type="button"
                        className={`mini-check ${p.kill ? 'checked' : ''}`}
                        onClick={() => onToggleAnimalAction(a.id, 'kill')}
                      >
                        {p.kill ? '✓' : '○'} Öldür
                      </button>
                    )}
                    {a.canSkin && (
                      <button
                        type="button"
                        className={`mini-check ${p.skin ? 'checked' : ''}`}
                        onClick={() => onToggleAnimalAction(a.id, 'skin')}
                      >
                        {p.skin ? '✓' : '○'} Yüz / Yol
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. EQUIPMENT (77) */}
      {tab === 'equipment' && (
        <div>
          {(['tools', 'gunsmith', 'satchels', 'trinkets', 'reinforced'] as const).map((grp) => {
            const list = EQUIPMENT.filter((e) => {
              if (e.group !== grp) return false;
              if (onlyMissable && !e.missable) return false;
              if (onlyUnchecked && profile.checked[e.id]) return false;
              return matchesBilingualSearch(search, e.nameTr, e.nameEn, e.locationTr, e.effectTr, e.notesTr);
            });
            if (list.length === 0) return null;
            return (
              <div key={grp} style={{ marginBottom: '1.1rem' }}>
                <h3 className="font-display" style={{ fontSize: '1rem', margin: '0 0 0.5rem' }}>
                  {EQ_GROUP_TR[grp]}
                </h3>
                <div className="item-grid">
                  {list.map((e) => {
                    const done = Boolean(profile.checked[e.id]);
                    return (
                      <div
                        key={e.id}
                        className={`item-card ${done ? 'done' : ''} ${e.missable ? 'missable-border' : ''}`}
                      >
                        <button
                          type="button"
                          className={`checkbox-btn ${done ? 'checked' : ''}`}
                          onClick={() => onToggleChecked(e.id)}
                        >
                          {done && <Check size={14} />}
                        </button>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                            {e.nameTr} <span className="en-sub">({e.nameEn})</span>
                          </div>
                          {e.missable && <span className="badge badge-red">KAÇIRILABİLİR!</span>}
                          <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                            {e.locationTr}
                          </div>
                          {e.effectTr && (
                            <div style={{ fontSize: '0.74rem', color: 'var(--accent-gold)', marginTop: '0.18rem' }}>
                              ✦ Etki: {e.effectTr}
                            </div>
                          )}
                          {e.notesTr && e.notesTr !== e.locationTr && (
                            <div className="item-note">
                              <strong>Not / Loot:</strong> {e.notesTr}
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

      {/* 3. FISH (30) */}
      {tab === 'fish' && (
        <div className="item-grid">
          {FISH.filter((f) => {
            if (onlyMissable && !f.missable) return false;
            if (onlyUnchecked && profile.checked[f.id]) return false;
            return matchesBilingualSearch(search, f.nameTr, f.nameEn, f.locationTr, f.baitTr);
          }).map((f) => {
            const done = Boolean(profile.checked[f.id]);
            return (
              <div key={f.id} className={`item-card ${done ? 'done' : ''}`}>
                <button
                  type="button"
                  className={`checkbox-btn ${done ? 'checked' : ''}`}
                  onClick={() => onToggleChecked(f.id)}
                >
                  {done && <Check size={14} />}
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                    {f.nameTr} <span className="en-sub">({f.nameEn})</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                    {f.isLegendary && (
                      <span className="badge badge-gold">
                        {f.isSpecialLegendary ? 'Özel Efsanevi' : 'Efsanevi Balık'}
                      </span>
                    )}
                    <span className="badge badge-blue">{f.baitTr}</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    {f.locationTr}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. GANGS (6) */}
      {tab === 'gangs' && (
        <div className="item-grid">
          {GANGS.filter((g) => {
            if (onlyUnchecked && profile.checked[g.id]) return false;
            return matchesBilingualSearch(search, g.nameTr, g.nameEn, g.hideoutsTr);
          }).map((g) => {
            const done = Boolean(profile.checked[g.id]);
            return (
              <div key={g.id} className={`item-card ${done ? 'done' : ''}`}>
                <button
                  type="button"
                  className={`checkbox-btn ${done ? 'checked' : ''}`}
                  onClick={() => onToggleChecked(g.id)}
                >
                  {done && <Check size={14} />}
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    {g.nameTr} <span className="en-sub">({g.nameEn})</span>
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    <strong>Üsler:</strong> {g.hideoutsTr}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.18rem' }}>
                    <strong>Pusular:</strong> {g.ambushCountTr}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 5. HORSES (19 Breeds + 69 Story Coats!) */}
      {tab === 'horses' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {HORSES.filter((h) => {
            const allCoatsDone = h.coats.every((c) => Boolean(profile.horseCoats[c.id]));
            if (onlyUnchecked && allCoatsDone) return false;
            if (onlyMissable && !h.coats.some((c) => c.missableNoteTr)) return false;
            return (
              matchesBilingualSearch(search, h.nameTr, h.nameEn) ||
              h.coats.some((c) => matchesBilingualSearch(search, c.nameTr, c.nameEn, c.locationTr))
            );
          }).map((h) => {
            const coatsDone = h.coats.filter((c) => profile.horseCoats[c.id]).length;
            const isOpen = Boolean(expandedHorses[h.id]);
            const visibleCoats = h.coats.filter((c) => {
              if (onlyUnchecked && profile.horseCoats[c.id]) return false;
              if (onlyMissable && !c.missableNoteTr) return false;
              return true;
            });
            return (
              <div key={h.id} className="card">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedHorses((prev) => ({ ...prev, [h.id]: !prev[h.id] }))
                  }
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    <strong style={{ fontSize: '0.94rem' }}>{h.nameTr}</strong>
                    <span className="en-sub">({h.nameEn})</span>
                    {coatsDone > 0 && <span className="badge badge-green">Compendium ✓</span>}
                  </div>
                  <span className="badge badge-gold">
                    {coatsDone} / {h.coats.length} Kürk
                  </span>
                </button>

                {isOpen && (
                  <div className="item-grid" style={{ marginTop: '0.65rem' }}>
                    {visibleCoats.map((c) => {
                      const done = Boolean(profile.horseCoats[c.id]);
                      return (
                        <div
                          key={c.id}
                          className={`item-card ${done ? 'done' : ''} ${c.missableNoteTr ? 'missable-border' : ''}`}
                        >
                          <button
                            type="button"
                            className={`checkbox-btn ${done ? 'checked' : ''}`}
                            onClick={() => onToggleHorseCoat(c.id)}
                          >
                            {done && <Check size={14} />}
                          </button>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>
                              {c.nameTr} <span className="en-sub">({c.nameEn})</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                              {c.isPc115 && <span className="badge badge-blue">PC / 1.15+</span>}
                              {c.missableNoteTr && <span className="badge badge-red">Tek Örnek!</span>}
                              <span className="badge badge-muted">{REGION_META[c.region].labelTr}</span>
                            </div>
                            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                              {c.locationTr}
                            </div>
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
      )}

      {/* 6. PLANTS (43) */}
      {tab === 'plants' && (
        <div className="item-grid">
          {PLANTS.filter((p) => {
            if (onlyUnchecked && profile.checked[p.id]) return false;
            if (onlyMissable && !p.herbalist9Restricted) return false;
            return matchesBilingualSearch(search, p.nameTr, p.nameEn, p.locationTr);
          }).map((p) => {
            const done = Boolean(profile.checked[p.id]);
            return (
              <div
                key={p.id}
                className={`item-card ${done ? 'done' : ''} ${p.herbalist9Restricted ? 'missable-border' : ''}`}
              >
                <button
                  type="button"
                  className={`checkbox-btn ${done ? 'checked' : ''}`}
                  onClick={() => onToggleChecked(p.id)}
                >
                  {done && <Check size={14} />}
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                    {p.nameTr} <span className="en-sub">({p.nameEn})</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                    {p.herbalist9Restricted && (
                      <span className="badge badge-orange">Herbalist 9 Kısıtlı (New Austin/Great Plains)</span>
                    )}
                    {p.region && <span className="badge badge-blue">{REGION_META[p.region].labelTr}</span>}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.22rem' }}>
                    {p.locationTr}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 7. WEAPONS (63 Patch 1.21+ + Stone Hatchet bonus note) */}
      {tab === 'weapons' && (
        <div>
          {(
            ['revolver', 'pistol', 'rifle', 'repeater', 'shotgun', 'sniper', 'bow', 'throwable', 'melee'] as const
          ).map((cat) => {
            const list = WEAPONS.filter((w) => {
              if (w.category !== cat) return false;
              if (onlyMissable && !w.missable) return false;
              if (onlyUnchecked && profile.checked[w.id]) return false;
              return matchesBilingualSearch(search, w.nameTr, w.nameEn, w.unlockTr, w.locationTr, w.notesTr);
            });
            if (list.length === 0) return null;
            return (
              <div key={cat} style={{ marginBottom: '1rem' }}>
                <h3 className="font-display" style={{ fontSize: '0.98rem', margin: '0 0 0.45rem' }}>
                  {WEAPON_CAT_TR[cat]} ({list.length})
                </h3>
                <div className="item-grid">
                  {list.map((w) => {
                    const done = Boolean(profile.checked[w.id]);
                    return (
                      <div
                        key={w.id}
                        className={`item-card ${done ? 'done' : ''} ${w.missable ? 'missable-border' : ''}`}
                      >
                        <button
                          type="button"
                          className={`checkbox-btn ${done ? 'checked' : ''}`}
                          onClick={() => onToggleChecked(w.id)}
                        >
                          {done && <Check size={14} />}
                        </button>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                            {w.nameTr} <span className="en-sub">({w.nameEn})</span>
                          </div>
                          {w.missable && <span className="badge badge-red">KAÇIRILABİLİR SİLAH!</span>}
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                            {w.unlockTr}
                          </div>
                          {w.notesTr && w.notesTr !== w.unlockTr && (
                            <div className="item-note">
                              <strong>Not / Loot:</strong> {w.notesTr}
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

          {/* Bonus Note: Stone Hatchet */}
          <div className="warning-box tip" style={{ marginTop: '1rem' }}>
            <div className="warning-title">
              🔵 İsteğe Bağlı Bonus Not: {BONUS_WEAPONS[0].nameTr} ({BONUS_WEAPONS[0].nameEn})
            </div>
            <div className="warning-detail">{BONUS_WEAPONS[0].unlockTr}</div>
          </div>
        </div>
      )}

      {/* 8. CIGARETTE CARDS (144 across 12 sets) */}
      {tab === 'cards' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="warning-box tip">
            <div className="warning-title">💡 Hızlı Tamamlama İpucu</div>
            <div className="warning-detail">
              Legend of the East Çantası ile herhangi bir Bakkalda (General Store) 99 Premium Sigara alıp
              çöpe atarak yaklaşık $1.000 harcamayla tüm 144 kartı 15 dakikada tamamlayabilirsin!
            </div>
          </div>

          {CIGARETTE_SETS.map((set) => {
            const setCards = CIGARETTE_CARDS.filter((c) => c.setId === set.id);
            const filtered = setCards.filter((c) => {
              if (onlyUnchecked && profile.checked[c.id]) return false;
              return matchesBilingualSearch(search, c.nameTr, c.nameEn, c.locationTr, set.nameTr, set.nameEn);
            });
            if (filtered.length === 0) return null;
            const doneCount = setCards.filter((c) => profile.checked[c.id]).length;
            const isOpen = Boolean(expandedSets[set.id]) || Boolean(search.trim());
            return (
              <div key={set.id} className="card">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSets((prev) => ({ ...prev, [set.id]: !prev[set.id] }))
                    }
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      textAlign: 'left',
                    }}
                  >
                    {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    <strong style={{ fontSize: '0.92rem' }}>{set.nameTr}</strong>
                    <span className="en-sub">({set.nameEn})</span>
                  </button>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-muted">Ödül: {set.rewardTr}</span>
                    <span className="badge badge-gold">{doneCount} / 12</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => onToggleCardSet(set.id)}
                    >
                      {doneCount === 12 ? 'Seti Kaldır' : 'Seti Tamamla'}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="item-grid" style={{ marginTop: '0.65rem' }}>
                    {filtered.map((c) => {
                      const done = Boolean(profile.checked[c.id]);
                      return (
                        <div key={c.id} className={`item-card ${done ? 'done' : ''}`}>
                          <button
                            type="button"
                            className={`checkbox-btn ${done ? 'checked' : ''}`}
                            onClick={() => onToggleChecked(c.id)}
                          >
                            {done && <Check size={14} />}
                          </button>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>
                              {c.nameTr} <span className="en-sub">({c.nameEn})</span>
                            </div>
                            <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                              {c.locationTr}{' '}
                              <a
                                href={getRdr2MapUrl(c.nameEn)}
                                target="_blank"
                                rel="noreferrer"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.15rem' }}
                              >
                                Harita <ExternalLink size={10} />
                              </a>
                            </div>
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
      )}
    </div>
  );
};
