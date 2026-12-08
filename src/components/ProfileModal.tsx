import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Download,
  FolderPlus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AppStorageState } from '../types/checklist';
import { computeProgress, ProgressSummary } from '../utils/progress';
import { MAX_IMPORT_FILE_BYTES } from '../utils/storage';

interface Props {
  state: AppStorageState;
  progress: ProgressSummary;
  initialTab?: 'profiles' | 'progress';
  onClose: () => void;
  onSelectProfile: (id: string) => void;
  onCreateProfile: (name: string) => void;
  onDuplicateProfile: (id: string) => void;
  onRenameProfile: (id: string, name: string) => void;
  onDeleteProfile: (id: string) => void;
  onResetActiveProfile: () => void;
  onExportJson: () => void;
  onImportJson: (text: string) => { ok: boolean; error?: string };
}

export const ProfileModal: React.FC<Props> = ({
  state,
  progress,
  initialTab = 'profiles',
  onClose,
  onSelectProfile,
  onCreateProfile,
  onDuplicateProfile,
  onRenameProfile,
  onDeleteProfile,
  onResetActiveProfile,
  onExportJson,
  onImportJson,
}) => {
  const [tab, setTab] = useState<'profiles' | 'progress'>(initialTab);
  const [newSlotName, setNewSlotName] = useState('');
  const [importMsg, setImportMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      mountedRef.current = false;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size === 0) {
      setImportMsg({ type: 'err', text: 'Seçilen JSON dosyası boş.' });
      return;
    }
    if (file.size > MAX_IMPORT_FILE_BYTES) {
      setImportMsg({
        type: 'err',
        text: 'Dosya boyutu çok büyük (maksimum 5 MB desteklenir).',
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (!mountedRef.current) return;
      const res = onImportJson(String(reader.result ?? ''));
      if (res.ok) {
        setImportMsg({ type: 'ok', text: 'Yedek başarıyla geri yüklendi!' });
      } else {
        setImportMsg({ type: 'err', text: res.error ?? 'JSON okunamadı.' });
      }
    };
    reader.onerror = () => {
      if (!mountedRef.current) return;
      setImportMsg({ type: 'err', text: 'Dosya okunurken bir hata oluştu.' });
    };
    reader.readAsText(file, 'utf-8');
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Kayıt Profilleri ve İlerleme"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box" style={{ maxWidth: 740 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.85rem',
            paddingBottom: '0.6rem',
            borderBottom: '1px solid var(--border-strong)',
          }}
        >
          <div className="tab-strip" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`tab-pill ${tab === 'profiles' ? 'active' : ''}`}
              onClick={() => setTab('profiles')}
            >
              Kayıt Profilleri & JSON Yedek
            </button>
            <button
              type="button"
              className={`tab-pill ${tab === 'progress' ? 'active' : ''}`}
              onClick={() => setTab('progress')}
            >
              True %100 & Resmi %100 Özeti
            </button>
          </div>
          <button type="button" className="btn btn-icon btn-ghost" onClick={onClose} aria-label="Kapat">
            <X size={18} />
          </button>
        </div>

        {tab === 'profiles' ? (
          <div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 0 }}>
              Tüm değişiklikler tarayıcının yerel hafızasına (<code>localStorage</code>) otomatik
              kaydedilir. Birden fazla oyun kaydı (Save Slot) oluşturabilir veya JSON olarak yedekleyip
              başka bir cihaza aktarabilirsin.
            </p>

            {/* Create new slot */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.9rem' }}>
              <input
                className="search-input"
                style={{ paddingLeft: '0.75rem' }}
                placeholder="Yeni kayıt profili adı (örn: 2. Oynanış — Yüksek Onur)"
                value={newSlotName}
                onChange={(e) => setNewSlotName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && newSlotName.trim()) {
                    onCreateProfile(newSlotName.trim());
                    setNewSlotName('');
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (!newSlotName.trim()) return;
                  onCreateProfile(newSlotName.trim());
                  setNewSlotName('');
                }}
              >
                <FolderPlus size={15} />
                Yeni Slot
              </button>
            </div>

            {/* Slot list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              {state.profiles.map((prof) => {
                const isActive = prof.id === state.activeProfileId;
                const profProg = isActive ? progress : computeProgress(prof);
                return (
                  <div
                    key={prof.id}
                    className="card"
                    style={{
                      padding: '0.65rem 0.85rem',
                      borderColor: isActive ? 'var(--accent-gold)' : 'var(--border-subtle)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 180 }}>
                      {editingId === prof.id ? (
                        <div style={{ display: 'flex', gap: '0.35rem' }}>
                          <input
                            className="search-input"
                            style={{ padding: '0.25rem 0.5rem' }}
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && editText.trim()) {
                                onRenameProfile(prof.id, editText.trim());
                                setEditingId(null);
                              }
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn-sm btn-primary"
                            onClick={() => {
                              if (editText.trim()) onRenameProfile(prof.id, editText.trim());
                              setEditingId(null);
                            }}
                          >
                            Kaydet
                          </button>
                        </div>
                      ) : (
                        <>
                          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                            {prof.name}{' '}
                            {isActive && <span className="badge badge-gold">Aktif Kayıt</span>}
                          </div>
                          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                            True %100: %{profProg.true100.percent.toFixed(1)} ({profProg.true100.done}/{profProg.true100.total}) • Son güncelleme:{' '}
                            {new Date(prof.updatedAt).toLocaleString('tr-TR')}
                          </div>
                        </>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                      {!isActive && (
                        <button className="btn btn-sm btn-gold" onClick={() => onSelectProfile(prof.id)}>
                          Seç
                        </button>
                      )}
                      <button
                        className="btn btn-sm"
                        onClick={() => {
                          setEditingId(prof.id);
                          setEditText(prof.name);
                        }}
                      >
                        Adlandır
                      </button>
                      <button
                        className="btn btn-sm"
                        title="Kopyala"
                        onClick={() => onDuplicateProfile(prof.id)}
                      >
                        <Copy size={13} />
                      </button>
                      {state.profiles.length > 1 && (
                        <button
                          className="btn btn-sm"
                          title="Sil"
                          style={{ color: 'var(--accent-red)' }}
                          onClick={() => onDeleteProfile(prof.id)}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Backup & Reset */}
            <div
              className="card"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button className="btn btn-gold" onClick={onExportJson}>
                  <Download size={15} />
                  JSON Dışa Aktar
                </button>
                <button className="btn" onClick={() => fileRef.current?.click()}>
                  <Upload size={15} />
                  JSON İçe Aktar
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="application/json,.json"
                  aria-label="JSON Yedek Dosyası Seç"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                />
              </div>

              <button
                className="btn btn-sm"
                style={{ color: 'var(--accent-red)', borderColor: 'var(--accent-red)' }}
                onClick={() => {
                  if (window.confirm('Aktif kayıt profilindeki TÜM ilerleme sıfırlansın mı?')) {
                    onResetActiveProfile();
                  }
                }}
              >
                <RotateCcw size={14} />
                Aktif Kaydı Sıfırla
              </button>
            </div>

            {importMsg && (
              <div
                role={importMsg.type === 'ok' ? 'status' : 'alert'}
                className={`warning-box ${importMsg.type === 'ok' ? 'tip' : 'critical'}`}
                style={{ marginTop: '0.65rem' }}
              >
                {importMsg.text}
              </div>
            )}
          </div>
        ) : (
          <div>
            {/* True 100% Breakdown */}
            <div className="stats-strip">
              <div className="stat-tile">
                <div className="stat-label">TRUE %100 GENEL</div>
                <div className="stat-value">%{progress.true100.percent.toFixed(1)} </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {progress.true100.done} / {progress.true100.total} öğe
                </div>
              </div>
              <div className="stat-tile">
                <div className="stat-label">RESMİ %100 (BEST IN THE WEST)</div>
                <div className="stat-value" style={{ color: 'var(--accent-green)' }}>
                  %{progress.official100.percent.toFixed(1)}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {progress.official100.done} / {progress.official100.total} kriter
                </div>
              </div>
              <div className="stat-tile">
                <div className="stat-label">COMPENDIUM</div>
                <div className="stat-value">
                  {progress.compendiumCount.done} / {progress.compendiumCount.total}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  560 tam ansiklopedi
                </div>
              </div>
            </div>

            <h3 className="font-display" style={{ fontSize: '1rem', margin: '0.5rem 0' }}>
              True %100 Kategori Dağılımı
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.1rem' }}>
              {progress.true100.categories.map((cat) => (
                <div key={cat.id}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.8rem',
                      marginBottom: '0.2rem',
                    }}
                  >
                    <span>{cat.labelTr}</span>
                    <strong>
                      {cat.done} / {cat.total} (%{cat.percent.toFixed(1)})
                    </strong>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${cat.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <h3
              className="font-display"
              style={{
                fontSize: '1rem',
                margin: '0.8rem 0 0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <Award size={17} color="var(--accent-gold)" />
              Resmi Oyun İçi %100 (Best in the West) Kriterleri
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {progress.official100.criteria.map((cr) => (
                <div
                  key={cr.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.4rem 0.65rem',
                    borderRadius: '8px',
                    background: cr.completed ? 'var(--accent-green-soft)' : 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.79rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    {cr.completed ? (
                      <Check size={14} color="var(--accent-green)" />
                    ) : (
                      <span style={{ width: 14, textAlign: 'center', color: 'var(--text-muted)' }}>•</span>
                    )}
                    <span className="badge badge-muted">{cr.groupTr}</span>
                    <span>{cr.labelTr}</span>
                  </div>
                  <strong>
                    {cr.current} / {cr.target}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
