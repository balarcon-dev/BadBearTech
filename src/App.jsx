import { useState } from "react";
import "./App.css";

function App() {
  const productos = [
    {
      id: 1,
      nombre: "Mouse Gamer",
      precio: 15000,
      imagen: "https://picsum.photos/300?1",
    },
    {
      id: 2,
      nombre: "Teclado Mecánico",
      precio: 35000,
      imagen: "https://picsum.photos/300?2",
    },
    {
      id: 3,
      nombre: "Auriculares RGB",
      precio: 25000,
      imagen: "https://picsum.photos/300?3",
    },
    {
      id: 4,
      nombre: "Mouse Pad XL",
      precio: 10000,
      imagen: "https://picsum.photos/300?4",
    },
    {
      id: 5,
      nombre: "Monitor Gamer",
      precio: 180000,
      imagen: "https://picsum.photos/300?5",
    },
    {
      id: 6,
      nombre: "Webcam HD",
      precio: 45000,
      imagen: "https://picsum.photos/300?6",
    },
  ];

  const [carrito, setCarrito] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const eliminarDelCarrito = (indexAEliminar) => {
    setCarrito(carrito.filter((_, index) => index !== indexAEliminar));
  };

  const total = carrito.reduce((acc, producto) => acc + producto.precio, 0);

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-logo">B</div>
          <div className="brand-text">
            <h1>BearTech</h1>
            <p>Tecnología, hogar y más</p>
          </div>
        </div>

        <nav className="menu">
          <span>Inicio</span>
          <span>Productos</span>
          <span>Contacto</span>
        </nav>

        <div className="contador-carrito">🛒 {carrito.length}</div>
      </header>

      <section className="hero">
        <h2>Comprá rápido, simple y con buen precio</h2>
        <p>Encontrá productos digitales, de casa y tecnología en un solo lugar.</p>
      </section>

      <div className="buscador-wrap">
        <input
          type="text"
          placeholder="Buscar producto..."
          className="buscador"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <main className="productos">
        {productosFiltrados.map((producto) => (
          <article className="producto" key={producto.id}>
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="imagen-producto"
            />

            <div className="producto-body">
              <h3>{producto.nombre}</h3>
              <p className="precio">${producto.precio.toLocaleString()}</p>

              <button onClick={() => agregarAlCarrito(producto)}>
                Agregar al carrito
              </button>
            </div>
          </article>
        ))}
      </main>

      <section className="carrito">
        <div className="carrito-head">
          <h2>Carrito</h2>
          <span>{carrito.length} artículos</span>
        </div>

        {carrito.length === 0 ? (
          <p className="carrito-vacio">No hay productos agregados.</p>
        ) : (
          <div className="carrito-lista">
            {carrito.map((producto, index) => (
              <div className="carrito-item" key={`${producto.id}-${index}`}>
                <div>
                  <strong>{producto.nombre}</strong>
                  <p>${producto.precio.toLocaleString()}</p>
                </div>

                <button
                  className="btn-eliminar"
                  onClick={() => eliminarDelCarrito(index)}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="total">
          <strong>Total:</strong>
          <strong>${total.toLocaleString()}</strong>
        </div>
      </section>
    </div>
  );
}

export default App;