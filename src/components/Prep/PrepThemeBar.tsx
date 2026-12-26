import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';

const THEME_KEY = 'brewkits_prep_theme_v1';
const FONT_KEY = 'brewkits_prep_font_v1';

type PrepTheme = 'dark' | 'light';
type FontScale = 'sm' | 'md' | 'lg';

function readStoredTheme(): PrepTheme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const v = window.localStorage.getItem(THEME_KEY);
    if (v === 'light' || v === 'dark') return v;
    if (window.matchMedia?.('(prefers-color-scheme: light)').matches) return 'light';
  } catch {
    // ignore
  }
  return 'dark';
}

function readStoredFont(): FontScale {
  if (typeof window === 'undefined') return 'md';
  try {
    const v = window.localStorage.getItem(FONT_KEY);
    if (v === 'sm' || v === 'md' || v === 'lg') return v;
  } catch {
    // ignore
  }
  return 'md';
}

interface PrepThemeBarProps {
  showBackToDashboard?: boolean;
}

export default function PrepThemeBar({
  showBackToDashboard = false,
}: PrepThemeBarProps): React.ReactElement {
  const [theme, setTheme] = useState<PrepTheme>('dark');
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const initialTheme = readStoredTheme();
    const initialFont = readStoredFont();
    setTheme(initialTheme);
    setFontScale(initialFont);
    document.documentElement.setAttribute('data-prep-page', 'true');
    document.documentElement.setAttribute('data-prep-theme', initialTheme);
    document.documentElement.setAttribute('data-prep-font', initialFont);

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      if (scrollable <= 0) {
        setProgress(0);
      } else {
        setProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / scrollable) * 100))));
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});

    return () => {
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeAttribute('data-prep-page');
      document.documentElement.removeAttribute('data-prep-theme');
      document.documentElement.removeAttribute('data-prep-font');
    };
  }, []);

  const toggleTheme = () => {
    const next: PrepTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-prep-theme', next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
  };

  const applyFont = (next: FontScale) => {
    setFontScale(next);
    document.documentElement.setAttribute('data-prep-font', next);
    try {
      window.localStorage.setItem(FONT_KEY, next);
    } catch {
      // ignore
    }
  };

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <>
      <div className="prep-read-progress" aria-hidden="true">
        <div className="prep-read-progress__bar" style={{width: `${progress}%`}} />
      </div>

      <div className="prep-toolbar" role="region" aria-label="Tuỳ chỉnh giao diện đọc">
        <div className="prep-toolbar__left">
          {showBackToDashboard ? (
            <Link to="/prep" className="prep-toolbar__back">
              ← Dashboard /prep
            </Link>
          ) : (
            <span className="prep-toolbar__label">Chế độ đọc tối ưu Mobile &amp; Desktop</span>
          )}
        </div>

        <div className="prep-toolbar__controls">
          <div className="prep-font-group" role="group" aria-label="Cỡ chữ">
            {(['sm', 'md', 'lg'] as FontScale[]).map((sc) => (
              <button
                key={sc}
                type="button"
                className={`prep-font-btn ${fontScale === sc ? 'is-active' : ''}`}
                onClick={() => applyFont(sc)}
                aria-pressed={fontScale === sc}
                title={sc === 'sm' ? 'Chữ nhỏ' : sc === 'md' ? 'Chữ chuẩn' : 'Chữ lớn (dễ đọc trên điện thoại)'}
              >
                {sc === 'sm' ? 'A-' : sc === 'md' ? 'A' : 'A+'}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="prep-theme-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
          >
            {theme === 'dark' ? '☀️ Sáng' : '🌙 Tối'}
          </button>

          {progress > 12 && (
            <button
              type="button"
              className="prep-top-btn"
              onClick={scrollToTop}
              aria-label="Lên đầu trang"
              title="Lên đầu trang"
            >
              ↑
            </button>
          )}
        </div>
      </div>
    </>
  );
}
