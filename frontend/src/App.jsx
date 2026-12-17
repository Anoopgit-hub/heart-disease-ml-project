import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Predict from "./pages/Predict";
import Results from "./pages/Results";
import NotFound from "./pages/NotFound";

function AppRoutes() {
  const location = useLocation();
  return (
    // key restarts the short page-enter animation on every route change
    <div key={location.pathname} className="route-enter">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/predict" element={<Predict />} />
        <Route path="/results" element={<Results />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell" id="top">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main className="main-content" id="main">
          <div className="page-container">
            <AppRoutes />
          </div>
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </BrowserRouter>
  );
}
