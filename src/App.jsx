import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import OurExpertise from './components/OurExpertise';
import FeaturedProducts from './components/FeaturedProducts';
import TrustSection from './components/TrustSection';

/* ── Weigh Bridges pages ── */
import PitWeighbridge from './pages/PitWeighbridge';
import PitlessWeighbridge from './pages/PitlessWeighbridge';
import SurfaceMountWeighbridge from './pages/SurfaceMountWeighbridge';
import UnmannedWeighbridge from './pages/UnmannedWeighbridge';
import ConcreteBridge from './pages/ConcreteBridge';

/* ── Industrial Works pages ── */
import BatchingMachine from './pages/BatchingMachine';
import RailScale from './pages/RailScale';
import HopperScale from './pages/HopperScale';
import FloorScale from './pages/FloorScale';
import CraneScale from './pages/CraneScale';

import './App.css';

/* ── Home page: stacks all three sections ── */
function HomePage() {
  return (
    <>
      <OurExpertise />
      <FeaturedProducts />
      <TrustSection />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      {/* Header (TopBar + Navbar + Hero) is shown on ALL pages */}
      <Header />
      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* Weigh Bridges */}
        <Route path="/weigh-bridges/pit-weighbridges" element={<PitWeighbridge />} />
        <Route path="/weigh-bridges/pitless-weighbridges" element={<PitlessWeighbridge />} />
        <Route path="/weigh-bridges/surface-mount-weighbridge" element={<SurfaceMountWeighbridge />} />
        <Route path="/weigh-bridges/unmanned-weighbridge" element={<UnmannedWeighbridge />} />
        <Route path="/weigh-bridges/concrete-bridge" element={<ConcreteBridge />} />

        {/* Industrial Works */}
        <Route path="/industrial-works/batching-machine" element={<BatchingMachine />} />
        <Route path="/industrial-works/rail-scale" element={<RailScale />} />
        <Route path="/industrial-works/hopper-scale" element={<HopperScale />} />
        <Route path="/industrial-works/floor-scale" element={<FloorScale />} />
        <Route path="/industrial-works/crane-scale" element={<CraneScale />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
