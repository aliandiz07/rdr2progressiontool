import React, { useEffect } from 'react';
import { AlertOctagon, Check, CheckCircle2, ShieldAlert, X } from 'lucide-react';
import { ITEM_BY_ID } from '../data';
import { Mission, SaveProfile } from '../types/checklist';
import { isItemSatisfied, UnresolvedWarningItem } from '../utils/dag';

interface Props {
  mission: Mission;
  blockers: UnresolvedWarningItem[];
  profile: SaveProfile;
  onQuickToggleItem: (itemId: string) => void;
  onConfirmProceed: () => void;
  onCancel: () => void;
}

export const StopConfirmModal: React.FC<Props> = ({
  mission,
  blockers,
  profile,
  onQuickToggleItem,
  onConfirmProceed,
  onCancel,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  const totalLinked = blockers.reduce((s, b) => s + b.missingLinkedIds.length, 0);
  const satisfiedLinked = blockers.reduce(
    (s, b) => s + b.missingLinkedIds.filter((id) => isItemSatisfied(id, profile)).length,
    0
  );
  const hasManualDecisionBlocker = blockers.some((b) => b.missingLinkedIds.length === 0);
  const allLinkedDone = totalLinked > 0 && satisfiedLinked === totalLinked;
  const allResolved = allLinkedDone && !hasManualDecisionBlocker;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="DUR! Uyarı Kalkanı"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className={`modal-box ${allResolved ? '' : 'danger'}`}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '0.75rem',
            paddingBottom: '0.65rem',
            borderBottom: `2px solid ${allResolved ? 'var(--accent-green)' : 'var(--accent-red)'}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {allResolved ? (
              <CheckCircle2 size={28} color="var(--accent-green)" />
            ) : (
              <AlertOctagon size={28} color="var(--accent-red)" />
            )}
            <div>
              <h2
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: '1.2rem',
                  color: allResolved ? 'var(--accent-green)' : 'var(--accent-red)',
                }}
              >
                {allResolved
                  ? 'TÜM EKSİKLER TAMAMLANDI — DEVAM EDEBİLİRSİN'
                  : 'DUR! KAÇIRILABİLİR İÇERİK UYARISI'}
              </h2>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <strong>{mission.nameTr}</strong> ({mission.nameEn})
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-icon btn-ghost" onClick={onCancel} aria-label="Kapat">
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: '0.85rem', margin: '0 0 0.9rem', color: 'var(--text-secondary)' }}>
          {allResolved ? (
            <>
              Harika! Bu görevdeki tüm bağlı kritik/kaçırılabilir öğeler (
              <strong>
                {satisfiedLinked}/{totalLinked}
              </strong>
              ) tamamlandı. Artık güvenle görevi işaretleyebilirsin!
            </>
          ) : (
            <>
              Bu görevi tamamlamadan veya geçmeden önce aşağıdaki <strong>kritik / kaçırılabilir</strong>{' '}
              öğeleri henüz tamamlamadığın görünüyor. True %100 için bunları kaçırırsan bu kayıtta bir daha
              elde edemeyebilirsin!
              {totalLinked > 0 && (
                <span style={{ display: 'inline-block', marginLeft: '0.35rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                  ({satisfiedLinked}/{totalLinked} bağlı öğe tamamlandı)
                </span>
              )}
            </>
          )}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '1rem' }}>
          {blockers.map(({ warning, layer, missingLinkedIds }) => {
            const blockDone =
              missingLinkedIds.length > 0 &&
              missingLinkedIds.every((id) => isItemSatisfied(id, profile));
            return (
              <div
                key={warning.id}
                className={`warning-box ${blockDone ? 'tip' : layer === 'before' ? 'critical' : 'missable'}`}
              >
                <div className="warning-title">
                  {blockDone ? <CheckCircle2 size={15} color="var(--accent-green)" /> : <ShieldAlert size={15} />}
                  <span>
                    {layer === 'before' ? '🔴 ÖNCE YAP: ' : '🟠 GÖREV İÇİNDE KAÇIRMA: '}
                    {warning.titleTr}
                  </span>
                </div>
                <div className="warning-detail">{warning.detailTr}</div>

                {missingLinkedIds.length > 0 && (
                  <div
                    style={{
                      marginTop: '0.55rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.35rem',
                    }}
                  >
                    <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      Bağlı Öğeler (Yaptıysan buradan hızlıca işaretle):
                    </div>
                    {missingLinkedIds.map((id) => {
                      const entry = ITEM_BY_ID[id];
                      const done = isItemSatisfied(id, profile);
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onQuickToggleItem(id)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.38rem 0.55rem',
                            borderRadius: '7px',
                            border: `1px solid ${done ? 'var(--accent-green)' : 'var(--border-strong)'}`,
                            background: done ? 'var(--accent-green-soft)' : 'var(--bg-surface)',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '0.78rem',
                          }}
                        >
                          <span
                            className={`checkbox-btn ${done ? 'checked' : ''}`}
                            style={{ width: 18, height: 18, marginTop: 0 }}
                          >
                            {done && <Check size={12} />}
                          </span>
                          <span style={{ flex: 1 }}>
                            <strong>{entry ? entry.nameTr : id}</strong>
                            {entry && <span className="en-sub">({entry.nameEn})</span>}
                          </span>
                          <span className="badge badge-muted">{entry?.categoryLabelTr ?? 'Öğe'}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
            gap: '0.55rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <button type="button" className="btn" onClick={onCancel}>
            Geri Dön ve Önce Bunları Yap
          </button>
          <button
            type="button"
            className={`btn ${allResolved ? 'btn-gold' : 'btn-primary'}`}
            onClick={onConfirmProceed}
          >
            {allResolved
              ? 'Tüm Eksikler Tamam — Görevi Tamamla'
              : 'Uyarıları Okudum — Görevi Yine de Tamamla'}
          </button>
        </div>
      </div>
    </div>
  );
};
