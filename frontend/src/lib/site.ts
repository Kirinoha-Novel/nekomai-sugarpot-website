// What the whole site says about itself, in one place.

/** The game's official title. */
export const SITE_NAME = '猫妹＊しゅが〜ぽっと';

export const SITE_DESCRIPTION = `ノベルゲーム『${SITE_NAME}』ティザーサイト`;

/**
 * Other names and spellings of the title, closest to the official one first
 * (schema.org WebSite alternateName, for search results).
 */
export const SITE_ALTERNATE_NAMES = [
  SITE_NAME,
  '猫妹しゅが〜ぽっと',
  '猫妹＊シュガーポット',
  '猫妹シュガーポット',
  '猫妹',
  'Nekomai*Sugarpot',
  'Nekomai Sugarpot',
  'NekomaiSugarpot',
  'nekomai sugarpot',
  'nekomai-sugarpot',
];

/** The game's catch copy and release, read out for their pictures in the first view. */
export const TAGLINE = '猫耳妹と喫茶店を立て直す！ドタバタ美少女ADV';
export const RELEASE = '2027年春 発売予定';

/**
 * The site's orange: the menu's and the footer's background, and the
 * browser's theme colour. The stylesheets get it as --orange (Layout.astro).
 */
export const THEME_COLOR = '#ff7f56';

/** The circle that makes the game. */
export const CIRCLE = {
  name: 'きりのはのべる',
  url: 'https://kirinohanovel.com/',
  github: 'https://github.com/Kirinoha-Novel/',
};

/** The year in the footer's copyright line. */
export const COPYRIGHT_YEAR = 2026;

/** The circle's X account. */
export const X_ACCOUNT = {
  handle: '@kirinohanovel',
  url: 'https://x.com/kirinohanovel',
};

/** The X account of the site's author (twitter:creator). */
export const AUTHOR_X_HANDLE = '@yuki_osada0808';

/**
 * The sections of the main page the menu goes to: the id of each section's
 * element and its heading.
 */
export const SECTIONS = {
  news: { id: 'news', heading: 'NEWS' },
  movie: { id: 'movie', heading: 'MOVIE' },
} as const;

export type MenuSection = (typeof SECTIONS)[keyof typeof SECTIONS];

/**
 * The key visual's section, right under the first view
 * (components/KeyVisual.astro). It is not in the menu: it is the first
 * thing under the first view, a scroll away.
 */
export const KEY_VISUAL = {
  id: 'key-visual',
  heading: 'KEY VISUAL',
  alt: `${SITE_NAME} キービジュアル`,
} as const;

/**
 * The video in the MOVIE section, on YouTube. It plays in YouTube's own
 * player, in a popup over the page (components/movie/VideoPopup.astro):
 * YouTube does not allow decorating its player, so the framed screen only
 * opens it.
 */
export const MOVIE = {
  youtubeId: 'vGhQhvW3vuM',
  title: `${SITE_NAME} 紹介動画`,
} as const;
