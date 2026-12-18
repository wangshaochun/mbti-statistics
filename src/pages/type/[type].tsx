
import Seo from '../../components/Seo';
import TrustNotice from '../../components/TrustNotice';
import { BreadcrumbStructuredData } from '../../components/StructuredData';
import seoConfig from '../../config/seo.config';
import Link from 'next/link';
import { ArrowLeft, Users, Heart, Briefcase, Star, HeartHandshake, AlertTriangle, MessageCircle, Sparkles, Newspaper } from 'lucide-react';
import { allTypes, TypeInfo } from '../../data/types';
import { getCharacterExamples, getTypeData } from '../../data/localized';
import { locales, normalizeLocale } from '../../i18n/config';
import { useI18n } from '../../i18n';
import type { BlogPostMeta } from '../../lib/blog';

type RelatedType = { type: string; name: string; desc: string; color: string };

type TypeDetailProps = {
  type: string;
  data: TypeInfo | null;
  relatedBlogs: BlogPostMeta[];
  relatedTypes: RelatedType[];
  characterExamples: ReturnType<typeof getCharacterExamples>;
};

export default function TypeDetailPage({ type, data, relatedBlogs, relatedTypes, characterExamples }: TypeDetailProps) {
  const { t, formatDate, localePath } = useI18n();
  const upperType = type ? type.toUpperCase() : undefined;
  const currentType = data;
  const safeRelatedBlogs = relatedBlogs ?? [];

  if (!currentType) {
    return (
      <div className="min-h-screen py-12">
        <Seo title={t('typeDetail.notFoundSeoTitle')} description={t('common.typeNotFoundDesc')} />
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('common.typeNotFound')}</h1>
          <Link href="/types" className="text-blue-600 hover:text-blue-700">{t('common.backToTypes')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <Seo
        title={t('typeDetail.seoTitle', { name: currentType.name, type: upperType ?? '' })}
        description={currentType.description || t('typeDetail.descriptionFallback')}
      />
      <BreadcrumbStructuredData
        items={[
          { name: t('common.home'), url: `${seoConfig.siteUrl}${localePath('/')}` },
          { name: t('nav.types'), url: `${seoConfig.siteUrl}${localePath('/types')}` },
          {
            name: `${currentType.name} (${upperType ?? ''})`,
            url: `${seoConfig.siteUrl}${localePath(`/type/${upperType?.toLowerCase() ?? ''}`)}`,
          },
        ]}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="mb-8">
          <Link href="/types" className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.backToTypes')}
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl font-bold text-white">{upperType}</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {currentType.name} ({upperType})
          </h1>
          {currentType.description && (
            <p className="text-xl text-gray-600 mb-4">{currentType.description}</p>
          )}
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full">
            <Users className="w-4 h-4" />
            {currentType.category && <span className="font-medium">{currentType.category}</span>}
            {currentType.percentage && <>
              <span>•</span>
              <span>{currentType.percentage}</span>
            </>}
          </div>
        </div>

        <TrustNotice kind="type" className="mb-12" />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Characteristics */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('typeDetail.traitsTitle')}</h2>
            <div className="space-y-4">
              {currentType.traits?.map((trait: string, index: number) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">{trait}</span>
                </div>
              )) || <p className="text-sm text-gray-500">{t('typeDetail.noInfo')}</p>}
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="space-y-6">
            <div className="bg-green-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center">
                <Star className="w-5 h-5 mr-2" />
                {t('typeDetail.strengthsTitle')}
              </h3>
              <div className="space-y-2">
                {currentType.strengths?.map((strength: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    <span className="text-green-700 text-sm">{strength}</span>
                  </div>
                )) || <p className="text-sm text-green-700">{t('typeDetail.noData')}</p>}
              </div>
            </div>

            <div className="bg-red-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-red-800 mb-4">{t('typeDetail.cautionsTitle')}</h3>
              <div className="space-y-2">
                {currentType.weaknesses?.map((weakness: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                    <span className="text-red-700 text-sm">{weakness}</span>
                  </div>
                )) || <p className="text-sm text-red-700">{t('typeDetail.noData')}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Compatibility Section */}
        {currentType.compatibility && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center">
              <Heart className="w-6 h-6 mr-2" />
              {t('typeDetail.compatibilityTitle')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-green-50 rounded-2xl p-6 border-2 border-green-200">
                <h3 className="text-xl font-bold text-green-800 mb-4">{t('typeDetail.excellent')}</h3>
                <div className="flex flex-wrap gap-2">
                  {currentType.compatibility.excellent.map((item: string) => (
                    <Link
                      key={item}
                      href={`/type/${item.toLowerCase()}`}
                      className="px-3 py-1 bg-green-200 text-green-800 rounded-lg text-sm font-medium hover:bg-green-300 transition-colors"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
                <p className="text-green-700 text-sm mt-3">{t('typeDetail.excellentDesc')}</p>
              </div>
              <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
                <h3 className="text-xl font-bold text-blue-800 mb-4">{t('typeDetail.good')}</h3>
                <div className="flex flex-wrap gap-2">
                  {currentType.compatibility.good.map((item: string) => (
                    <Link
                      key={item}
                      href={`/type/${item.toLowerCase()}`}
                      className="px-3 py-1 bg-blue-200 text-blue-800 rounded-lg text-sm font-medium hover:bg-blue-300 transition-colors"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
                <p className="text-blue-700 text-sm mt-3">{t('typeDetail.goodDesc')}</p>
              </div>
              <div className="bg-red-50 rounded-2xl p-6 border-2 border-red-200">
                <h3 className="text-xl font-bold text-red-800 mb-4">{t('typeDetail.challenging')}</h3>
                <div className="flex flex-wrap gap-2">
                  {currentType.compatibility.challenging.map((item: string) => (
                    <Link
                      key={item}
                      href={`/type/${item.toLowerCase()}`}
                      className="px-3 py-1 bg-red-200 text-red-800 rounded-lg text-sm font-medium hover:bg-red-300 transition-colors"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
                <p className="text-red-700 text-sm mt-3">{t('typeDetail.challengingDesc')}</p>
              </div>
            </div>
          </div>
        )}

        {/* Pair Highlights (dynamic showcase) */}
        {currentType.pairHighlights && currentType.pairHighlights.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center">
              <HeartHandshake className="w-6 h-6 mr-2 text-pink-600" />
              {t('typeDetail.pairHighlightsTitle')}
            </h2>
            {currentType.pairHighlights.map((pair, index) => (
              <div key={index} id={`pair-${upperType}-${pair.partner}`} className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 shadow-sm mb-6 border border-pink-100">
                <h3 className="text-xl font-bold mb-3 text-gray-900">{pair.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line mb-4">{pair.description}</p>
                <div className="flex gap-3">
                  <Link
                    href={`/type/${upperType?.toLowerCase()}`}
                    className="px-4 py-2 bg-white text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-50 transition-colors border border-purple-200"
                  >
                    {t('typeDetail.typeDetailLink', { type: upperType ?? '' })}
                  </Link>
                  <Link
                    href={`/type/${pair.partner.toLowerCase()}`}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                  >
                    {t('typeDetail.typeDetailLink', { type: pair.partner })}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Career Suggestions */}
        {currentType.careers && currentType.careers.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center">
              <Briefcase className="w-6 h-6 mr-2" />
              {t('typeDetail.careersTitle')}
            </h2>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 border border-purple-100">
              {/* Career Reasons Section */}
              {currentType.careerReasons && (
                <div className="mb-6 bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-purple-900 mb-3 flex items-center">
                    <Star className="w-5 h-5 mr-2 text-purple-600" />
                    {t('typeDetail.careerReasonsTitle')}
                  </h3>
                  {currentType.careerReasons.why && (
                    <p className="text-gray-700 mb-4 leading-relaxed">{currentType.careerReasons.why}</p>
                  )}
                  {currentType.careerReasons.strengths && currentType.careerReasons.strengths.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-purple-800">{t('typeDetail.careerStrengths')}</p>
                      <ul className="space-y-2">
                        {currentType.careerReasons.strengths.map((strength: string, idx: number) => (
                          <li key={idx} className="flex items-start text-sm text-gray-700">
                            <span className="mt-1 mr-2 text-purple-600">✓</span>
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Career List */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                {currentType.careers.map((career: string, index: number) => (
                  <div key={index} className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-gray-700 font-medium">{career}</div>
                  </div>
                ))}
              </div>

              {/* Link to Career Compatibility Page */}
              <div className="text-center mt-6 pt-6 border-t border-purple-200">
                <Link
                  href="/careers"
                  className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors shadow-sm"
                >
                  <Briefcase className="w-5 h-5 mr-2" />
                  {t('typeDetail.viewAllCareers')}
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Additional Analysis */}
        <div className="max-w-6xl mx-auto px-0 sm:px-0 lg:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Cognitive Functions */}
            <div className="bg-yellow-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-yellow-800 mb-4">{t('typeDetail.cognitiveTitle')}</h3>
              {currentType.cognitiveFunctions ? (
                <div className="space-y-3 text-sm text-gray-700">
                  <div><strong>{t('typeDetail.cognitive.dominant')}:</strong> {currentType.cognitiveFunctions.dominant}</div>
                  <div><strong>{t('typeDetail.cognitive.auxiliary')}:</strong> {currentType.cognitiveFunctions.auxiliary}</div>
                  <div><strong>{t('typeDetail.cognitive.tertiary')}:</strong> {currentType.cognitiveFunctions.tertiary}</div>
                  <div><strong>{t('typeDetail.cognitive.inferior')}:</strong> {currentType.cognitiveFunctions.inferior}</div>
                </div>
              ) : (
                <p className="text-sm text-gray-500">{t('typeDetail.noCognitive')}</p>
              )}
            </div>

            {/* Work Environment */}
            <div className="bg-indigo-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-indigo-800 mb-4">{t('typeDetail.workEnvTitle')}</h3>
              {currentType.workEnvironment && currentType.workEnvironment.length ? (
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-2">
                  {currentType.workEnvironment.map((env: string, idx: number) => (
                    <li key={idx}>{env}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">{t('typeDetail.noWorkEnv')}</p>
              )}
            </div>

            {/* Leadership & Growth */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('typeDetail.leadershipTitle')}</h3>
              {currentType.leadershipStyle && (
                <div className="mb-3 text-sm text-gray-700">
                  <strong className="block">{t('typeDetail.leadershipLabel')}:</strong>
                  <p>{currentType.leadershipStyle}</p>
                </div>
              )}
              {currentType.growthTips && currentType.growthTips.length ? (
                <div>
                  <strong className="block text-sm text-gray-700 mb-2">{t('typeDetail.growthTipsLabel')}:</strong>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-2">
                    {currentType.growthTips.map((tip: string, idx: number) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-sm text-gray-500">{t('typeDetail.noGrowthTips')}</p>
              )}
            </div>
          </div>
        </div>

        {/* Love Tendencies */}
        {currentType.loveTendencies && (
          <div className="mb-12">
            <div className="bg-pink-50 rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-pink-800 mb-4 flex items-center">
                <HeartHandshake className="w-6 h-6 mr-3" />
                {t('typeDetail.loveTitle')}
              </h2>
              {currentType.loveTendencies.approach && (
                <p className="text-pink-900 text-sm md:text-base mb-6 leading-relaxed">
                  {currentType.loveTendencies.approach}
                </p>
              )}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-pink-900 mb-3">{t('typeDetail.loveStrengths')}</h3>
                  <ul className="space-y-2 text-sm text-pink-900">
                    {currentType.loveTendencies.strengths.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mt-1 mr-2 text-pink-600">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-pink-900 mb-3">{t('typeDetail.loveChallenges')}</h3>
                  <ul className="space-y-2 text-sm text-pink-900">
                    {currentType.loveTendencies.challenges.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mt-1 mr-2 text-pink-600">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-pink-900 mb-3">{t('typeDetail.loveAdvice')}</h3>
                  <ul className="space-y-2 text-sm text-pink-900">
                    {currentType.loveTendencies.advice.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mt-1 mr-2 text-pink-600">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {currentType.loveTendencies.idealPartnerTraits && currentType.loveTendencies.idealPartnerTraits.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-pink-800 mb-2">{t('typeDetail.idealPartnerTraits')}</h3>
                  <div className="flex flex-wrap gap-2">
                    {currentType.loveTendencies.idealPartnerTraits.map((trait, idx) => (
                      <span key={idx} className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs md:text-sm">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stress Response */}
        {currentType.stressResponse && (
          <div className="mb-12">
            <div className="bg-red-50 rounded-2xl p-8 shadow-sm border border-red-100">
              <h2 className="text-2xl font-bold text-red-800 mb-4 flex items-center">
                <AlertTriangle className="w-6 h-6 mr-3" />
                {t('typeDetail.stressTitle')}
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 text-sm text-red-900">
                <div>
                  <h3 className="font-semibold mb-2">{t('typeDetail.stressSigns')}</h3>
                  <ul className="space-y-2">
                    {currentType.stressResponse.signs.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{t('typeDetail.stressTriggers')}</h3>
                  <ul className="space-y-2">
                    {currentType.stressResponse.triggers.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{t('typeDetail.stressCoping')}</h3>
                  <ul className="space-y-2">
                    {currentType.stressResponse.copingStrategies.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                {currentType.stressResponse.avoid && currentType.stressResponse.avoid.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">{t('typeDetail.stressAvoid')}</h3>
                    <ul className="space-y-2">
                      {currentType.stressResponse.avoid.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Communication Style */}
        {currentType.communicationStyle && (
          <div className="mb-12">
            <div className="bg-blue-50 rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-blue-800 mb-4 flex items-center">
                <MessageCircle className="w-6 h-6 mr-3" />
                {t('typeDetail.communicationTitle')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-blue-900">
                <div>
                  <h3 className="font-semibold mb-2">{t('typeDetail.commStrengths')}</h3>
                  <ul className="space-y-2">
                    {currentType.communicationStyle.strengths.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{t('typeDetail.commChallenges')}</h3>
                  <ul className="space-y-2">
                    {currentType.communicationStyle.challenges.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{t('typeDetail.commTipsOthers')}</h3>
                  <ul className="space-y-2">
                    {currentType.communicationStyle.tipsForOthers.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{t('typeDetail.commTipsSelf')}</h3>
                  <ul className="space-y-2">
                    {currentType.communicationStyle.tipsForSelf.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Team Role */}
        {currentType.teamRole && (
          <div className="mb-12">
            <div className="bg-indigo-50 rounded-2xl p-8 shadow-sm border border-indigo-100">
              <h2 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center">
                <Users className="w-6 h-6 mr-3" />
                {t('typeDetail.teamTitle')}
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm text-indigo-900">
                <div>
                  <h3 className="font-semibold mb-2">{t('typeDetail.teamRoles')}</h3>
                  <ul className="space-y-2">
                    {currentType.teamRole.preferredRoles.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{t('typeDetail.teamCollab')}</h3>
                  <ul className="space-y-2">
                    {currentType.teamRole.collaborationTips.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                {currentType.teamRole.leadershipNotes && currentType.teamRole.leadershipNotes.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">{t('typeDetail.teamLeadershipNotes')}</h3>
                    <ul className="space-y-2">
                      {currentType.teamRole.leadershipNotes.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Famous People */}
        {(characterExamples.real.length > 0 || characterExamples.fictional.length > 0) && (
          <div className="mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Sparkles className="w-6 h-6 mr-3 text-yellow-500" />
                {t('typeDetail.famousTitle')}
              </h2>
              <p className="text-sm text-gray-600 mb-5">{t('chars.editorialNote')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(['real', 'fictional'] as const).map((kind) => (
                  characterExamples[kind].length > 0 && (
                    <div key={kind}>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {t(kind === 'real' ? 'typeDetail.famousReal' : 'typeDetail.famousFictional')}
                      </h3>
                      <ul className="space-y-2">
                        {characterExamples[kind].map(({ name, category, description }) => (
                          <li key={`${category}:${name}`} className="rounded-xl bg-gray-50 px-3 py-2 text-sm">
                            <span className="font-semibold text-gray-900">{name}</span>
                            {kind === 'fictional' && <span className="ms-2 text-xs text-gray-500">{category}</span>}
                            <p className="text-gray-600">{description}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">{t('typeDetail.ctaTitle')}</h3>
            <p className="text-blue-100 mb-6">
              {t('typeDetail.ctaSubtitle')}
            </p>
            <Link
              href="/diagnostics"
              className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              {t('typeDetail.ctaButton')}
            </Link>
          </div>
        </div>

        {/* Related Types */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{t('typeDetail.relatedTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedTypes.map((relatedType, index) => (
              <Link
                key={index}
                href={`/type/${relatedType.type.toLowerCase()}`}
                className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all group"
              >
                <div className={`w-12 h-8 ${relatedType.color} rounded-lg flex items-center justify-center mb-3`}>
                  <span className="text-white text-sm font-bold">{relatedType.type}</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {relatedType.name}
                </h4>
                <p className="text-gray-600 text-sm">{relatedType.desc}</p>
                <div className="mt-3 text-blue-600 text-sm font-medium">{t('common.viewDetails')} →</div>
              </Link>
            ))}

            {/* Link to all types */}
            <Link
              href="/types"
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-lg transition-all group flex flex-col items-center justify-center text-center"
            >
              <Users className="w-12 h-12 text-gray-400 mb-3 group-hover:text-blue-500 transition-colors" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                {t('common.allTypes')}
              </h4>
              <p className="text-gray-600 text-sm">{t('typeDetail.relatedAllDesc')}</p>
              <div className="mt-3 text-blue-600 text-sm font-medium">{t('common.viewAll')} →</div>
            </Link>
          </div>
        </div>

        {/* Related Blogs */}
        {safeRelatedBlogs.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center">
              <Newspaper className="w-6 h-6 mr-2 text-blue-600" />
              {t('typeDetail.relatedBlogsTitle')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safeRelatedBlogs.map(post => (
                <Link
                  key={post.id}
                  href={`/blog/${post.id}`}
                  className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all flex flex-col h-full"
                >
                  <div className="flex items-center justify-between text-xs text-blue-600 font-semibold mb-3">
                    <span className="uppercase tracking-wider">{upperType}</span>
                    <span>{formatDate(post.publishDate)}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {post.excerpt.length > 80 ? `${post.excerpt.slice(0, 80)}…` : post.excerpt}
                  </p>
                  <div className="mt-auto pt-4 border-t border-gray-100 text-xs text-gray-500 flex items-center justify-between">
                    <span>{t('common.minutesRead', { count: post.readTime })}</span>
                    <span className="flex flex-wrap gap-1 justify-end">
                      {post.tags.slice(0, 2).map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export async function getStaticPaths() {
  const paths = locales.flatMap((locale) =>
    allTypes.map((type) => ({ params: { type }, locale }))
  );
  return { paths, fallback: false };
}

export async function getStaticProps({ params, locale }: { params: { type: string }; locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const key = params.type.toUpperCase();
  const localizedTypes = getTypeData(activeLocale);
  const data = localizedTypes[key] ?? null;
  const characterExamples = getCharacterExamples(key, activeLocale);
  const { getAllBlogMetas } = await import('../../lib/blog');
  const relatedBlogs = getAllBlogMetas(activeLocale)
    .filter((post) => post.tags.some((tag) => tag.toUpperCase() === key))
    .slice(0, 6);

  const palette: Record<string, string> = {
    INFP: 'bg-green-500',
    ENFP: 'bg-blue-500',
    INTJ: 'bg-purple-500',
    ISFJ: 'bg-orange-500',
  };
  const relatedTypes = ['INFP', 'ENFP', 'INTJ', 'ISFJ']
    .filter((type) => type !== key)
    .slice(0, 3)
    .map((type) => ({
      type,
      name: localizedTypes[type]?.name ?? type,
      desc: localizedTypes[type]?.description ?? '',
      color: palette[type] ?? 'bg-gray-500',
    }));

  return { props: { type: params.type, data, relatedBlogs, relatedTypes, characterExamples } };
}
