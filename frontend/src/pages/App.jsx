import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Home from './Home';
import KnowledgeHub from '../components/KnowledgeHub';
import RecentReportsPage from './RecentReportsPage';
import ReportScam from './ReportScam';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/knowledge" element={<KnowledgeHub />} />
            <Route path="/reports" element={<RecentReportsPage />} />
            <Route path="/report" element={<ReportScam />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 text-white mt-auto">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="text-center text-sm text-slate-400">
              <p>© 2026 SafeCrypto. Built to protect crypto investors.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}