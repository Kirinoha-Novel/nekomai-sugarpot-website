// The NEWS list.

import { SITE_NAME } from './site';

export type NewsEntry = {
  date: string;
  title: string;
  /** the page the entry is about: a path on this site, or another site's URL */
  url: string;
  /** a few more lines, shown when the entry is opened */
  detail?: string;
};

// newest first: add new items to the top
export const NEWS_ENTRIES: NewsEntry[] = [
  {
    date: '2027.01.09',
    title: `「${SITE_NAME}」公式HP公開！`,
    url: '/',
    detail: `きりのはのべる2nd Project「${SITE_NAME}」の公式HPを公開しました！今後の続報を是非お待ちください。`,
  },
];
