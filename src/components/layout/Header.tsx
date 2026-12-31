import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import useAppDispatch from '@hooks/useAppDispatch';
import { openQuoteModal } from '@store/uiSlice';
import { Button } from '@components/ui';
import { NAV_LINKS } from '@/data/nav';

function navClassName({ isActive }: { isActive: boolean }) {
  return `relative inline-flex items-center rounded-full px-3.5 py-2 font-label-md text-label-md uppercase tracking-[0.1em] transition-all duration-200 ${
    isActive
      ? 'bg-surface-container-high text-on-background shadow-[inset_0_0_0_1px_var(--theme-border-subtle)]'
      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-background'
  }`;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useAppDispatch();

  const handleOpenQuote = () => {
    dispatch(openQuoteModal());
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className="glass-panel flex items-center justify-between gap-4 rounded-[1.75rem] px-4 py-3 shadow-lg sm:px-5 max-w-container-max mx-auto"
        aria-label="Main"
      >
        <Link className="flex shrink-0 items-center" to="/" aria-label="G-Tech Central home">
          <img
            src="/brand/g-tech-logo.png"
            alt="G-Tech Central"
            className="brand-logo h-11 w-auto sm:h-12"
          />
        </Link>
        <div className="hidden lg:flex items-center gap-1 rounded-full border border-border-subtle bg-surface-dim/60 p-1">
          {NAV_LINKS.map((item) => (
            <NavLink key={item.href} className={navClassName} to={item.href} end={item.href === '/'}>
              {({ isActive }) => (
                <>
                  {isActive && <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />}
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </div>
        <div className="hidden lg:flex shrink-0 items-center">
          <Button type="button" variant="primary" size="sm" onClick={handleOpenQuote}>
            Request a Service <span aria-hidden="true">↗</span>
          </Button>
        </div>
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface-container-low text-on-primary transition-colors hover:border-teal hover:text-teal"
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>
      {menuOpen && (
        <div
          id="mobile-nav"
          className="glass-panel mx-auto mt-2 rounded-3xl px-4 py-4 sm:px-5 lg:hidden max-w-container-max"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 font-label-md text-label-md uppercase tracking-[0.1em] transition-colors ${
                    isActive
                      ? 'bg-surface-container-high text-on-background'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-background'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />}
                  </>
                )}
              </NavLink>
            ))}
          </div>
          <Button type="button" variant="primary" className="mt-3 w-full" onClick={handleOpenQuote}>
            Request a Service <span aria-hidden="true">↗</span>
          </Button>
        </div>
      )}
    </header>
  );
}
