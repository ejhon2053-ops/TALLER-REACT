export default function Departamento({ nombre, children }) {
  // Descripciones de cada departamento
  const descripciones = {
    "Desarrollo de Software": "Encargado de diseñar, construir y mantener aplicaciones web y móviles a medida para clientes nacionales e internacionales",
    "Gestión de Proyectos": "Responsable de planificar, coordinar y supervisar todos los proyectos tecnológicos de la empresa para garantizar su entrega exitosa"
  };

  return (
    <section>
      <h2>{nombre}</h2>
      <p><strong>Descripción:</strong> {descripciones[nombre]}</p>
      <h3>Empleados del departamento:</h3>
      <div>{children}</div>
    </section>
  );
}