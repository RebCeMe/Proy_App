import React from 'react'; // Importa la librería principal de React
import { Shield, Sparkles } from 'lucide-react'; // Importa los íconos


// 1. content: El texto generado por la IA (se construye en streaming).
// 2. isLoading: Estado booleano que indica si el proceso de generación está activo.
// 3. userQuestion: El texto de la pregunta que el usuario envió.
const RespuestaIA = ({ content, isLoading, userQuestion }) => { // Definición del componente funcional
  return (
    <>
     {/* Pregunta del Usuario (Condicional: solo se muestra si hay una pregunta) */}
      {/* Pregunta del usuario */}
      {userQuestion && (
        <div
          className="card"
          style={{ background: 'rgba(6, 182, 212, 0.1)' }}// Fondo azul claro semitransparente
        >  {/* Contenido de la pregunta */}
          <div
            style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
          >
            <div
              style={{
                minWidth: '40px',
                height: '40px',
                borderRadius: '50%',
                background:
                  'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                fontWeight: 'bold',
              }}
            >
              U
            </div>
            <div style={{ flex: 1 }}> {/* Contenido de la pregunta */}
              <strong style={{ color: '#22d3ee' }}>Tu pregunta:</strong>
              <p style={{ marginTop: '0.5rem', marginBottom: 0 }}>
                {userQuestion}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Respuesta de la IA */}
      <div className="card">
        <div
          style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
        >
          <Shield size={40} color="#06b6d4" style={{ minWidth: '40px' }} />
          <div style={{ flex: 1 }}>
           {/* Cabecera de la Respuesta */}
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1rem',
              }}
            >
              <strong style={{ color: '#22d3ee', fontSize: '1.1rem' }}>
                Respuesta de Cypher
              </strong> {/* Indicador visual de carga (Icono Sparkles parpadeando) */}
              {isLoading && (
                <Sparkles
                  size={20}
                  color="#06b6d4"
                  style={{ animation: 'pulse 1.5s infinite' }}
                />
              )}
            </div>

             {/* Mensaje de PRE-CARGA (Solo se muestra si está cargando Y aún no ha llegado contenido) */}
            {isLoading && !content && (
              <div className="alert alert-info">
                <p style={{ marginBottom: 0 }}>
                  🤔 Analizando tu pregunta desde la perspectiva de
                  ciberseguridad...
                </p>
              </div>
            )}

            {/* Contenido principal (se muestra si 'content' tiene texto) */}
            {content ? (
              <div
                style={{
                  whiteSpace: 'pre-wrap', // Preserva saltos de línea y espacios
                  lineHeight: '1.8',// Mejora la legibilidad del párrafo
                  fontSize: '1.05rem',
                }}
              >
                {content}
                {/* Cursor de escritura (solo se muestra si está cargando Y ya hay contenido) */}
                {isLoading && (
                  <span
                    style={{
                      display: 'inline-block',
                      width: '8px',
                      height: '20px',
                      background: '#06b6d4',
                      marginLeft: '4px',
                      animation: 'blink 1s infinite',
                    }}
                  />
                )}
              </div>
              //Mensaje de INACTIVIDAD (solo se muestra si NO está cargando Y no hay contenido previo) 
            ) : ( 
               !isLoading && (
                <p style={{ color: '#94a3b8' }}>
                  Haz una pregunta para recibir una respuesta del CEO de ARC
                  Security.
                </p>
              )
            )}
          </div>
        </div>
      </div>

      {/*Estilos de Animación (CSS) */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </>
  );
};

export default RespuestaIA; //Exporta