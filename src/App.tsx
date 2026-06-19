import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ScanPage } from './pages/ScanPage';
import { CardPage } from './pages/CardPage';
import { VastPage } from './pages/VastPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* /scan: Glare-combating scan screen for Steven's phone display */}
        <Route path="/scan" element={<ScanPage />} />
        
        {/* /card: Networking hub & vCard download page */}
        <Route path="/card" element={<CardPage />} />
        
        {/* /vast: Landing and waitlist page */}
        <Route path="/vast" element={<VastPage />} />
        
        {/* Default route redirects immediately to waitlist landing page */}
        <Route path="/" element={<Navigate to="/vast" replace />} />
        
        {/* Catch-all fallback redirects back to landing page */}
        <Route path="*" element={<Navigate to="/vast" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
