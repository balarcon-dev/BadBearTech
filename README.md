# BadBear Tech — catálogo público V1

React + TypeScript + Vite. Proyecto independiente: no depende de MATCA ni modifica sus recursos.

## Ejecutar

Node.js 22 o superior.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Único archivo comercial

Editar `src/data/store.json`:

| Campo | Qué modificar |
|---|---|
| `business.whatsappNumber` | WhatsApp en formato internacional, solo dígitos. Vacío hasta confirmar el contacto real. |
| `business.instagram`, `business.facebook` | URLs completas. Vacías: no aparecen enlaces. |
| `business.siteUrl` | Dominio definitivo con https. En Vercel, el build también puede obtener el dominio de sus variables automáticas. |
| `products[].price` | Precio final en pesos, como número. `null` muestra “Consultar precio”. |
| `products[].oldPrice` | Solo usar cuando exista un precio anterior real, mayor que el actual. |
| `products[].stockStatus` | `disponible`, `ultimas`, `agotado` o `consultar`. No se inventan cantidades. |
| `products[].badge` | Etiqueta opcional: solo afirmaciones verificadas. |
| `products[].images` | Rutas de archivos en `public/images`, texto alternativo y encuadre opcional. |
| `products[].featured` | Los productos destacados se muestran primero, conservando el orden configurado dentro de cada grupo. |
| `promotions[]` | Título, descripción, precio, imagen, mensaje y `enabled` para activar o desactivar. |

Todos los valores iniciales de precio son `null` y el stock es `consultar`: el encargo no confirma precios/stock vigentes. La consulta por dos joysticks no promete un descuento. No se utilizó el teléfono encontrado en una imagen promocional generada como contacto confirmado.

## Antes de compartir con clientes

1. Confirmar y completar el WhatsApp. Mientras está vacío, los botones están desactivados deliberadamente; no hay un destinatario inventado.
2. Confirmar precios y disponibilidad. El precio puede permanecer a consultar si así se desea.
3. Incorporar fotografías verificadas de los productos. Faltan Negro, Azul y Power Bank Ibek. Las imágenes actuales de los otros modelos provienen de piezas promocionales anteriores y se identifican como tales en las fichas.
4. Revisar condiciones de garantía y, si existen, agregar las redes oficiales.
5. Ejecutar `npm run check:launch`. Revisa que haya contacto e imágenes; no certifica la veracidad del catálogo.
6. Hacer una consulta de prueba desde un celular real antes de dirigir tráfico comercial.

## Assets

Se reutilizaron el logo existente “Logo gamer neón del Oso Malo” (versión Córdoba), el banner de BadBear y piezas promocionales previas. No se creó otro oso ni personaje. Los archivos se convirtieron a WebP. Los encuadres CSS evitan mostrar precios antiguos de los flyers.

Para reemplazar por una fotografía normal usar `{ "src": "/images/nombre.webp", "alt": "Descripción del producto", "kind": "photo" }`. Se admiten varias imágenes: la ficha muestra miniaturas seleccionables.

## Arquitectura

- `src/data/store.json`: configuración comercial completa.
- `src/services/catalogService.ts`: origen local, tipos, formato de precios y mensajes.
- `src/components/StoreUI.tsx`: navegación, cards, imágenes, precios, contacto y footer.
- `src/pages/Home.tsx`: catálogo, promociones y contenido de compra.
- `src/pages/ProductPage.tsx`: ficha y compartir.
- `src/main.tsx`: rutas y título de página.
- `scripts/prerender.mjs`: HTML individual con metadata para cada producto, sitemap con dominio configurado.

No hay base de datos, carrito, pagos, cuentas, panel ni gestión interna. El servicio local puede reemplazarse por una API posteriormente.

## Publicar en Vercel

Importar esta carpeta como un proyecto nuevo `badbear-store`, separado de MATCA. `vercel.json` configura build y salida `dist`. También se puede ejecutar `npx vercel` desde esta carpeta para una preview; `npx vercel --prod` para producción cuando el catálogo esté confirmado.

No compartir una preview protegida como si fuera una web pública: puede exigir iniciar sesión en Vercel. El acceso público y el dominio deben verificarse en el despliegue final.

## Verificación realizada

- Build TypeScript/Vite exitoso.
- Home y ficha medidas a 360, 390, 430, 768, 1366 y 1440 px, sin desbordes horizontales.
- Inspección visual en escritorio y celular; correcciones en tipografía y encuadres.
- Filtro PS3, búsqueda por Messi y estado vacío de Periféricos comprobados en navegador.
- URL directa de producto funcional.
- Compartir: fallback de copiado comprobado y contenido del portapapeles verificado. Web Share nativo depende del dispositivo y no se probó en un teléfono físico.
- Generación de enlaces WhatsApp comprobada con un número ficticio de prueba: formato, emoji, precio, URL, contacto ausente y consulta de reposición. No se enviaron mensajes. Falta verificar el destinatario real.
- Vercel aceptó crear previews, pero la integración rechazó consultar su estado y generar acceso temporal (403). No se confirmó un lanzamiento público.
