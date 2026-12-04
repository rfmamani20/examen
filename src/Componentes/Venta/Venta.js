import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Venta() {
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
