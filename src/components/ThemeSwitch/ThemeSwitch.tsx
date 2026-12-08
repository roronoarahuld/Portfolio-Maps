import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Sun, Moon } from 'react-feather';
import styles from './ThemeSwitch.module.scss';

// Keep in sync with the inline script in index.html
const THEME_KEY = 'theme';
type Theme = 'light' | 'dark';

// Timeline (ms) — see spec §5
const COLOR_START = 350; // colours begin changing
const COLOR_DURATION = 900;
const CLEANUP_BUFFER = 200; // let transitions finish before removing them
const FLASH_DURATION = 700; // centre icon gone
const LOCK_DURATION = 1350; // switch accepts clicks again

const readTheme = (): Theme =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light';

const applyTheme = (theme: Theme) => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // storage blocked (private mode) — theme still applies for this visit
  }
};

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ThemeSwitch = () => {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [busy, setBusy] = useState(false);
  // `flash` holds the theme being switched TO while the centre icon shows.
  const [flash, setFlash] = useState<{ to: Theme; key: number } | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const toggle = () => {
    if (busy) return;
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);

    if (prefersReducedMotion()) {
      applyTheme(next);
      return;
    }

    const html = document.documentElement;
    setBusy(true);
    setFlash({ to: next, key: Date.now() });

    later(() => {
      html.classList.add('theme-transition');
      applyTheme(next);
    }, COLOR_START);
    later(() => setFlash(null), FLASH_DURATION);
    // Remove the transition class only after the 0.9s colour change has
    // finished. Removing it at the exact end cancels the running transition,
    // and Chrome then leaves some backgrounds (the side panels) painted in
    // the old colour.
    later(() => html.classList.remove('theme-transition'), COLOR_START + COLOR_DURATION + CLEANUP_BUFFER);
    later(() => setBusy(false), LOCK_DURATION);
  };

  const isDark = theme === 'dark';

  // Portalled to <body>: stays above the project detail layer and outside
  // #root, which is made inert while the detail page is open.
  return createPortal(
    <>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode"
        aria-disabled={busy || undefined}
        className={`${styles.switch} ${isDark ? styles.isDark : ''}`}
        onClick={toggle}
      >
        <span className={styles.knob} aria-hidden="true" />
        <Sun className={`${styles.icon} ${!isDark ? styles.iconActive : ''}`} size={16} aria-hidden="true" />
        <Moon className={`${styles.icon} ${isDark ? styles.iconActive : ''}`} size={16} aria-hidden="true" />
      </button>

      {flash && (
        <div key={flash.key} className={styles.flash} aria-hidden="true">
          {flash.to === 'dark'
            ? <Moon className={styles.flashMoon} size={150} strokeWidth={1} />
            : <Sun className={styles.flashSun} size={150} strokeWidth={1} />}
        </div>
      )}
    </>,
    document.body,
  );
};

export default ThemeSwitch;
