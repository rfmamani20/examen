import React from "react";
import { Link } from "react-router-dom";
import "./Impresoras.css";
import ImpEpson from "./impepson321.webp";

/* Lista de impresoras: para agregar o cambiar una, solo edita este arreglo.
   Las impresoras 4 y 5 tienen una imagen de ejemplo: reemplaza la URL
   por la de la imagen que quieras (clic derecho > copiar dirección de imagen). */
const impresoras = [
  {
    titulo: "Impresora Matricial",
    modelo: "Modelo: LQ-590II EPSON",
    imagen:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200'><rect width='100%' height='100%' fill='%23dddddd'/><text x='50%' y='50%' text-anchor='middle' font-size='20' fill='%23555555'>Impresora 1</text></svg>",
  },
  {
    titulo: "Impresora LaserJet Enterprise",
    modelo: "Modelo: M612dn HP",
    imagen:
      "https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-HP-M507-DN-2.jpg",
  },
  {
    titulo: "Impresora matricial",
    modelo: "Modelo: Epson LQ590II",
    imagen:
      "https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-EPSON-DFX-9000-2.jpg",
  },
  {
    titulo: "Impresora LaserJet Enterprise",
    modelo: "Modelo: M612dn HP",
    imagen: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200'><rect width='100%' height='100%' fill='%23dddddd'/><text x='50%' y='50%' text-anchor='middle' font-size='20' fill='%23555555'>Impresora 4</text></svg>", // <-- reemplazar
  },
  {
    titulo: "Impresora EcoTank",
    modelo: "Modelo: M1180 EPSON",
    imagen: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200'><rect width='100%' height='100%' fill='%23dddddd'/><text x='50%' y='50%' text-anchor='middle' font-size='20' fill='%23555555'>Impresora 5</text></svg>", // <-- reemplazar
  },
  {
    titulo: "Impresora EcoTank",
    modelo: "Modelo: L8050 EPSON",
    imagen: ImpEpson,
  },
];

export default function Impresoras() {
  return (
    <div>
      <div className="container">
        <div className="row">
          {impresoras.map((imp, i) => (
            <div className="col-lg-4 formato2" key={i}>
              <div className="card">
                <img src={imp.imagen} className="card-img-top" alt={imp.titulo} />
                <div className="card-body">
                  <h5 className="card-title">{imp.titulo}</h5>
                  <p className="card-text">{imp.modelo}</p>
                  {/* El botón Comprar redirige a la página /venta */}
                  <Link
                    to="/comprar"
                    state={{ producto: imp.titulo + " " + imp.modelo, precio: "" }}
                    className="btn btn-primary"
                  >
                    Comprar
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Link to="/" className="btn btn-warning">
        Volver a la pagina Principal
      </Link>
    </div>
  );
}
