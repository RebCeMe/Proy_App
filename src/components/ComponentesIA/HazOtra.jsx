import React, { useState } from 'react'; // Importa la librería principal de React y el hook useState
import { Send, Sparkles } from 'lucide-react';// Importa los íconos Send (Enviar) y Sparkles (Brillo) de Lucide

// 1. onAskQuestion: La función que maneja el envío de la pregunta a la API (definida en App.jsx).
// 2. isLoading: Estado booleano que indica si la aplicación está esperando una respuesta.
const HazOtra = ({ onAskQuestion, isLoading }) => {// Definición del componente funcional
  const [newQuestion, setNewQuestion] = useState('');  // Estado para capturar el texto que el usuario ingresa en el área de texto.

  const handleSubmit = (e) => {
    e.preventDefault();// Previene el comportamiento por defecto de recarga de la página
    // Verifica que la pregunta no esté vacía (ignorando espacios en blanco)
    if (newQuestion.trim()) {
      // Llama a la función principal para preguntar a la IA
      onAskQuestion(newQuestion);
      // Limpia el campo de texto después de enviar
      setNewQuestion('');
    }
  };

  return (
    <div className="card">{/* Estilo de tarjeta para agrupar el formulario */}
      {/* Título de la sección con un ícono Sparkles para un toque visual */}
      <h3 style={{ marginBottom: '1rem' }}>
        <Sparkles
          size={24}
          style={{ display: 'inline', marginRight: '0.5rem' }}
        />
        Haz otra pregunta
      </h3>
      <form onSubmit={handleSubmit}> {/* Formulario que maneja el envío mediante la función handleSubmit */}
        <div
          style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}
        >{/* Área de Texto (Input) */}
          <textarea
            value={newQuestion} // Enlazado al estado local
            onChange={(e) => setNewQuestion(e.target.value)} // Actualiza el estado al escribir
            placeholder="Pregunta sobre ciberseguridad, amenazas, protección de datos..."
            style={{
              width: '100%',
              minHeight: '100px',
              padding: '1rem',
               // Estilos visuales oscuros y con borde cian para estética de seguridad/código
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(6, 182, 212, 0.3)',
              borderRadius: '8px',
              color: '#e2e8f0',
              fontSize: '1rem',
              fontFamily: 'Roboto, sans-serif',
              resize: 'vertical',
            }}
            // Deshabilita la entrada si la aplicación está cargando
            disabled={isLoading}
          />
          {/* Botón de Envío */}
          <button
            type="submit"
            className="btn btn-primary" // Clase de botón primario 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              justifyContent: 'center',
              width: 'fit-content', // Ajusta el ancho al contenido
            }}
            // El botón se deshabilita si está cargando O si el campo de texto está vacío
            disabled={isLoading || !newQuestion.trim()}
          >
            <Send size={20} />{/* Ícono de envío */}
            {/* Texto dinámico: muestra "Procesando..." si está cargando */}
            {isLoading ? 'Procesando...' : 'Enviar Pregunta'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default HazOtra;//Exporta