import React from 'react'; // Importa la librería principal de React

// 1. onAskQuestion: La función principal para enviar una pregunta a la IA (viene de App.jsx).
// 2. isLoading: Estado booleano para deshabilitar los botones mientras se espera una respuesta.
const Preguntas = ({ onAskQuestion, isLoading }) => { // Definición del componente funcional Preguntas
  const sugerencias = [ // Array de cadenas de texto con las preguntas sugeridas que se mostrarán como botones.
    '¿Cómo proteger mi contraseña?',
    '¿Qué es el phishing?',
    'Consejos para navegar seguro',
    '¿Cómo funciona el ransomware?',
    'Mejores prácticas de ciberseguridad',
  ];

  return (// Contenedor principal con estilo de tarjeta
    <div className="card" style={{ background: 'rgba(6, 182, 212, 0.05)' }}>
      <h3>💡 Preguntas sugeridas:</h3>  {/* Título de la sección con un ícono 💡 (bombilla) */}
      {/* Contenedor flexible para las sugerencias */}
      <div 
        style={{
          display: 'flex',
          flexWrap: 'wrap',// Permite que los botones salten de línea en pantallas pequeñas
          gap: '0.75rem', // Espacio entre los botones
          marginTop: '1rem',
        }}
      >{/* Mapea el array de sugerencias para crear un botón por cada una */}
        {sugerencias.map((suggestion, idx) => (
          <button
            key={idx}// Clave única para la lista
            // Al hacer clic, llama a la función principal con el texto de la sugerencia
            onClick={() => onAskQuestion(suggestion)}
            className="badge" // Estilo de "badge" o etiqueta
            style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
            disabled={isLoading} // Efecto al pasar el ratón (hover): Cambia el fondo y eleva ligeramente el botón
            onMouseEnter={(e) => { // Efecto al pasar el ratón (hover): Cambia el fondo y eleva ligeramente el botón
              e.target.style.background = 'rgba(6, 182, 212, 0.2)';
              e.target.style.transform = 'translateY(-2px)'; // Transición suave para los efectos visuales
            }}
            // Deshabilita el botón si la aplicación está esperando una respuesta
            onMouseLeave={(e) => {  // Efecto al salir del ratón (restablece los estilos)
              e.target.style.background = 'rgba(6, 182, 212, 0.1)';
              e.target.style.transform = 'translateY(0)'; 
            }}
          >
            {suggestion} {/* El texto de la sugerencia */}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Preguntas; //Exporta