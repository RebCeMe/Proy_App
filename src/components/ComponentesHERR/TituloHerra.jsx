import React from 'react'; // Importa la librería principal de React
import { Terminal, AlertTriangle } from 'lucide-react'; // Importa los íconos de Lucide necesarios

const TituloHerra = () => { //Define componente principal
  return (
    <>
      {/* Header */}
      <div className="text-center mb-16">
        {/* Badge / Etiqueta de Categoría */}
        <div className="badge mb-6">
          <Terminal size={16} />
          Herramientas Profesionales {/* Título Principal de la Página */}
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Herramientas de Ciberseguridad
        </h1>

        <p className="text-xl text-slate-400 max-w-3xl mx-auto"> {/* Subtítulo o Descripción */}
          Conoce las herramientas más utilizadas de la seguridad informática y
          aprende comandos básicos de Linux para seguridad.
        </p>
      </div>

      {/* Advertencia Ética */}
      <div className="alert alert-warning max-w-4xl mx-auto mb-12">
        <div  
        // Estilos en línea para alinear el ícono con el texto
          style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
        >
          <AlertTriangle
            size={24}
            style={{ flexShrink: 0, marginTop: '2px' }} // Asegura que el ícono no se comprima
          />
          <div>
            {/* Título de la advertencia */}
            <strong
              style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontSize: '1.1rem',
              }}
            >
              Uso Ético y Legal
            </strong>
            <p style={{ marginBottom: 0 }}>
              Estas herramientas deben usarse en entornos controlados (tus
              propios sistemas o con permiso escrito). El uso no autorizado es
              ilegal y puede tener consecuencias legales graves.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TituloHerra; //Exporta