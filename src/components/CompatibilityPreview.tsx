import React, { useState } from 'react';
import { Heart, Users, Briefcase, ChevronDown } from 'lucide-react';
import { useI18n } from '../i18n';

const compatibilityMatrix: Record<'love' | 'friendship' | 'work', Record<string, { excellent: string[]; good: string[]; challenging: string[] }>> = {
    love: {
      ISTJ: { excellent: ['ESFJ', 'ISFJ'], good: ['ESTJ', 'ISTP'], challenging: ['ENFP', 'ENTP'] },
      ISFJ: { excellent: ['ESFJ', 'ISTJ'], good: ['ESTJ', 'ISFP'], challenging: ['ENTP', 'INTP'] },
      ESTJ: { excellent: ['ISFJ', 'ISTJ'], good: ['ESFJ', 'ESTP'], challenging: ['INFP', 'INTP'] },
      ESFJ: { excellent: ['ISTJ', 'ISFJ'], good: ['ESTJ', 'ESFP'], challenging: ['INTP', 'ISTP'] },
      ISTP: { excellent: ['ESTJ', 'ESFJ'], good: ['ISTJ', 'ISFP'], challenging: ['ENFJ', 'ENFJ'] },
      ISFP: { excellent: ['ESFJ', 'ESTJ'], good: ['ISFJ', 'ISTP'], challenging: ['ENTJ', 'ENTP'] },
      ESTP: { excellent: ['ISFJ', 'ISTJ'], good: ['ESFJ', 'ESTJ'], challenging: ['INFJ', 'INTJ'] },
      ESFP: { excellent: ['ISFJ', 'ISTJ'], good: ['ESFJ', 'ESTJ'], challenging: ['INTJ', 'INTP'] },
      INFJ: { excellent: ['ENFP', 'ENTP'], good: ['INFP', 'INTJ'], challenging: ['ESTP', 'ESFP'] },
      INFP: { excellent: ['ENFJ', 'ENTJ'], good: ['INFJ', 'INTP'], challenging: ['ESTJ', 'ESTP'] },
      INTJ: { excellent: ['ENFP', 'ENTP'], good: ['INFJ', 'INTP'], challenging: ['ESFP', 'ESFJ'] },
      INTP: { excellent: ['ENTJ', 'ENFJ'], good: ['INTJ', 'INFP'], challenging: ['ESFJ', 'ESTJ'] },
      ENFP: { excellent: ['INFJ', 'INTJ'], good: ['ENFJ', 'ENTP'], challenging: ['ISTJ', 'ISFJ'] },
      ENFJ: { excellent: ['INFP', 'INTP'], good: ['ENFP', 'INFJ'], challenging: ['ISTP', 'ISTJ'] },
      ENTJ: { excellent: ['INFP', 'INTP'], good: ['INTJ', 'ENTP'], challenging: ['ISFP', 'ISFJ'] },
      ENTP: { excellent: ['INFJ', 'INTJ'], good: ['ENFP', 'INTP'], challenging: ['ISFJ', 'ISTJ'] }
    },
    friendship: {
      ISTJ: { excellent: ['ESTJ', 'ISFJ'], good: ['ISTP', 'ESFJ'], challenging: ['ENFP', 'ENTP'] },
      ISFJ: { excellent: ['ESFJ', 'ISTJ'], good: ['ISFP', 'ESTJ'], challenging: ['ENTP', 'INTP'] },
      ESTJ: { excellent: ['ISTJ', 'ESFJ'], good: ['ESTP', 'ENTJ'], challenging: ['INFP', 'INTP'] },
      ESFJ: { excellent: ['ISFJ', 'ESTJ'], good: ['ESFP', 'ENFJ'], challenging: ['INTJ', 'INTP'] },
      ISTP: { excellent: ['ESTP', 'ISFP'], good: ['ISTJ', 'INTP'], challenging: ['ENFJ', 'INFJ'] },
      ISFP: { excellent: ['ESFP', 'ISTP'], good: ['ISFJ', 'INFP'], challenging: ['ENTJ', 'ESTJ'] },
      ESTP: { excellent: ['ISTP', 'ESFP'], good: ['ESTJ', 'ENTP'], challenging: ['INFJ', 'INTJ'] },
      ESFP: { excellent: ['ISFP', 'ESTP'], good: ['ESFJ', 'ENFP'], challenging: ['INTJ', 'INFJ'] },
      INFJ: { excellent: ['ENFJ', 'INFP'], good: ['INTJ', 'ENFP'], challenging: ['ESTP', 'ESFP'] },
      INFP: { excellent: ['ENFP', 'INFJ'], good: ['INTP', 'ISFP'], challenging: ['ESTJ', 'ENTJ'] },
      INTJ: { excellent: ['ENTJ', 'INTP'], good: ['INFJ', 'ENTP'], challenging: ['ESFP', 'ESFJ'] },
      INTP: { excellent: ['ENTP', 'INTJ'], good: ['INFP', 'ISTP'], challenging: ['ESFJ', 'ESTJ'] },
      ENFP: { excellent: ['INFP', 'ENTP'], good: ['ENFJ', 'INFJ'], challenging: ['ISTJ', 'ISTP'] },
      ENFJ: { excellent: ['INFJ', 'ENFP'], good: ['ESFJ', 'INFP'], challenging: ['ISTP', 'ISTJ'] },
      ENTJ: { excellent: ['INTJ', 'ENTP'], good: ['ESTJ', 'INTP'], challenging: ['ISFP', 'ISFJ'] },
      ENTP: { excellent: ['INTP', 'ENFP'], good: ['INTJ', 'ENTJ'], challenging: ['ISFJ', 'ISFP'] }
    },
    work: {
      ISTJ: { excellent: ['ENFP', 'ENTJ'], good: ['ESTJ', 'ISFJ'], challenging: ['INFP', 'ENTP'] },
      ISFJ: { excellent: ['ENTP', 'ENFJ'], good: ['ESFJ', 'ISTJ'], challenging: ['INTP', 'ENTJ'] },
      ESTJ: { excellent: ['INFP', 'INTP'], good: ['ISTJ', 'ENTJ'], challenging: ['ENFP', 'INFJ'] },
      ESFJ: { excellent: ['INTJ', 'INTP'], good: ['ISFJ', 'ENFJ'], challenging: ['ENTJ', 'ISTP'] },
      ISTP: { excellent: ['ENFJ', 'ESFJ'], good: ['ESTP', 'ISFP'], challenging: ['INFJ', 'ENFP'] },
      ISFP: { excellent: ['ENTJ', 'ESTJ'], good: ['ESFP', 'INFP'], challenging: ['INTJ', 'ENTJ'] },
      ESTP: { excellent: ['INFJ', 'INTJ'], good: ['ISTP', 'ESFP'], challenging: ['INFP', 'ISFJ'] },
      ESFP: { excellent: ['INTJ', 'INFJ'], good: ['ESTP', 'ENFJ'], challenging: ['ISTJ', 'INTP'] },
      INFJ: { excellent: ['ESTP', 'ESFP'], good: ['ENFJ', 'INFP'], challenging: ['ESTJ', 'ISTP'] },
      INFP: { excellent: ['ESTJ', 'ENTJ'], good: ['ENFP', 'INFJ'], challenging: ['ESTP', 'ISTJ'] },
      INTJ: { excellent: ['ESFP', 'ESFJ'], good: ['ENTJ', 'INTP'], challenging: ['ESFJ', 'ISFP'] },
      INTP: { excellent: ['ESFJ', 'ENTJ'], good: ['INTJ', 'ENTP'], challenging: ['ESFP', 'ISFJ'] },
      ENFP: { excellent: ['ISTJ', 'ISFJ'], good: ['ENTP', 'INFJ'], challenging: ['ISTJ', 'ESTJ'] },
      ENFJ: { excellent: ['ISTP', 'INTP'], good: ['ENFP', 'INFJ'], challenging: ['ISTP', 'ISTJ'] },
      ENTJ: { excellent: ['ISFP', 'INFP'], good: ['INTJ', 'ESTJ'], challenging: ['ISFP', 'ISFJ'] },
      ENTP: { excellent: ['ISFJ', 'ISTJ'], good: ['INTP', 'INTJ'], challenging: ['ISFJ', 'ESFJ'] }
    }
  } as const;

const contextMeta = [
  { key: 'love' as const, labelKey: 'compat.love', icon: Heart },
  { key: 'friendship' as const, labelKey: 'compat.friendship', icon: Users },
  { key: 'work' as const, labelKey: 'compat.work', icon: Briefcase },
] as const;

type Level = 'excellent' | 'good' | 'challenging';

const allTypes = Object.keys(compatibilityMatrix.love) as string[];

const tileStyles: Record<Level | 'neutral', string> = {
  excellent: 'border-[#ccebd9] bg-[#ecf8f1] text-[#14704a]',
  good: 'border-[#f3dfb8] bg-[#fff7e6] text-[#95600a]',
  challenging: 'border-[#ffd3c8] bg-[#fff0eb] text-[#b93c22]',
  neutral: 'border-[var(--surface-border)] bg-[var(--surface-soft)] text-[var(--text-muted)]',
};

const legend = [
  { key: 'excellent', labelKey: 'preview.excellent', descKey: 'preview.excellentDesc', dot: '#1b8f61' },
  { key: 'good', labelKey: 'preview.good', descKey: 'preview.goodDesc', dot: '#d6952b' },
  { key: 'challenging', labelKey: 'preview.challenging', descKey: 'preview.challengingDesc', dot: '#e05633' },
] as const;

const CompatibilityPreview: React.FC = () => {
  const { t } = useI18n();
  const [selectedContext, setSelectedContext] = useState<'love' | 'friendship' | 'work'>('love');
  const [selectedType, setSelectedType] = useState<string>('ENFJ');
  const contexts = contextMeta.map((item) => ({ ...item, label: t(item.labelKey) }));

  const getCompatibilityLevelFor = (base: string, other: string): Level | 'neutral' => {
    const data = compatibilityMatrix[selectedContext][base];
    if (!data) return 'neutral';
    if (data.excellent.includes(other)) return 'excellent';
    if (data.good.includes(other)) return 'good';
    if (data.challenging.includes(other)) return 'challenging';
    return 'neutral';
  };

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-[var(--surface-border)] bg-white p-5 shadow-[0_20px_45px_-32px_rgba(80,34,12,0.25),0_1px_2px_rgba(21,19,18,0.04)] sm:p-7 lg:p-8">
      <div className="flex flex-col gap-5 border-b border-[var(--surface-border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="g-eyebrow">Match Desk</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={t('preview.relationship')}>
            {contexts.map((c) => {
              const Icon = c.icon;
              const active = selectedContext === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedContext(c.key)}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    active
                      ? 'border-[var(--ink-strong)] bg-[var(--ink-strong)] text-white'
                      : 'border-[var(--surface-border)] bg-white text-[var(--text-muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink-strong)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="sm:min-w-[220px]">
          <label htmlFor="type-select" className="mb-2 block text-[11px] font-semibold text-[var(--text-muted)]">
            {t('preview.selectType')}
          </label>
          <div className="relative">
            <select
              id="type-select"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-[var(--surface-border)] bg-[var(--surface-soft)] pl-3.5 pr-9 text-[14px] font-semibold text-[var(--ink-strong)] outline-none transition-colors focus:border-[var(--brand)]"
            >
              {allTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-8 sm:gap-2.5">
        {allTypes.map((type) => {
          const level = getCompatibilityLevelFor(type, selectedType);
          const filled = level === 'excellent' ? 3 : level === 'good' ? 2 : level === 'challenging' ? 1 : 0;
          return (
            <div
              key={type}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 ${tileStyles[level]}`}
            >
              <span className="font-heading text-[14px] font-bold leading-none tracking-[-0.01em]">{type}</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 w-1.5 rounded-full bg-current ${dot < filled ? 'opacity-100' : 'opacity-20'}`}
                  />
                ))}
              </span>
              <span className="sr-only">
                {level === 'excellent'
                  ? t('preview.excellent')
                  : level === 'good'
                    ? t('preview.good')
                    : level === 'challenging'
                      ? t('preview.challenging')
                      : t('common.dataUnavailable')}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--surface-border)] pt-5 sm:grid-cols-3">
        {legend.map((item) => (
          <div key={item.key} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: item.dot }}
            />
            <div>
              <div className="text-[12.5px] font-semibold text-[var(--ink-strong)]">{t(item.labelKey)}</div>
              <div className="mt-1 text-[11.5px] leading-5 text-[var(--text-muted)]">{t(item.descKey)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(CompatibilityPreview);