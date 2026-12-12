// React 17+ 新的 JSX 运行时无需显式导入 React
import { Heart, Users, BarChart3, Brain } from 'lucide-react';
import Link from 'next/link';
import { useI18n } from '../i18n';

const Footer = () => {
  const { t } = useI18n();

  const footerLinks = {
    [t('footer.basics')]: [
      { label: t('footer.basics.types'), path: '/types#types-overview' },
      { label: t('footer.basics.features'), path: '/types#all-types' },
      { label: t('footer.basics.categories'), path: '/types#categories' },
    ],
    [t('footer.love')]: [
      { label: t('footer.love.matrix'), path: '/compatibility#compatibility-matrix' },
      { label: t('footer.love.romance'), path: '/compatibility#popular-pairs' },
      { label: t('footer.love.friendship'), path: '/compatibility#compatibility-tips' },
    ],
    [t('footer.stats')]: [
      { label: t('footer.stats.distribution'), path: '/statistics#distribution-chart' },
      { label: t('footer.stats.ranking'), path: '/statistics#featured-types' },
      { label: t('footer.stats.career'), path: '/statistics#career-stats' },
    ],
    [t('footer.entertainment')]: [
      { label: t('footer.entertainment.anime'), path: '/characters#character-grid' },
      { label: t('footer.entertainment.onepiece'), path: '/characters?series=one-piece#character-grid' },
      { label: t('footer.entertainment.haikyuu'), path: '/characters?series=haikyuu#character-grid' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold mb-4 text-blue-400">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.path + link.label}>
                    <Link
                      href={link.path}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">{t('common.footerSiteName')}</span>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span className="flex items-center space-x-1">
                  <Brain className="w-4 h-4" />
                  <span>{t('footer.feature.types')}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Heart className="w-4 h-4" />
                  <span>{t('footer.feature.compatibility')}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <BarChart3 className="w-4 h-4" />
                  <span>{t('footer.feature.stats')}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-400 text-sm mt-6">
            <p>{t('footer.copyright')}</p>
            <p className="mt-1">{t('footer.disclaimer')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
