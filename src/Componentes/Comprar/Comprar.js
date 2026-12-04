import React, { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

export default function Comprar() {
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
