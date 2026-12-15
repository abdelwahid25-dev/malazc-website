/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Layout } from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
// TEMPORARY: old contact page disabled, /contact shows the WhatsApp page for now.
// import Contact from "./pages/Contact";
import Organization from "./pages/Organization";
import Media from "./pages/Media";
import DivisionPage from "./pages/DivisionPage";
import BusinessCard from "./pages/BusinessCard";
import WhatsAppContact from "./pages/WhatsAppContact";
import { Truck, Laptop, HardHat, TrendingUp } from "lucide-react";

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/business-card/:slug" element={<BusinessCard />} />
            {/* TEMPORARY: /contact shows the WhatsApp page. /contact/whatsapp stays for existing campaign links. */}
            <Route path="/contact" element={<WhatsAppContact />} />
            <Route path="/contact/whatsapp" element={<WhatsAppContact />} />
            <Route
              path="*"
              element={
                <Layout>
                  <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route
                path="/logistics"
                element={
                  <DivisionPage
                    id="logistics"
                    icon={<Truck />}
                    imageUrl="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
                  />
                }
              />
              <Route
                path="/it"
                element={
                  <DivisionPage
                    id="it"
                    icon={<Laptop />}
                    imageUrl="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
                  />
                }
              />
              <Route
                path="/contracting"
                element={
                  <DivisionPage
                    id="contracting"
                    icon={<HardHat />}
                    imageUrl="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
                  />
                }
              />
              <Route
                path="/marketing"
                element={
                  <DivisionPage
                    id="marketing"
                    icon={<TrendingUp />}
                    imageUrl="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
                  />
                }
              />
              {/* TEMPORARY: old contact page, restore by re-enabling this route and the import above
              <Route path="/contact" element={<Contact />} />
              */}
              <Route path="/organization" element={<Organization />} />
              <Route path="/media" element={<Media />} />
                  </Routes>
                </Layout>
              }
            />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
