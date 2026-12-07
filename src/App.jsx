
import { Routes, Route } from "react-router";

import ThemeProvider from "./context/ThemeProvider";

import Layout from "./components/layout/Layout";

import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <ThemeProvider>

      <Routes>

        <Route path="/" element={<Layout />}>

          <Route index element={<Home />} />

          <Route path="features" element={<Features />} />

          <Route path="pricing" element={<Pricing />} />

          <Route path="contact" element={<Contact />} />

          {/* Catch-all route */}

          <Route path="*" element={<NotFound />} />

        </Route>

      </Routes>

    </ThemeProvider>
  );
}
