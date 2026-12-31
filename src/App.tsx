import { useEffect, useRef, type ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { Header } from '@components/layout';
import { Footer } from '@components/layout';
import { QuoteModal } from '@components/ui';
import AppRoutes from './routes';

function RouteMotion({ children }: { children: ReactNode }) {
  const location = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    root.classList.remove('route-motion-ready');
    if (location.pathname === '/') {
      delete document.documentElement.dataset.routeMotion;
      return;
    }

    document.documentElement.dataset.routeMotion = 'true';
    const frame = requestAnimationFrame(() => root.classList.add('route-motion-ready'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const candidates = Array.from(root.querySelectorAll<HTMLElement>('article, form, [class*="rounded-3xl"]'));
    const revealElements = candidates.filter((element) => {
      const parent = element.parentElement?.closest('article, form, [class*="rounded-3xl"]');
      return !parent || !candidates.includes(parent as HTMLElement);
    });

    if (reduceMotion) {
      revealElements.forEach((element) => element.classList.add('route-reveal-visible'));
    } else {
      revealElements.forEach((element, index) => {
        element.style.setProperty('--route-delay', `${Math.min(index * 55, 330)}ms`);
        element.classList.add('route-reveal-pending');
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.remove('route-reveal-pending');
            entry.target.classList.add('route-reveal-visible');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      );

      revealElements.forEach((element) => observer.observe(element));
      return () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        delete document.documentElement.dataset.routeMotion;
      };
    }

    return () => {
      cancelAnimationFrame(frame);
      delete document.documentElement.dataset.routeMotion;
    };
  }, [location.pathname]);

  return (
    <div ref={rootRef} className="route-motion-root flex-1">
      {children}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-background flex flex-col min-h-screen bg-background text-on-background">
        <img
          src="/brand/g-tech-symbol.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none fixed z-0 -right-28 top-28 h-[34rem] w-[34rem] opacity-[0.055] sm:opacity-[0.075]"
        />
        <Header />
        <RouteMotion>
          <AppRoutes />
        </RouteMotion>
        <Footer />
        <QuoteModal />
      </div>
    </BrowserRouter>
  );
}

export default App;
