import React from 'react'; // Importa la librería principal de React 
import { Shield, Users, Lock } from 'lucide-react'; // Importa íconos de Lucide

const MasInfo = () => {// Definición del componente funcional
  return (
    <div
      className="card" // Aplica el estilo de "tarjeta" definido globalmente
      style={{ marginTop: '3rem', textAlign: 'center' }} // Agrega margen superior para separarlo del contenido principal y centra el texto
    >
      {/* Título de la sección */}
      <h3>¿Quieres saber más sobre ARC?</h3>
      {/* Párrafo de contacto con la dirección de Instagram */}
      <p>Contáctanos en nuestro ig: @ARC_CyberSecurity.</p>
       {/* Botón de Llamada a la Acción (CTA) */}
       
      <button className="btn btn-primary" style={{ marginTop: '1rem' }}> {/* / Agrega margen superior al botón para separarlo del texto*/}
        @ARC_CyberSecurity
      </button>
    </div>
  );
};

export default MasInfo; //Exporta