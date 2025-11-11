import React from 'react'; //Importa libreria de react
import { Shield } from 'lucide-react'; //Importa icono de lucide

const BloqueDEF = () => { //Define componente principal
  return (
    // Clases: Centrado (`mx-auto`), ancho máximo (`max-w-4xl`), margen inferior (`mb-16`).
    <div
      className="card max-w-4xl mx-auto mb-16"
      style={{ borderLeft: '4px solid #06b6d4' }}
    > {/* Contenedor Flex para alinear el icono y el texto horizontalmente*/}
      <div className="flex items-start gap-4">
        <Shield className="w-12 h-12 text-cyan-400 flex-shrink-0 mt-1" />
        {/* Contenedor del Texto */}
        <div> {/* Título de la sección */}
          <h2 className="text-2xl mb-4">Definición</h2>
          <p className="text-lg leading-relaxed"> {/* Primer párrafo: Definición central de la ciberseguridad */}
            La <strong className="text-cyan-400">ciberseguridad</strong> es la
            práctica de proteger sistemas, redes y programas de ataques
            digitales. Estos ataques suelen tener como objetivo acceder,
            modificar o destruir información sensible, extorsionar a usuarios
            o interrumpir procesos empresariales normales.
          </p>{/* Segundo párrafo: Comentario sobre el desafío actual */}
          <p className="text-lg leading-relaxed mt-4">
            Implementar medidas efectivas de ciberseguridad es particularmente
            desafiante hoy en día porque hay mucha gente con el conocimiento
            necesario para practicar dicha actividad.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BloqueDEF;//Exporta