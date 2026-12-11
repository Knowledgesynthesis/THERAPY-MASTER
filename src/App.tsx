import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import Home from '@/pages/Home';

const Topics = lazy(() => import('@/pages/Topics'));
const TopicPage = lazy(() => import('@/pages/TopicPage'));
const Cases = lazy(() => import('@/pages/Cases'));
const CasePage = lazy(() => import('@/pages/CasePage'));
const Practice = lazy(() => import('@/pages/Practice'));
const Flashcards = lazy(() => import('@/pages/Flashcards'));
const Sources = lazy(() => import('@/pages/Sources'));
const NotFound = lazy(() => import('@/pages/NotFound'));

// Old links (v1 used /conditions/diabetes etc.)
const OLD: Record<string, string> = {
  diabetes: 't2d', 't2dm': 't2d', 'type-2-diabetes': 't2d', hypertension: 'htn', lipids: 'lipids', hyperlipidemia: 'lipids',
  'heart-failure': 'hf', heartfailure: 'hf', copd: 'copd', asthma: 'asthma', ckd: 'ckd', hypothyroidism: 'hypothyroid',
  hyperthyroidism: 'hyperthyroid', osteoporosis: 'osteo',
};
function OldCondition() {
  const { id = '' } = useParams();
  return <Navigate to={OLD[id] ? `/topics/${OLD[id]}` : '/topics'} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell>
        <Suspense fallback={<div className="py-20 text-center text-muted-foreground">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/topics" element={<Topics />} />
            <Route path="/topics/:id" element={<TopicPage />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/cases/:id" element={<CasePage />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/sources" element={<Sources />} />
            <Route path="/conditions" element={<Navigate to="/topics" replace />} />
            <Route path="/conditions/:id" element={<OldCondition />} />
            <Route path="/assessment" element={<Navigate to="/practice" replace />} />
            <Route path="/algorithms" element={<Navigate to="/topics" replace />} />
            <Route path="/monitoring" element={<Navigate to="/topics" replace />} />
            <Route path="/settings" element={<Navigate to="/sources" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Shell>
    </BrowserRouter>
  );
}
