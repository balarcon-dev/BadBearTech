import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  MapPin,
  Gamepad2,
  Search,
  Check,
  Plus,
} from "lucide-react";
import { catalogService, formatPrice } from "../services/catalogService";
import { WhatsApp, Card } from "../components/StoreUI";
function Catalog() {
  const [filter, setFilter] = useState("Todos");
  const [query, setQuery] = useState("");
  const products = catalogService
    .list()
    .filter(
      (p) =>
        (filter === "Todos" || p.category === filter) &&
        p.name.toLowerCase().includes(query.toLowerCase()),
    );
  return (
    <section id="productos" className="section">
      <div className="section-head">
        <div>
          <span className="eyebrow">EL PRÓXIMO ES TUYO</span>
          <h2>
            Encontrá tu próximo joystick<span>.</span>
          </h2>
        </div>
        <p>
          El diseño que va con vos.
          <br />
          La atención que necesitás.
        </p>
      </div>
      <div className="catalog-controls">
        <div className="chips" aria-label="Filtrar productos">
          {["Todos", "PS4", "PS3", "Accesorios", "Periféricos"].map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              className={filter === c ? "active" : ""}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={18} />
          <input
            aria-label="Buscar productos"
            placeholder="Buscá tu diseño"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="results" aria-live="polite">
        {products.length} {products.length === 1 ? "producto" : "productos"} ·
        Stock actualizado
      </div>
      <div className="product-grid">
        {products.map((p) => (
          <Card key={p.id} product={p} />
        ))}
      </div>
      {!products.length && (
        <div className="empty-state">
          <Gamepad2 />
          <h3>No encontramos productos en esta selección.</h3>
          <p>Probá otro diseño o consultanos por lo que buscás.</p>
          <button
            className="button secondary"
            onClick={() => {
              setQuery("");
              setFilter("Todos");
            }}
          >
            Ver todos los productos
          </button>
        </div>
      )}
    </section>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">BADBEAR TECH / GAMING & TECNOLOGÍA</span>
          <h1>
            Gaming que se siente.
            <br />
            <em>Diseños que destacan.</em>
          </h1>
          <p>
            Joysticks, periféricos y tecnología para llevar tu setup al
            siguiente nivel.
          </p>
          <div className="hero-actions">
            <a className="button" href="#productos">
              Ver productos <ArrowUpRight size={19} />
            </a>
            <WhatsApp className="secondary">Comprar por WhatsApp</WhatsApp>
          </div>
          <div className="hero-note">
            <ShieldCheck size={16} /> Garantía incluida <span>·</span> Atención
            directa
          </div>
        </div>
        <div className="hero-art">
          <img
            src="/images/banner.webp"
            alt="Banner oficial BadBear Tech con diseños de joysticks"
          />
          <div className="hero-art-caption">
            <span>TU SETUP. TU ESTILO.</span>
            <a href="#productos" aria-label="Explorar catálogo">
              <ArrowDownIcon />
            </a>
          </div>
        </div>
      </section>
      <div className="trust">
        {[
          [ShieldCheck, "Garantía", "Te acompañamos después de comprar."],
          [
            MessageCircle,
            "Atención directa",
            "Hablás con BadBear. Sin vueltas.",
          ],
          [MapPin, "Estamos en Córdoba", "Retiros y entregas a coordinar."],
          [Gamepad2, "Tu diseño", "Modelos según disponibilidad."],
        ].map(([Icon, title, copy]) => {
          const I = Icon as typeof ShieldCheck;
          return (
            <div key={String(title)}>
              <I size={24} />
              <div>
                <strong>{String(title)}</strong>
                <p>{String(copy)}</p>
              </div>
            </div>
          );
        })}
      </div>
      <Catalog />
      <section id="promos" className="section promo-section">
        <div className="section-head">
          <div>
            <span className="eyebrow">MÁS JUEGO, MEJOR COMPAÑÍA</span>
            <h2>
              Promos BadBear<span>.</span>
            </h2>
          </div>
        </div>
        {catalogService.promotions().map((p) => (
          <div className="promo" key={p.id}>
            <div>
              <span className="eyebrow">{p.label}</span>
              <h2>{p.title}</h2>
              <p>{p.description}</p>
              {p.price !== null && (
                <div className="promo-price">
                  {p.oldPrice && p.oldPrice > p.price && (
                    <del>{formatPrice(p.oldPrice)}</del>
                  )}
                  <strong>{formatPrice(p.price)}</strong>
                </div>
              )}
              <WhatsApp text={p.whatsappText}>
                Consultar combo <ArrowUpRight size={18} />
              </WhatsApp>
            </div>
            <img
              src={p.image}
              alt="Diseños de joysticks del banner BadBear"
              loading="lazy"
            />
          </div>
        ))}
      </section>
      <section id="como-comprar" className="section how">
        <div className="section-head">
          <div>
            <span className="eyebrow">ASÍ DE SIMPLE</span>
            <h2>Elegí. Consultá. Jugá.</h2>
          </div>
          <p>Tu próxima partida empieza acá.</p>
        </div>
        <div className="steps">
          {[
            [
              "01",
              "Elegí",
              "Mirá los modelos y encontrá el diseño que va con vos.",
            ],
            [
              "02",
              "Consultá",
              "Escribinos por WhatsApp. Confirmamos precio y disponibilidad.",
            ],
            [
              "03",
              "Coordinamos",
              "Acordamos el pago y la entrega o retiro en Córdoba.",
            ],
          ].map(([n, t, d]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="garantia" className="guarantee">
        <div className="guarantee-icon">
          <ShieldCheck size={62} />
        </div>
        <div>
          <span className="eyebrow">BADBEAR TE RESPALDA</span>
          <h2>Comprá tranquilo.</h2>
          <p>
            Todos nuestros productos cuentan con garantía. Consultanos las
            condiciones específicas de cada artículo.
          </p>
        </div>
        <div className="guarantee-points">
          <span>
            <Check size={18} /> Garantía según el producto
          </span>
          <span>
            <Check size={18} /> Atención postventa
          </span>
          <span>
            <Check size={18} /> Contacto directo
          </span>
        </div>
      </section>
      <section className="section faq">
        <div>
          <span className="eyebrow">POR SI TE QUEDARON DUDAS</span>
          <h2>
            Preguntas frecuentes<span>.</span>
          </h2>
        </div>
        <div>
          {[
            [
              "¿Los productos tienen garantía?",
              "Sí. BadBear ofrece garantía y atención postventa. Las condiciones pueden variar según el producto.",
            ],
            [
              "¿Dónde puedo retirar?",
              "Coordinamos retiros y entregas en Córdoba, principalmente en Cofico, Centro y zonas acordadas. Escribinos para coordinar.",
            ],
            [
              "¿Puedo consultar antes de comprar?",
              "Sí. Podés preguntarnos por el producto, el precio y sus características antes de decidir.",
            ],
            [
              "¿Los diseños siempre están disponibles?",
              "Los modelos y diseños dependen del stock disponible. Confirmamos la disponibilidad al momento de tu consulta.",
            ],
            [
              "¿Puedo reservar?",
              "La disponibilidad y las reservas se coordinan directamente por WhatsApp.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={18} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="contacto" className="contact">
        <div>
          <span className="eyebrow">HABLEMOS DE TU PRÓXIMO JOYSTICK</span>
          <h2>
            ¿Te gustó uno?
            <br />
            Hablá directo con BadBear.
          </h2>
          <p>Consultá modelos, precios y entregas. Te ayudamos a elegir.</p>
        </div>
        <WhatsApp>
          Comprar por WhatsApp <ArrowUpRight size={20} />
        </WhatsApp>
      </section>
    </>
  );
}
function ArrowDownIcon() {
  return <ArrowRight size={22} style={{ transform: "rotate(90deg)" }} />;
}

export default Home;
