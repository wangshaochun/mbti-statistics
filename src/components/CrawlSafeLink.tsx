import React from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { useI18n } from '../i18n';
import { isIndexableHref } from '../lib/indexing';

type Props = React.ComponentProps<typeof NextLink>;

/**
 * Keep reader navigation working without placing an <a href> on a noindex
 * target. Known indexable routes stay server-rendered links; other internal
 * routes are reached through the client router instead of adding crawl paths.
 */
const CrawlSafeLink: React.FC<Props> = ({ href, children, ...props }) => {
  const router = useRouter();
  const { locale } = useI18n();
  const path = typeof href === 'string'
    ? href
    : href && typeof href === 'object' && typeof href.pathname === 'string'
      ? href.pathname
      : null;

  if (path && path.startsWith('/') && !path.startsWith('//') && !isIndexableHref(path, locale)) {
    const buttonProps = { ...props } as Record<string, unknown> & {
      onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    };
    const onClick = buttonProps.onClick;
    for (const key of ['onClick', 'prefetch', 'replace', 'scroll', 'shallow', 'locale', 'as', 'passHref', 'legacyBehavior']) {
      delete buttonProps[key];
    }

    return (
      <button
        type="button"
        {...(buttonProps as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) void router.push(href);
        }}
      >
        {children}
      </button>
    );
  }

  return <NextLink href={href} {...props}>{children}</NextLink>;
};

export default CrawlSafeLink;
