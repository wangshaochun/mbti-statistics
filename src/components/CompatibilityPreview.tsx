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
  excellent: 'border-[#b6c1a6] bg-[#e2e8d8] text-[#3c4a33]',
  good: 'border-[#d8c092] bg-[#f1e4c9] text-[#6b4f20]',
  challenging: 'border-[#ddb39f] bg-[#f2dcd1] text-[#7a3920]',
  neutral: 'border-[var(--line)] bg-transparent text-[var(--ink)]/70',
};

const legend = [
  { key: 'excellent', labelKey: 'preview.excellent', descKey: 'preview.excellentDesc', dot: '#67735d' },
  { key: 'good', labelKey: 'preview.good', descKey: 'preview.goodDesc', dot: '#ad8143' },
  { key: 'challenging', labelKey: 'preview.challenging', descKey: 'preview.challengingDesc', dot: '#a4512d' },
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
    <div className="paper-card mx-auto max-w-5xl rounded-[3px] border border-[var(--line-strong)] p-5 shadow-[0_22px_45px_-34px_rgba(45,35,20,0.5)] sm:p-8 lg:p-10">
      <div className="grid gap-6 border-b border-[var(--line)] pb-7 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="eyebrow">Match Desk</p>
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
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition-colors duration-200 ${
                    active
                      ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]'
                      : 'border-[var(--line-strong)] bg-transparent text-[var(--ink)]/75 hover:border-[var(--ink)]/55 hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="type-select" className="eyebrow mb-2 block">
            {t('preview.selectType')}
          </label>
          <div className="relative">
            <select
              id="type-select"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full cursor-pointer appearance-none border-b border-[var(--ink)]/40 bg-transparent py-2 pl-0 pr-9 font-display text-[1.65rem] leading-none text-[var(--ink)] transition-colors focus:border-[var(--accent)] focus:outline-none sm:w-44"
            >
              {allTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--accent)]"
            />
          </div>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-4 gap-2 sm:gap-2.5 lg:grid-cols-8">
        {allTypes.map((type) => {
          const level = getCompatibilityLevelFor(type, selectedType);
          const filled = level === 'excellent' ? 3 : level === 'good' ? 2 : level === 'challenging' ? 1 : 0;
          return (
            <div
              key={type}
              className={`flex flex-col items-center justify-center gap-2.5 rounded-[3px] border px-2 py-3.5 ${tileStyles[level]}`}
            >
              <span className="font-display text-[1.15rem] leading-none tracking-[-0.01em]">{type}</span>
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

      <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[var(--line)] pt-6 sm:grid-cols-3">
        {legend.map((item) => (
          <div key={item.key} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: item.dot }}
            />
            <div>
              <div className="text-sm text-[var(--ink)]">{t(item.labelKey)}</div>
              <div className="mt-1 text-xs leading-5 text-[var(--muted)]">{t(item.descKey)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(CompatibilityPreview);