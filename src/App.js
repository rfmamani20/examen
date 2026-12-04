import React, { useState } from "react";
import { BrowserRouter, Route, Routes, Link, useLocation, useNavigate } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import { Form, Button, Row, Col } from "react-bootstrap";
import "./App.css";
import NavBar from "./Componentes/NavBar/NavBar";
import Home from "./Componentes/Home/Home";
import Footer from "./Componentes/Footer/Footer";
import Portatil from "./Componentes/Portatiles/Portatiles.js";
import PCescritorio from "./Componentes/Pcescritorio/Pcescritorio.js";
import Impresoras from "./Componentes/Impresoras/Impresoras.js";
import Contactanos from "./Componentes/Contactanos/Contactanos.js";
import EscLocal from "./Componentes/Home/Imagenes/escaners.webp";

/* ---------- Pregunta 1: Escaners con carrusel de 5 imágenes ---------- */
const U = "https://intecsa.com.bo/wp-content/uploads/2024/07";
const escaners = [
  { img: `${U}/ESCANER-FUJITSU-FI-7260-2.jpg`, producto: "Escaner Fujitsu FI-7260", precio: 7000 },
  { img: `${U}/ESCANER-FUJITSU-FI-7280-2.jpg`, producto: "Escaner Fujitsu FI-7800", precio: 7500 },
  { img: `${U}/FI7600-2.jpg`, producto: "Escaner Fujitsu FI-7600", precio: 6800 },
  { img: EscLocal, producto: "Escaner Fujitsu FI-7160", precio: 6500 },
  { img: EscLocal, producto: "Escaner Fujitsu FI-7030", precio: 5900 },
];

function Escaners() {
  return (
    <div>
      <div style={{ backgroundColor: "rgb(12, 3, 110)", padding: "20px 0" }}>
        <Carousel interval={null}>
          {escaners.map((e, i) => (
            <Carousel.Item key={i}>
              <div className="text-center pb-5">
                <img
                  src={e.img}
                  alt={e.producto}
                  style={{
                    height: 350,
                    maxWidth: "80%",
                    objectFit: "contain",
                    background: "#fff",
                    borderRadius: 8,
                  }}
                />
                <div className="mt-3 pb-3">
                  <h5 className="text-white">{e.producto}</h5>
                  <Link
                    to="/comprar"
                    state={{ producto: e.producto, precio: e.precio }}
                    className="btn btn-primary"
                  >
                    Comprar
                  </Link>
                </div>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
      <Link to="/" className="btn btn-warning">
        Volver a la pagina Principal
      </Link>
    </div>
  );
}

/* ---------- Pregunta 3: Comprar.js (formulario Bootstrap) ---------- */
function Comprar() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [datos, setDatos] = useState({
    nombre: "",
    producto: state?.producto || "",
    precio: state?.precio || "",
    fecha: "",
    hora: "",
    vendedor: "",
    observaciones: "",
  });

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const aceptar = (e) => {
    e.preventDefault();
    navigate("/venta", { state: datos });
  };

  const campo = (etiqueta, nombre, tipo = "text") => (
    <Form.Group as={Row} className="mb-3">
      <Form.Label column sm={3} className="text-end fw-bold">
        {etiqueta}
      </Form.Label>
      <Col sm={9}>
        <Form.Control type={tipo} name={nombre} value={datos[nombre]} onChange={cambiar} />
      </Col>
    </Form.Group>
  );

  return (
    <div className="container mt-4 p-4 bg-light">
      <h5 className="text-center fw-bold mb-4">DATOS DEL CLIENTE</h5>
      <Form onSubmit={aceptar}>
        {campo("Nombre completo", "nombre")}
        {campo("Producto", "producto")}
        {campo("Precio", "precio")}
        {campo("Fecha", "fecha", "date")}
        {campo("Hora", "hora", "time")}
        {campo("Nombre del vendedor", "vendedor")}
        {campo("Observaciones", "observaciones")}
        <div className="text-end">
          <Button variant="primary" className="me-2" onClick={() => navigate(-1)}>
            Cancelar
          </Button>
          <Button variant="danger" type="submit">
            Aceptar
          </Button>
        </div>
      </Form>
    </div>
  );
}

/* ---------- Pregunta 4: Venta.js (recibe los datos como parámetro) ---------- */
function Venta() {
  const { state } = useLocation();
  const d = state || {};
  return (
    <div>
      <h2 className="bg-dark text-white p-3 mb-3">Sistema integrado Softtech s.r.l.</h2>
      <h4>Venta realizada con éxito</h4>
      <p>Cliente: {d.nombre}</p>
      <p>Producto: {d.producto}</p>
      <p>Precio: {d.precio} Bs.</p>
      <p>Fecha: {d.fecha}</p>
      <p>Hora: {d.hora}</p>
      <p>Vendedor: {d.vendedor}</p>
      <p>Observaciones: {d.observaciones}</p>
      <Link to="/">Volver a la pagina principal</Link>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Escaners" element={<Escaners />} />
          <Route path="/Portatiles" element={<Portatil />} />
          <Route path="/Pcescritorio" element={<PCescritorio />} />
          <Route path="/Impresoras" element={<Impresoras />} />
          <Route path="/contactos" element={<Contactanos />} />
          <Route path="/comprar" element={<Comprar />} />
          <Route path="/venta" element={<Venta />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}
export default App;
