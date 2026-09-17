import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { business, catalogService } from "./services/catalogService";
import { WhatsApp, Header, Footer } from "./components/StoreUI";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import "./style.css";
function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const p = catalogService.bySlug(pathname.split("/producto/")[1] || "");
    document.title = p
      ? `${p.name} | BadBear Tech`
      : "BadBear Tech | Gaming y Tecnología en Córdoba";
    if (hash) {
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
function App() {
  const { pathname } = useLocation();
  return (
    <>
      <a href="#main" className="skip">
        Ir al contenido
      </a>
      <RouteEffects />
      <Header />
      {business.notice && <p className="business-notice">{business.notice}</p>}
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/producto/:slug" element={<ProductPage />} />
          <Route
            path="*"
            element={
              <section className="section empty-state">
                <h1>Página no encontrada</h1>
                <Link className="button" to="/">
                  Ir al inicio
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
      {!pathname.startsWith("/producto/") && (
        <WhatsApp className="floating">Hablemos</WhatsApp>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
