import { useState } from 'react';
import Link from '../components/CrawlSafeLink';
import { Target, ArrowRight, RotateCcw, Heart, CheckCircle, Zap, Award, Crown, Brain, Sparkles, Info } from 'lucide-react';
import Seo from '../components/Seo';
import TrustNotice from '../components/TrustNotice';
import { TypeDesc } from '../data/diagnostics';
import { getTypeDescriptions } from '../data/localized';
import { normalizeLocale, questionBankLocale } from '../i18n/config';
import { useI18n } from '../i18n';
import { GetStaticProps } from 'next';

// New Question Type from JSON
type MbtiOption = {
  answerName: string;
  answerCode: string;
  characterType: string;
};

type MbtiQuestion = {
  questionName: string;
  questionAttribute: string;
  questionDescription: string;
  options: MbtiOption[];
};

type Props = {
  typeDescriptions: Record<string, TypeDesc>;
  availableVersions: string[];
};

const TYPE_GRADIENTS: Record<string, [string, string]> = {
  ENFJ: ['#22C55E', '#059669'],
  INFP: ['#3B82F6', '#0891B2'],
  ENTJ: ['#A855F7', '#4F46E5'],
  ENFP: ['#4ADE80', '#3B82F6'],
  INTJ: ['#9333EA', '#2563EB'],
  INFJ: ['#6366F1', '#A855F7'],
  ENTP: ['#F97316', '#EF4444'],
  INTP: ['#6B7280', '#3B82F6'],
  ESTJ: ['#2563EB', '#4F46E5'],
  ISTJ: ['#4B5563', '#2563EB'],
  ESFJ: ['#EC4899', '#F43F5E'],
  ISFJ: ['#14B8A6', '#22C55E'],
  ESTP: ['#EA580C', '#EAB308'],
  ISTP: ['#4B5563', '#16A34A'],
  ESFP: ['#DB2777', '#A855F7'],
  ISFP: ['#16A34A', '#14B8A6'],
};

const Diagnostics = ({ typeDescriptions, availableVersions }: Props) => {
  const { t, locale, localePath } = useI18n();
  const [testMode, setTestMode] = useState<'selection' | 'testing' | 'result'>('selection');
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);
  const [questions, setQuestions] = useState<MbtiQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState<string | false>(false);
  const [loading, setLoading] = useState(false);

  const startTest = async (version: string) => {
    setLoading(true);
    setSelectedVersion(version);
    try {
      const bank = questionBankLocale(locale);
      const response = await fetch(`/question/${version}_${bank}.json`);
      if (!response.ok) throw new Error(`Question bank not found: ${version}_${bank}`);
      const data = await response.json();
      setQuestions(data);
      setTestMode('testing');
      setCurrentQuestion(0);
      setAnswers({});
    } catch (error) {
      console.error('Failed to load questions:', error);
      alert(t('diag.loadError'));
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (charType: string) => {
    const newAnswers = { ...answers, [currentQuestion]: charType };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (allAnswers: Record<number, string>) => {
    const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 } as Record<string, number>;

    Object.values(allAnswers).forEach((charType) => {
      if (counts[charType] !== undefined) {
        counts[charType]++;
      }
    });

    const type =
      (counts.E >= counts.I ? 'E' : 'I') +
      (counts.S >= counts.N ? 'S' : 'N') +
      (counts.T >= counts.F ? 'T' : 'F') +
      (counts.J >= counts.P ? 'J' : 'P');

    setShowResult(type);
    setTestMode('result');
  };

  const resetDiagnostic = () => {
    setTestMode('selection');
    setSelectedVersion(null);
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      const newAnswers = { ...answers };
      delete newAnswers[currentQuestion];
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleShareTwitter = () => {
    const type = showResult as string;
    if (!type) return;
    const name = typeDescriptions[type]?.name ?? '';
    const text = `${t('diag.resultSeoDesc', { type, name })} ${t('common.footerSiteName')}`;
    const url = `${window.location.origin}${localePath(`/type/${type.toLowerCase()}`)}`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer,width=550,height=420');
  };

  const handleSaveImage = () => {
    const type = showResult as string;
    if (!type) return;
    const result = typeDescriptions[type];
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const [colorStart, colorEnd] = TYPE_GRADIENTS[type] ?? ['#3B82F6', '#8B5CF6'];
    const fontFamily = '"PingFang SC", "Hiragino Sans", "Microsoft YaHei", "Malgun Gothic", "Noto Sans JP", "Noto Sans KR", "Noto Sans", sans-serif';
    const setFont = (size: number, weight = 'normal') => {
      ctx.font = `${weight} ${size}px ${fontFamily}`;
    };
    const roundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };
    const wrapLines = (text: string, maxWidth: number) => {
      const lines: string[] = [];
      text.split('\n').forEach((paragraph) => {
        let line = '';
        for (const char of paragraph) {
          const test = line + char;
          if (line && ctx.measureText(test).width > maxWidth) {
            const lastSpace = line.lastIndexOf(' ');
            if (lastSpace > 0 && /[A-Za-z0-9]/.test(char)) {
              lines.push(line.slice(0, lastSpace));
              line = `${line.slice(lastSpace + 1)}${char}`;
            } else {
              lines.push(line);
              line = char;
            }
          } else {
            line = test;
          }
        }
        lines.push(line);
      });
      return lines;
    };

    // Background
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Card with shadow
    const cardX = 54;
    const cardY = 54;
    const cardW = 972;
    const cardH = 1242;
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.12)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 16;
    ctx.fillStyle = '#FFFFFF';
    roundedRect(cardX, cardY, cardW, cardH, 48);
    ctx.fill();
    ctx.restore();

    // Top accent bar
    const gradient = ctx.createLinearGradient(cardX, 0, cardX + cardW, 0);
    gradient.addColorStop(0, colorStart);
    gradient.addColorStop(1, colorEnd);
    ctx.save();
    roundedRect(cardX, cardY, cardW, cardH, 48);
    ctx.clip();
    ctx.fillStyle = gradient;
    ctx.fillRect(cardX, cardY, cardW, 28);
    ctx.restore();

    // Header caption
    setFont(32, 'bold');
    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t('diag.resultTitle'), canvas.width / 2, 168);

    // Type badge
    const badgeSize = 300;
    const badgeX = (canvas.width - badgeSize) / 2;
    const badgeY = 210;
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.18)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 14;
    roundedRect(badgeX, badgeY, badgeSize, badgeSize, 64);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.restore();
    setFont(132, '900');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(type, canvas.width / 2, badgeY + badgeSize / 2 + 8);

    // Type name
    setFont(62, 'bold');
    ctx.fillStyle = '#1E293B';
    const nameLines = wrapLines(result?.name ?? type, 820);
    let cursorY = 612;
    nameLines.forEach((line) => {
      ctx.fillText(line, canvas.width / 2, cursorY);
      cursorY += 76;
    });

    // Description
    setFont(36);
    ctx.fillStyle = '#475569';
    const descLines = wrapLines(result?.description ?? '', 800);
    cursorY += 14;
    descLines.slice(0, 5).forEach((line) => {
      ctx.fillText(line, canvas.width / 2, cursorY);
      cursorY += 54;
    });

    // Divider
    const dividerY = 1080;
    const dividerWidth = 120;
    ctx.fillStyle = gradient;
    roundedRect((canvas.width - dividerWidth) / 2, dividerY, dividerWidth, 8, 4);
    ctx.fill();

    // Footer
    setFont(34, 'bold');
    ctx.fillStyle = '#334155';
    ctx.fillText(t('common.footerSiteName'), canvas.width / 2, 1168);
    setFont(26);
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(window.location.host, canvas.width / 2, 1224);

    const filename = `mbti-${type.toLowerCase()}.png`;
    const triggerDownload = (href: string) => {
      const link = document.createElement('a');
      link.href = href;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
    };

    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => {
        if (!blob) {
          triggerDownload(canvas.toDataURL('image/png'));
          return;
        }
        const blobUrl = URL.createObjectURL(blob);
        triggerDownload(blobUrl);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
      }, 'image/png');
    } else {
      triggerDownload(canvas.toDataURL('image/png'));
    }
  };

  // Decorative SVG Components
  const DecorativeBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      <svg className="absolute top-0 left-0 w-64 h-64 text-blue-50 opacity-50 transform -translate-x-1/2 -translate-y-1/2" fill="currentColor" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="100" />
      </svg>
      <svg className="absolute bottom-0 right-0 w-96 h-96 text-purple-50 opacity-50 transform translate-x-1/3 translate-y-1/3" fill="currentColor" viewBox="0 0 200 200">
        <rect width="200" height="200" rx="40" transform="rotate(15)" />
      </svg>
      <svg className="absolute top-1/2 right-0 w-32 h-32 text-yellow-50 opacity-40 transform translate-x-1/2" fill="currentColor" viewBox="0 0 200 200">
        <path d="M100 0 L120 80 L200 100 L120 120 L100 200 L80 120 L0 100 L80 80 Z" />
      </svg>
    </div>
  );

  if (testMode === 'selection') {
    const versions = ([
      {
        id: '93',
        title: t('diag.basicTitle'),
        description: t('diag.basicDesc'),
        icon: <Zap className="w-8 h-8 text-[#FBC02D]" />,
        questions: 93,
        time: t('diag.timeBasic'),
        color: 'bg-[#FFF9C4] border-[#FBC02D] shadow-[#FBC02D]'
      },
      {
        id: '145',
        title: t('diag.advancedTitle'),
        description: t('diag.advancedDesc'),
        icon: <Award className="w-8 h-8 text-[#039BE5]" />,
        questions: 145,
        time: t('diag.timeAdvanced'),
        color: 'bg-[#E1F5FE] border-[#039BE5] shadow-[#039BE5]'
      },
      {
        id: '200',
        title: t('diag.fullTitle'),
        description: t('diag.fullDesc'),
        icon: <Crown className="w-8 h-8 text-[#8E24AA]" />,
        questions: 200,
        time: t('diag.timeFull'),
        color: 'bg-[#F3E5F5] border-[#8E24AA] shadow-[#8E24AA]'
      }
    ] as const).filter((version) => availableVersions.includes(version.id));

    return (
      <div className="min-h-screen py-12 relative overflow-hidden font-sans">
        <DecorativeBackground />
        <Seo title={t('diag.seoSelection')} description={t('diag.seoSelectionDesc')} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-white rounded-3xl mb-6 shadow-[0_6px_0_rgba(0,0,0,0.05)] border-2 border-gray-100">
              <Brain className="w-14 h-14 text-[#4FC3F7]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 tracking-tight drop-shadow-sm">{t('diag.title')}</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium leading-relaxed">
              {t('diag.subtitle')}
            </p>
          </div>

          <TrustNotice kind="diagnostics" className="mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {versions.map((v) => (
              <button
                key={v.id}
                onClick={() => startTest(v.id)}
                disabled={loading}
                className={`flex flex-col p-8 rounded-3xl border-2 transition-all duration-200 text-left group relative overflow-hidden ${v.color} ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-1 active:translate-y-[4px] active:shadow-none shadow-[0_8px_0_rgba(0,0,0,0.2)]'}`}
              >
                <div className="mb-6 p-4 bg-white/80 rounded-2xl shadow-sm w-fit group-hover:scale-110 transition-transform duration-300 backdrop-blur-sm">
                  {v.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{v.title}</h3>
                <p className="text-gray-700 mb-8 flex-grow leading-relaxed font-medium">{v.description}</p>
                <div className="space-y-3 border-t border-black/5 pt-6">
                  <div className="flex items-center text-sm font-bold text-gray-700">
                    <Sparkles className="w-4 h-4 mr-3 text-gray-600" />
                    {t('diag.questionCount', { count: v.questions })}
                  </div>
                  <div className="flex items-center text-sm font-bold text-gray-700">
                    <Target className="w-4 h-4 mr-3 text-gray-600" />
                    {t('diag.estimatedTime', { time: v.time })}
                  </div>
                </div>
                {loading && selectedVersion === v.id && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-blue-600"></div>
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="bg-[#E0F2F1] rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 border-2 border-[#B2DFDB] shadow-[0_8px_0_#B2DFDB]">
            <div className="p-5 bg-white rounded-2xl shadow-sm border-2 border-[#B2DFDB]">
              <Info className="w-10 h-10 text-[#009688]" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">{t('diag.whichTitle')}</h4>
              <p className="text-gray-700 font-medium leading-relaxed">
                {t('diag.whichDesc')}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (testMode === 'result' && showResult) {
    const result = typeDescriptions[showResult as string];
    return (
      <div className="min-h-screen py-12 relative overflow-hidden font-sans">
        <DecorativeBackground />
        <Seo
          title={t('diag.resultSeo', { type: showResult })}
          description={t('diag.resultSeoDesc', { type: showResult, name: result?.name ?? '' })}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block p-4 bg-[#E8F5E9] rounded-full mb-6 border-2 border-[#A5D6A7] shadow-[0_4px_0_#A5D6A7]">
              <CheckCircle className="w-12 h-12 text-[#43A047]" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{t('diag.resultTitle')}</h1>
            <p className="text-xl text-gray-600 font-medium">{t('diag.resultSubtitle')}</p>
          </div>

          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-8 md:p-12 mb-10 border-2 border-gray-100 relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-full h-3 bg-gradient-to-r ${result?.color ?? 'from-blue-500 to-purple-600'}`}></div>
            <div className="text-center mb-12">
              <div className={`w-40 h-40 bg-gradient-to-br ${result?.color ?? 'from-blue-500 to-purple-600'} rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_10px_20px_rgba(0,0,0,0.1)] transform rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white`}>
                <span className="text-5xl font-black text-white tracking-tighter drop-shadow-md">{showResult}</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">{result?.name ?? showResult}</h2>
              <div className="w-20 h-2 bg-gray-100 rounded-full mx-auto mb-8"></div>
              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto font-medium">{result?.description ?? ''}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#F0F7F4] rounded-3xl p-8 border-2 border-gray-100 hover:border-[#4FC3F7] transition-colors duration-300">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <Sparkles className="w-6 h-6 mr-3 text-[#4FC3F7]" />
                  {t('diag.nextSteps')}
                </h3>
                <div className="space-y-4">
                  <Link
                    href={`/type/${(showResult as string).toLowerCase()}`}
                    className="flex items-center justify-between p-5 bg-white rounded-2xl border-2 border-gray-200 shadow-[0_4px_0_#E0E0E0] hover:-translate-y-1 active:translate-y-[2px] active:shadow-none transition-all group"
                  >
                    <span className="font-bold text-gray-700">{t('diag.viewDetail')}</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#4FC3F7] group-hover:translate-x-1 transition-all" />
                  </Link>
                  <Link
                    href="/compatibility"
                    className="flex items-center justify-between p-5 bg-white rounded-2xl border-2 border-gray-200 shadow-[0_4px_0_#E0E0E0] hover:-translate-y-1 active:translate-y-[2px] active:shadow-none transition-all group"
                  >
                    <span className="font-bold text-gray-700">{t('diag.checkCompatibility')}</span>
                    <Heart className="w-5 h-5 text-gray-400 group-hover:text-[#FF8A80] transition-all" />
                  </Link>
                </div>
              </div>

              <div className="bg-[#F3E5F5] rounded-3xl p-8 border-2 border-gray-100 hover:border-[#AB47BC] transition-colors duration-300">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <Target className="w-6 h-6 mr-3 text-[#AB47BC]" />
                  {t('diag.shareTitle')}
                </h3>
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={handleShareTwitter}
                    className="w-full p-5 bg-[#42A5F5] text-white font-bold rounded-2xl shadow-[0_4px_0_#1E88E5] border-2 border-[#1E88E5] hover:bg-[#64B5F6] active:shadow-none active:translate-y-[4px] transition-all"
                  >
                    {t('diag.shareTwitter')}
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveImage}
                    className="w-full p-5 bg-white text-gray-700 font-bold rounded-2xl border-2 border-gray-200 shadow-[0_4px_0_#E0E0E0] hover:bg-gray-50 active:shadow-none active:translate-y-[4px] transition-all"
                  >
                    {t('diag.saveImage')}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={resetDiagnostic}
              className="flex items-center justify-center space-x-2 px-8 py-4 bg-[#37474F] text-white font-bold rounded-2xl shadow-[0_6px_0_#263238] border-2 border-[#263238] hover:bg-[#455A64] active:shadow-none active:translate-y-[6px] transition-all"
            >
              <RotateCcw className="w-5 h-5" />
              <span>{t('diag.retake')}</span>
            </button>
            <Link
              href="/"
              className="flex items-center justify-center space-x-2 px-8 py-4 bg-white text-gray-700 font-bold rounded-2xl border-2 border-gray-200 shadow-[0_6px_0_#E0E0E0] hover:bg-gray-50 active:shadow-none active:translate-y-[6px] transition-all"
            >
              <span>{t('common.backHome')}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Testing Mode
  return (
    <div className="min-h-screen py-12 font-sans">
      <DecorativeBackground />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Seo
          title={t('diag.seoSelection')}
          description={t('diag.seoSelectionDesc')}
        />

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="p-3 bg-[#E1F5FE] rounded-2xl border-2 border-[#B3E5FC] shadow-[0_4px_0_#B3E5FC]">
              <Target className="w-8 h-8 text-[#039BE5]" />
            </div>
            <span className="ml-4 text-lg font-bold text-gray-500 bg-white px-4 py-2 rounded-xl border-2 border-gray-100 shadow-sm">
              {selectedVersion === '93' ? t('diag.basicLabel') : selectedVersion === '145' ? t('diag.advancedLabel') : t('diag.fullLabel')}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="max-w-2xl mx-auto bg-white p-4 rounded-2xl border-2 border-gray-100 shadow-sm">
            <div className="flex justify-between text-sm font-bold text-gray-500 mb-3">
              <span>{t('diag.progress')}</span>
              <span className="text-[#039BE5]">{currentQuestion + 1} / {questions.length}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-6 p-1 border-2 border-gray-200">
              <div
                className="bg-[#4FC3F7] h-3 rounded-full transition-all duration-500 ease-out shadow-[0_2px_0_#0288D1]"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] p-8 md:p-12 mb-8 border-2 border-gray-100 relative">
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-[#4FC3F7] text-white px-6 py-2 rounded-full font-bold shadow-[0_4px_0_#0288D1] border-2 border-[#0288D1]">
            Q{currentQuestion + 1}
          </div>

          <div className="mt-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-10 text-center leading-tight">
              {questions[currentQuestion]?.questionName}
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {questions[currentQuestion]?.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.characterType)}
                  className="w-full p-6 text-left bg-[#F0F7F4] rounded-2xl border-2 border-gray-200 shadow-[0_4px_0_#E0E0E0] hover:bg-white hover:-translate-y-1 active:translate-y-[2px] active:shadow-none transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-700 group-hover:text-[#039BE5] transition-colors">
                      {option.answerName}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center group-hover:border-[#4FC3F7] group-hover:bg-[#E1F5FE] transition-all">
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#039BE5] transition-all" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mb-12">
          <button
            onClick={goBack}
            disabled={currentQuestion === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold transition-all border-2 ${
              currentQuestion === 0
                ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                : 'bg-white text-gray-700 border-gray-200 shadow-[0_4px_0_#E0E0E0] hover:-translate-y-1 active:translate-y-[2px] active:shadow-none'
            }`}
          >
            <span>{t('diag.previous')}</span>
          </button>

          <button
            onClick={resetDiagnostic}
            className="flex items-center space-x-2 px-6 py-3 text-gray-500 hover:text-[#FF8A80] font-bold transition-colors bg-white rounded-2xl border-2 border-transparent hover:border-[#FFCDD2] hover:bg-[#FFEBEE]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t('diag.abort')}</span>
          </button>
        </div>

        {/* Tips */}
        <div className="bg-[#37474F] rounded-3xl p-8 text-white relative overflow-hidden shadow-[0_8px_0_#263238] border-2 border-[#263238]">
          <Sparkles className="absolute top-4 right-4 w-12 h-12 text-white/10" />
          <h3 className="text-xl font-bold mb-4 flex items-center text-[#4FC3F7]">
            <Info className="w-6 h-6 mr-2" />
            {t('diag.tipsTitle')}
          </h3>
          <ul className="space-y-3 text-gray-300 font-medium">
            <li className="flex items-start">
              <span className="mr-2 text-[#4FC3F7]">•</span>
              {t('diag.tip1')}
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-[#4FC3F7]">•</span>
              {t('diag.tip2')}
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-[#4FC3F7]">•</span>
              {t('diag.tip3')}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export const getStaticProps: GetStaticProps<Props> = async ({ locale }) => {
  const activeLocale = normalizeLocale(locale);
  const bank = questionBankLocale(activeLocale);
  const fs = await import('fs');
  const path = await import('path');
  const availableVersions = ['93', '145', '200'].filter((version) =>
    fs.existsSync(
      path.join(process.cwd(), 'public', 'question', `${version}_${bank}.json`)
    )
  );
  return {
    props: {
      typeDescriptions: getTypeDescriptions(activeLocale),
      availableVersions,
    },
  };
};

export default Diagnostics;
