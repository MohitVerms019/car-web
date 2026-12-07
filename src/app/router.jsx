import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ErrorBoundary from '../components/feedback/ErrorBoundary';

const Home = lazy(() => import('../pages/Home'));
const Configurator = lazy(() => import('../pages/Configurator'));
const Performance = lazy(() => import('../pages/Performance'));
const Gallery = lazy(() => import('../pages/Gallery'));
const About = lazy(() => import('../pages/About'));
const NotFound = lazy(() => import('../pages/NotFound'));

function RouteLoadingFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#080808]">
      <div className="text-center">
        <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-[#C6A15B] border-t-transparent" />
        <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-[#A09C94]">
          Preparing Showroom
        </p>
      </div>
    </div>
  );
}

export default function AppRouter() {
  return (
    <Layout>
      <ErrorBoundary title="Page Error" message="Something went wrong while rendering this view.">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/configurator" element={<Configurator />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Layout>
  );
}
