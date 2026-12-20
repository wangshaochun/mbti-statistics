import Link from '../components/CrawlSafeLink';
import Seo from '../components/Seo';
import { useI18n } from '../i18n';

export default function NotFoundPage() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24">
      <Seo title={t('meta.notFoundTitle')} description={t('meta.notFoundDesc')} noIndex />
      <div className="text-center max-w-xl">
        <p className="text-7xl font-black text-[#4FC3F7] mb-4">404</p>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('meta.notFoundTitle')}</h1>
        <p className="text-lg text-gray-600 mb-8">{t('meta.notFoundDesc')}</p>
        <Link
          href="/"
          className="inline-flex items-center px-8 py-4 bg-[#4FC3F7] text-white font-bold rounded-2xl shadow-[0_6px_0_#0288D1] border-2 border-[#0288D1] hover:bg-[#29B6F6] active:shadow-none active:translate-y-[6px] transition-all"
        >
          {t('common.backHome')}
        </Link>
      </div>
    </div>
  );
}
