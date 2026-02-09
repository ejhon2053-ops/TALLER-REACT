// Importamos todos los componentes con su extensión correcta
import Empresa from './componentes/Empresa.jsx';
import Departamento from './componentes/Departamento.jsx';
import Empleado from './componentes/Empleado.jsx';
import Contacto from './componentes/Contacto.jsx';

function App() {
  return (
    <div>
      <Empresa />
      
      <Departamento nombre="Desarrollo de Software">
        <Empleado nombre="María López" cargo="Líder de Proyecto" />
        <Empleado nombre="Juan Pérez" cargo="Desarrollador React" />
        <Empleado nombre="Laura Gómez" cargo="Desarrolladora Frontend" />
      </Departamento>
      
      <Departamento nombre="Gestión de Proyectos">
        <Empleado nombre="Pedro Sánchez" cargo="Gerente de Proyectos" />
        <Empleado nombre="Andrea Torres" cargo="Coordinadora de Proyectos" />
      </Departamento>
      
      <Contacto />
    </div>
  );
}

export default App;