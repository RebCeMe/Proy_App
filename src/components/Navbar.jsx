import React from 'react'; // Importa la librería de React
import { useNavigate } from 'react-router-dom'; // Importa el hook 'useNavigate' de React Router DOM.

const Navbar = () => {// Definición del componente funcional Navbar
  const navigate = useNavigate(); // Inicializa la función de navegación.

  return (
    <nav> {/*Lista desordenada que contiene los elementos de la barra de navegación  */}
      <ul>
        <li onClick={() => navigate('/')}>Inicio</li>
        <li onClick={() => navigate('/sobreNosotros')}>Información</li>
        <li onClick={() => navigate('/herramientas')}>Herramientas</li>
        <li onClick={() => navigate('/respuesta')}>Respuesta AI</li>
      </ul>
    </nav>
  );
};

export default Navbar; //Exporta
