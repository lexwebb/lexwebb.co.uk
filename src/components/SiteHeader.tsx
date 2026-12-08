import { useEffect, useId, useState } from 'react';

export type NavActive = 'work' | 'projects' | 'writing' | 'cv';

type NavItem = {
  id: NavActive;
  label: string;
  href: string;
  index: string;
};

const nav: NavItem[] = [
  { id: 'work', label: 'Work', href: '/#work', index: '01' },
  { id: 'projects', label: 'Projects', href: '/#projects', index: '02' },
  { id: 'writing', label: 'Writing', href: '/writing', index: '03' },
  { id: 'cv', label: 'CV', href: '/cv', index: '04' },
];

type Props = {
  active?: NavActive;
};

export default function SiteHeader({ active }: Props) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand type-label" href="/">
          Lex Southin<span className="name-accent">–</span>Webb
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`type-label nav-link${active === item.id ? ' active' : ''}`}
              aria-current={active === item.id ? 'page' : undefined}
            >
              {item.index} {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="menu-button type-label"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id={menuId} className="mobile-nav" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`type-label mobile-link${active === item.id ? ' active' : ''}`}
              aria-current={active === item.id ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.index} {item.label}
            </a>
          ))}
        </nav>
      )}

      <style>{`
        .site-header {
          border-bottom: 2px solid var(--ink);
          background: var(--paper);
          position: sticky;
          top: 0;
          z-index: 20;
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 64px;
          gap: var(--s-4);
        }

        .brand {
          text-decoration: none;
        }

        .name-accent {
          color: var(--accent);
        }

        .desktop-nav {
          display: flex;
          gap: var(--s-5);
        }

        .nav-link {
          text-decoration: none;
          padding-block: var(--s-2);
        }

        .nav-link.active,
        .mobile-link.active {
          text-decoration: underline;
          text-decoration-thickness: 2px;
          text-decoration-color: var(--accent);
          text-underline-offset: 4px;
        }

        .menu-button {
          display: none;
          min-height: 44px;
          min-width: 44px;
          padding-inline: var(--s-3);
        }

        .mobile-nav {
          display: none;
          border-top: 1px solid var(--ink);
          flex-direction: column;
        }

        .mobile-link {
          display: flex;
          align-items: center;
          min-height: 44px;
          padding: var(--s-3) var(--pad-x);
          border-bottom: 1px solid var(--ink);
          text-decoration: none;
        }

        @media (max-width: 639px) {
          .desktop-nav {
            display: none;
          }

          .menu-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }

          .mobile-nav {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
