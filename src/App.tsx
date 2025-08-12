import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy, useEffect } from 'react';
import Layout from './components/Layout/Layout';

const BranchesApp = lazy(() => import('branches/App'));
const CallCenterApp = lazy(() => import('call_center/App'));
const CreditApp = lazy(() => import('credit/App'));
const ServicesApp = lazy(() => import('services/App'));

function App() {
  useEffect(() => {
    window.__IS_EMBEDDED__ = true;
  }, []);

  return (
    <Router>
      <Layout>
        <Suspense fallback={<div>Carregando...</div>}>
          <Routes>
            <Route path="/balcoes/*" element={<BranchesApp />} />
            <Route path="/call-center/*" element={<CallCenterApp />} />
            <Route path="/credito/*" element={<CreditApp />} />
            <Route path="/servicos/*" element={<ServicesApp />} />
            <Route path="/" element={<h1 className="text-2xl">Bem-vindo ao WebBank</h1>} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
