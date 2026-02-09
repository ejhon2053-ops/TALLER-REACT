export default function Empleado({ nombre, cargo }) {
  return (
    <div>
      <p><strong>Nombre:</strong> {nombre}</p>
      <p><strong>Cargo:</strong> {cargo}</p>
      <hr /> {/* Línea separadora entre empleados */}
    </div>
  );
}