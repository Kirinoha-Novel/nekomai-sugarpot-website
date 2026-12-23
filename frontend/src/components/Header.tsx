import { useEffect, useId, useRef, useState, type FC, type MouseEvent } from 'react';
import catFrame from '../assets/header/cat-frame.svg';
import { scrollToElement } from '../lib/scroll';
import { SECTIONS } from '../lib/site';
import styles from './Header.module.css';
import catButton from './utils/CatButton.module.css';

// Menu button and menu (Figma: "Menu · Fixed" 326:1437, "MenuReveal" 356:117,
// variants 346:3468).
//
// The button stays at the top right. It opens the menu over the page,
// spreading from the button as a circle, and its ≡ turns into ×. Choosing a
// link shuts the menu at once and scrolls to that section.

// Figma: "scroll to the section in 0.45s (ease-in-out)"
const SCROLL_DURATION = 450;

/**
 * - closed: shut, shrinking back into the button
 * - open
 * - left: shut at once, as a link was chosen
 * The stylesheet keys off it (data-state).
 */
type MenuState = 'closed' | 'open' | 'left';

export const Header: FC = () => {
  const [state, setState] = useState<MenuState>('closed');
  const open = state === 'open';
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Escape shuts the menu and gives focus back to the button
  useEffect(() => {
    if (!open) return;
    const abort = new AbortController();
    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape') return;
        setState('closed');
        buttonRef.current?.focus();
      },
      { signal: abort.signal }
    );
    return () => abort.abort();
  }, [open]);

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string): void => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    setState('left');
    window.history.replaceState(null, '', `#${id}`);
    scrollToElement(target, SCROLL_DURATION);
  };

  // The button comes first, so Tab goes from it into the open menu.
  return (
    <div className={styles.header} data-state={state}>
      <button
        ref={buttonRef}
        type="button"
        className={catButton.button}
        data-cross={open ? '' : undefined}
        aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setState(open ? 'closed' : 'open')}
      >
        <img className={catButton.frame} src={catFrame.src} width={catFrame.width} height={catFrame.height} alt="" />
        <span className={catButton.bars} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <nav id={menuId} className={styles.menu} aria-label="メニュー" inert={!open}>
        <ul className={styles.links}>
          {Object.values(SECTIONS).map(({ id, heading }) => (
            <li key={id}>
              <a className={styles.link} href={`#${id}`} onClick={(event) => goTo(event, id)}>
                <span className={styles.cat} aria-hidden="true" />
                {heading}
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.soon}>coming soon...</p>
      </nav>
    </div>
  );
};
