import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  Share2,
} from "lucide-react";
import {
  catalogService,
  formatPrice,
  stockLabels,
} from "../services/catalogService";
import { WhatsApp, Visual, Price } from "../components/StoreUI";
function ProductPage() {
  const { slug } = useParams();
  const p = catalogService.bySlug(slug || "");
  const [active, setActive] = useState(0);
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    setActive(0);
    setFeedback("");
  }, [slug]);
  if (!p)
    return (
      <section className="section empty-state">
        <h1>Ese producto no está en el catálogo.</h1>
        <Link className="button" to="/#productos">
          Volver al catálogo
        </Link>
      </section>
    );
  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        try {
          await navigator.share({ title: p!.name, url });
          return;
        } catch (error) {
          if ((error as Error).name === "AbortError") return;
        }
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement("textarea");
        input.value = url;
        input.style.position = "fixed";
        input.style.top = "0";
        input.style.left = "0";
        const previousFocus = document.activeElement as HTMLElement | null;
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand("copy");
        input.remove();
        previousFocus?.focus({ preventScroll: true });
        if (!copied) throw new Error("Clipboard unavailable");
      }
      setFeedback("Enlace copiado");
    } catch (e) {
      if ((e as Error).name !== "AbortError")
        setFeedback("Copiá el enlace desde la barra del navegador.");
    }
  }
  return (
    <section className="section product-page">
      <Link className="back" to="/#productos">
        <ArrowLeft size={17} /> Volver al catálogo
      </Link>
      <div className="product-layout">
        <div>
          <Visual
            image={p.images[active]}
            label={p.shortName}
            category={p.category}
            large
          />
          {p.images.length > 1 && (
            <div className="thumbnails">
              {p.images.map((im, i) => (
                <button
                  key={i}
                  aria-label={`Ver imagen ${i + 1}`}
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                >
                  <img src={im.src} alt={im.alt} />
                </button>
              ))}
            </div>
          )}
          {p.images.some((image) => image.kind !== "photo") && (
            <p className="image-note">
              Imagen promocional de BadBear. Consultá fotos del diseño actual
              antes de comprar.
            </p>
          )}
        </div>
        <div className="product-info">
          <span className="eyebrow">BADBEAR / {p.category}</span>
          <h1>{p.name}</h1>
          <p className={`stock ${p.stockStatus}`}>
            {stockLabels[p.stockStatus]}
          </p>
          <Price product={p} />
          <p className="description">{p.description}</p>
          {p.specs.length > 0 && (
            <dl>
              {p.specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <WhatsApp product={p} className="product-cta">
            {p.stockStatus === "agotado"
              ? "Consultar reposición"
              : "Consultar por WhatsApp"}
            <ArrowUpRight size={19} />
          </WhatsApp>
          <div className="product-assurances">
            <span>
              <ShieldCheck size={20} /> Garantía y atención postventa
            </span>
            <span>
              <MapPin size={20} /> Retiro / entrega a coordinar en Córdoba
            </span>
          </div>
          <p className="image-note">
            Consultanos las condiciones de garantía de este artículo.
          </p>
          <button className="share" onClick={share}>
            <Share2 size={17} /> Compartir producto
          </button>
          <p role="status" className="share-feedback">
            {feedback}
          </p>
        </div>
      </div>
      <div className="mobile-buy">
        <span>{formatPrice(p.price)}</span>
        <WhatsApp product={p}>
          {p.stockStatus === "agotado" ? "Reposición" : "Consultar"}
        </WhatsApp>
      </div>
    </section>
  );
}

export default ProductPage;
