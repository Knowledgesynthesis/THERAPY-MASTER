import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useStore } from './store/useStore';
import { useEffect } from 'react';

// Layout
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';

// Pages
import { Home } from './pages/Home';
import { Conditions } from './pages/Conditions';
import { ConditionDetail } from './pages/ConditionDetail';
import { Cases } from './pages/Cases';
import { CaseDetail } from './pages/CaseDetail';
import { Algorithms } from './pages/Algorithms';
import { Assessment } from './pages/Assessment';
import { Monitoring } from './pages/Monitoring';
import { Settings } from './pages/Settings';

function App() {
  const { darkMode } = useStore();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />

        <main className="md:pl-64 pt-16">
          <div className="container mx-auto p-4 md:p-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/conditions" element={<Conditions />} />
              <Route path="/conditions/:id" element={<ConditionDetail />} />
              <Route path="/cases" element={<Cases />} />
              <Route path="/cases/:id" element={<CaseDetail />} />
              <Route path="/algorithms" element={<Algorithms />} />
              <Route path="/assessment" element={<Assessment />} />
              <Route path="/monitoring" element={<Monitoring />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
