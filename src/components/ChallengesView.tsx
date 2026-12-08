import React, { useMemo, useState } from 'react';
import { Check, Leaf, Lightbulb, RotateCcw } from 'lucide-react';
import { CHALLENGES, PLANTS } from '../data';
import { ChallengeEntry, REGION_META, SaveProfile } from '../types/checklist';
import { matchesBilingualSearch } from '../utils/search';

interface Props {
  profile: SaveProfile;
  onToggleChecked: (id: string) => void;
  onToggleHerbalist9Plant: (plantId: string) => void;
  onResetHerbalist9: () => void;
}

const CAT_ORDER: { id: ChallengeEntry['categoryId'] | 'herbalist9'; labelTr: string }[] = [
  { id: 'bandit', labelTr: 'Haydut (Bandit)' },
  { id: 'explorer', labelTr: 'Kaşif (Explorer)' },
  { id: 'gambler', labelTr: 'Kumarbaz (Gambler)' },
  { id: 'herbalist', labelTr: 'Bitkibilimci (Herbalist)' },
  { id: 'herbalist9', labelTr: '🌿 Herbalist 9 — 43 Bitki Sayacı' },
  { id: 'horseman', labelTr: 'Binici (Horseman)' },
  { id: 'master-hunter', labelTr: 'Usta Avcı (Master Hunter)' },
  { id: 'sharpshooter', labelTr: 'Keskin Nişancı (Sharpshooter)' },
  { id: 'survivalist', labelTr: 'Hayatta Kalma (Survivalist)' },
  { id: 'weapons-expert', labelTr: 'Silah Uzmanı (Weapons Expert)' },
];

export const ChallengesView: React.FC<Props> = ({
  profile,
  onToggleChecked,
  onToggleHerbalist9Plant,
  onResetHerbalist9,
}) => {
  const [activeCat, setActiveCat] = useState<ChallengeEntry['categoryId'] | 'herbalist9'>('bandit');
  const [search, setSearch] = useState('');

  const herb9Count = useMemo(
    () => PLANTS.filter((p) => Boolean(profile.herbalist9Plants[p.id])).length,
    [profile.herbalist9Plants]
  );

  const totalDone = useMemo(
    () => CHALLENGES.filter((c) => profile.checked[c.id]).length,
    [profile.checked]
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">90 Mücadele (Challenges) & Herbalist 9 Canlı Sayacı</h1>
          <p className="page-desc">
            9 kategoride 10&apos;ar aşama = <strong>90 Mücadele</strong>. Tamamını bitirip Tuzakçıdan
            tüm Takviyeli Ekipmanları aldığında Sağlık, Stamina ve Dead Eye 10/10 maksimum olur!
          </p>
        </div>
        <span className="badge badge-gold" style={{ fontSize: '0.88rem', padding: '0.35rem 0.7rem' }}>
          {totalDone} / 90 Tamamlandı
        </span>
      </div>

      <div className="tab-strip">
        {CAT_ORDER.map((cat) => {
          if (cat.id === 'herbalist9') {
            return (
              <button
                key={cat.id}
                className={`tab-pill ${activeCat === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCat(cat.id)}
              >
                {cat.labelTr} ({herb9Count}/43)
              </button>
            );
          }
          const done = CHALLENGES.filter((c) => c.categoryId === cat.id && profile.checked[c.id]).length;
          return (
            <button
              key={cat.id}
              className={`tab-pill ${activeCat === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCat(cat.id)}
            >
              {cat.labelTr} ({done}/10)
            </button>
          );
        })}
      </div>

      {activeCat === 'herbalist9' ? (
        <div>
          <div className="warning-box missable" style={{ marginBottom: '0.9rem' }}>
            <div className="warning-title">
              <Leaf size={15} />
              Herbalist 9 — Canlı 43 Bitki Takip Sayacı (Oyunda Gösterilmez!)
            </div>
            <div className="warning-detail">
              Oyun içinde Herbalist 9 başladıktan sonra hangi bitkileri topladığın tek tek yazmaz — sadece
              toplam sayı (örn: 38/43) görünür! Bu sayaç <strong>Compendium bitki listesinden bağımsız</strong>{' '}
              çalışır; Herbalist 9 açıldığında her bitkiyi topladıkça buradan işaretle!
              <br />
              <strong>⚠️ 4+1 = 5 Kısıtlı Bitki:</strong> New Austin (<em>Blackcurrant, Desert Sage, Red Sage,
              Wild Feverfew</em>) + Great Plains (<em>Prairie Poppy</em>). Epilogue&apos;da John ile güvenle
              toplanır (Arthur ile vagon/buggy tekniği gerekir).
            </div>
          </div>

          <div className="filter-bar">
            <div style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: '0.95rem' }}>
              Toplanan: {herb9Count} / 43
            </div>
            <input
              className="search-input"
              style={{ flex: '1 1 200px', paddingLeft: '0.75rem' }}
              placeholder="Bitki ara (TR / EN)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              className="btn btn-sm"
              onClick={() => {
                if (window.confirm('Herbalist 9 43-Bitki sayacı sıfırlansın mı?')) {
                  onResetHerbalist9();
                }
              }}
            >
              <RotateCcw size={13} /> Sayacı Sıfırla
            </button>
          </div>

          <div className="item-grid">
            {PLANTS.filter((p) =>
              matchesBilingualSearch(search, p.nameTr, p.nameEn, p.locationTr)
            ).map((p) => {
              const done = Boolean(profile.herbalist9Plants[p.id]);
              return (
                <div
                  key={p.id}
                  className={`item-card ${done ? 'done' : ''} ${p.herbalist9Restricted ? 'missable-border' : ''}`}
                >
                  <button
                    type="button"
                    className={`checkbox-btn ${done ? 'checked' : ''}`}
                    onClick={() => onToggleHerbalist9Plant(p.id)}
                  >
                    {done && <Check size={14} />}
                  </button>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                      {p.nameTr} <span className="en-sub">({p.nameEn})</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                      {p.herbalist9Restricted && (
                        <span className="badge badge-red">Kısıtlı Bölge (NA/GP)</span>
                      )}
                      {p.region && (
                        <span className="badge badge-blue">{REGION_META[p.region].labelTr}</span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      {p.locationTr}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          {activeCat === 'herbalist' && (
            <div className="warning-box tip" style={{ marginBottom: '0.35rem' }}>
              <div className="warning-title">🌿 Herbalist 9 İçin Canlı 43-Bitki Takip Sayacını Kullan!</div>
              <div className="warning-detail">
                Yukarıdaki <strong>&ldquo;🌿 Herbalist 9 — 43 Bitki Sayacı&rdquo;</strong> sekmesine tıklayarak
                43 bitkinin hangilerini topladığını tek tek takip edebilirsin ({herb9Count}/43).
              </div>
            </div>
          )}

          {CHALLENGES.filter((c) => c.categoryId === activeCat).map((c) => {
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-gold">Aşama {c.rank}</span>
                    <strong>{c.nameTr}</strong>
                    <span className="en-sub">({c.nameEn})</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', marginTop: '0.25rem' }}>{c.descriptionTr}</div>
                  {c.tipTr && (
                    <div
                      className="warning-box tip"
                      style={{
                        marginTop: '0.4rem',
                        padding: '0.4rem 0.6rem',
                        fontSize: '0.77rem',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.4rem',
                      }}
                    >
                      <Lightbulb size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <strong>İpucu:</strong> {c.tipTr}
                      </div>
                    </div>
                  )}
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    Orijinal: {c.descriptionEn}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
