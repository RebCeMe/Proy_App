import React, { useState } from 'react'; // Importa la librería principal de React
import { useNavigate } from 'react-router-dom'; // Importa el hook para la navegación programática (redirigir al usuario)
import { Shield, ArrowLeft } from 'lucide-react'; // Importa íconos de Lucide para los elementos visuales

//Importa componentes 
import HazOtra from './ComponentesIA/HazOtra';
import Preguntas from './ComponentesIA/Preguntas';
import RespuestaIA from './ComponentesIA/RespuestaIA';

const ComponentePrincipalIA = () => { //Define componente principal 
  const [content, setContent] = useState(''); // Estado para almacenar el contenido de la respuesta de la IA (vacío por defecto)
  const [isLoading, setIsLoading] = useState(false); // Estado booleano para indicar si la respuesta se está cargando
  const [userQuestion, setUserQuestion] = useState(''); // Estado para almacenar la pregunta ingresada por el usuario

  const navigate = useNavigate();// Inicializa el hook de navegación

 //Función para la Lógica de Pregunta
  const handleAskQuestion = async (question) => {
    setUserQuestion(question);
    setIsLoading(true);
    setContent('');
    setIsLoading(false);
  };
  //Función de Navegación
  // Redirige al usuario a la ruta de inicio ('/')
  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="page-container">
      <div className="fade-in">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        > {/* Botón de "Volver" */}
          <button  
            onClick={handleBack}
            className="btn btn-secondary"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} 
          >
           <ArrowLeft size={20} />
            Volver
          </button>
          {/* Título y Persona de Cypher */}
          <div  
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flex: 1,
            }}
          >
            <Shield size={40} color="#06b6d4" />
            <div>
              <h1 style={{ margin: 0, fontSize: '2rem' }}>Cypher</h1>
              <p style={{ margin: 0, color: '#22d3ee', fontSize: '0.9rem' }}>
                CEO de ARC Security
              </p>
            </div>
          </div>
        </div>

        <RespuestaIA  //Contenido de la Respuesta de la IA 
          content={content} // Muestra el texto de la respuesta
          isLoading={isLoading} // Muestra el indicador de carga
          userQuestion={userQuestion} // Muestra la pregunta del usuario (contexto)
        />
        
        <HazOtra //Componente para una Nueva Pregunta 
          onAskQuestion={handleAskQuestion} // Permite al usuario enviar otra pregunta
          isLoading={isLoading} // Deshabilita el input si está cargando
        />
        
        <Preguntas //Componente de Preguntas Sugeridas
          onAskQuestion={handleAskQuestion} // Permite hacer clic en una pregunta sugerida
          isLoading={isLoading} // Deshabilita los botones si está cargando
        />
      </div>
    </div>
  );
};

export default ComponentePrincipalIA ; //Exporta
