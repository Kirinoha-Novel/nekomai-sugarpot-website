// The NEWS list.

export type NewsEntry = {
  date: string;
  title: string;
  /** the page the entry is about */
  url: string;
  /** a few more lines, shown when the entry is opened */
  detail?: string;
};

// newest first: add new items to the top
// TODO: placeholder items copied from Figma — replace with real news before release
export const NEWS_ENTRIES: NewsEntry[] = [
  {
    date: '202X.MM.DD',
    title: 'DL Site販売開始のお知らせ',
    url: 'https://example.com/news/6',
    detail: 'DL Siteにて販売を開始しました。体験版もあわせて公開しています。',
  },
  { date: '202X.MM.DD', title: 'COMITIA1XX 参加報告', url: 'https://example.com/news/5' },
  { date: '202X.MM.DD', title: 'COMITIA1XX 出展のお知らせ', url: 'https://example.com/news/4' },
  { date: '202X.MM.DD', title: 'スーパーゲ制デー 発表しました', url: 'https://example.com/news/3' },
  { date: '202X.MM.DD', title: '告知ムービー公開', url: 'https://example.com/news/2' },
  { date: '202X.MM.DD', title: 'ティザーサイト公開', url: 'https://example.com/news/1' },
];
