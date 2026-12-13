import Lenis from 'lenis';
import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SpidermanPage from './Spiderman';

const SpiderReveal = lazy(() => import('./components/SpiderReveal'));
const NotFoundPage = lazy(() => import('./NotFoundPage'));

const RouteLoader = () => (
  <div style={{ height: '100vh', background: '#07090d' }} />
);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => {
      delete (window as Window & { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<SpidermanPage />} />
          <Route path="/spiderman-reveal" element={<SpiderReveal onBack={() => window.history.back()} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
