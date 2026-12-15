// The top page's loading screen (components/Loader.astro) waits for the
// key-visual character (components/KeyVisualCharacter.tsx) to be drawn, or
// to have failed to be. Whichever script runs first, the screen learns it:
// the attribute stays on <html>, and the event is sent as it is set.
const CHARACTER_SETTLED = 'character:settled';
const SETTLED_ATTRIBUTE = 'data-character-settled';

/** Tells the loading screen the character is done, either way. */
export const settleCharacter = (): void => {
  document.documentElement.setAttribute(SETTLED_ATTRIBUTE, '');
  window.dispatchEvent(new Event(CHARACTER_SETTLED));
};

/** Resolves once the character is done, either way. */
export const characterSettled = (): Promise<void> =>
  document.documentElement.hasAttribute(SETTLED_ATTRIBUTE)
    ? Promise.resolve()
    : new Promise((resolve) => {
        window.addEventListener(CHARACTER_SETTLED, () => resolve(), { once: true });
      });
