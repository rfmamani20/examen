import React from "react";
import Carousel from "react-bootstrap/Carousel";
import { Link } from "react-router-dom";
import "./Escaners.css";
import EscLocal from "../Home/Imagenes/escaners.webp";

const U = "https://intecsa.com.bo/wp-content/uploads/2024/07";
const escaners = [
  { img: `${U}/ESCANER-FUJITSU-FI-7260-2.jpg`, producto: "Escaner Fujitsu FI-7260", precio: 7000 },
  { img: `${U}/ESCANER-FUJITSU-FI-7280-2.jpg`, producto: "Escaner Fujitsu FI-7800", precio: 7500 },
  { img: `${U}/FI7600-2.jpg`, producto: "Escaner Fujitsu FI-7600", precio: 6800 },
  { img: EscLocal, producto: "Escaner Fujitsu FI-7160", precio: 6500 },
  { img: EscLocal, producto: "Escaner Fujitsu FI-7030", precio: 5900 },
];

export default function Escaners() {
  return (
    <div>
      <div className="fondoEscaners">
        <Carousel interval={null}>
          {escaners.map((e, i) => (
            <Carousel.Item key={i}>
              <div className="text-center pb-5">
                <img className="esc-img" src={e.img} alt={e.producto} />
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
