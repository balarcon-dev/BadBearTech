import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  Gamepad2,
  Menu,
  X,
  BatteryCharging,
} from "lucide-react";
import {
  business,
  formatPrice,
  stockLabels,
  whatsappUrl,
  type Product,
  type ProductImage,
} from "../services/catalogService";
function WhatsApp({
  product,
  text,
  children,
  className = "",
}: {
  product?: Product;
  text?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const url = whatsappUrl(product, text);
  return url ? (
    <a
      className={`button ${className}`}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle size={18} />
      {children || "Consultar por WhatsApp"}
    </a>
  ) : (
    <button
      className={`button ${className}`}
      disabled
      title="WhatsApp pendiente de configuración"
    >
      <MessageCircle size={18} />
      {children || "WhatsApp próximamente"}
    </button>
  );
}
function Brand() {
  return (
    <Link to="/" className="brand" aria-label="BadBear Tech, inicio">
      <img
        src={business.logo}
        alt="Logo oficial BadBear Tech"
        width="52"
        height="52"
      />
      <span>
        BADBEAR<small>TECH</small>
      </span>
    </Link>
  );
}
const nav = [
  ["Productos", "productos"],
  ["Promos", "promos"],
  ["Garantía", "garantia"],
  ["Cómo comprar", "como-comprar"],
  ["Contacto", "contacto"],
];
function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location]);
  return (
    <>
      <div className="topline">
        CÓRDOBA, ARGENTINA <span>Gaming · Tecnología · Atención directa</span>
      </div>
      <header>
        <div className="nav-wrap">
          <Brand />
          <nav className={open ? "open" : ""} aria-label="Navegación principal">
            {nav.map(([name, id]) => (
              <Link onClick={() => setOpen(false)} key={id} to={`/#${id}`}>
                {name}
              </Link>
            ))}
          </nav>
          <WhatsApp className="nav-cta">Comprar por WhatsApp</WhatsApp>
          <button
            className="menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
function Visual({
  image,
  label,
  category,
  large = false,
}: {
  image?: ProductImage;
  label: string;
  category: string;
  large?: boolean;
}) {
  return (
    <div
      className={`visual ${image?.kind || "empty-image"} ${large ? "large" : ""}`}
    >
      {image ? (
        <img
          src={image.src}
          alt={image.alt}
          loading={large ? "eager" : "lazy"}
          decoding="async"
        />
      ) : (
        <div className="no-photo">
          {category === "Accesorios" ? (
            <BatteryCharging size={48} />
          ) : (
            <Gamepad2 size={48} />
          )}
          <span>{label}</span>
          <small>Consultá fotos del modelo</small>
        </div>
      )}
    </div>
  );
}
function Price({ product }: { product: Product }) {
  return (
    <div className="price">
      {product.oldPrice &&
      product.price !== null &&
      product.oldPrice > product.price ? (
        <del>{formatPrice(product.oldPrice)}</del>
      ) : null}
      <strong>{formatPrice(product.price)}</strong>
      {product.price !== null && <small>ARS</small>}
    </div>
  );
}
function Card({ product: p }: { product: Product }) {
  return (
    <article className="product-card">
      <Link
        className="card-image"
        to={`/producto/${p.slug}`}
        aria-label={`Ver ${p.name}`}
      >
        <Visual image={p.images[0]} label={p.shortName} category={p.category} />
        {p.badge && <span className="badge">{p.badge}</span>}
        <span className="image-arrow">
          <ArrowUpRight size={20} />
        </span>
      </Link>
      <div className="card-body">
        <span className="eyebrow muted">
          {p.category === "PS4" ? "JOYSTICK · PS4" : p.category}
        </span>
        <Link to={`/producto/${p.slug}`}>
          <h3>{p.shortName}</h3>
        </Link>
        <p className={`stock ${p.stockStatus}`}>{stockLabels[p.stockStatus]}</p>
        <Price product={p} />
        <WhatsApp product={p} className="card-wa">
          {p.stockStatus === "agotado" ? "Consultar reposición" : "Consultar"}
        </WhatsApp>
        <Link className="detail-link" to={`/producto/${p.slug}`}>
          Ver producto <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <Brand />
        <WhatsApp className="secondary footer-wa">WhatsApp</WhatsApp>
        <div>
          {nav.map(([n, id]) => (
            <Link key={id} to={`/#${id}`}>
              {n}
            </Link>
          ))}
          {business.instagram && <a href={business.instagram}>Instagram</a>}
          {business.facebook && <a href={business.facebook}>Facebook</a>}
        </div>
      </div>
      <div className="footer-bottom">
        <span>BadBear Tech · Córdoba, Argentina</span>
        <span>Elegí. Consultá. Jugá.</span>
      </div>
    </footer>
  );
}

export { WhatsApp, Header, Visual, Price, Card, Footer };
