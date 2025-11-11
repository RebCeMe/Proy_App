import React from 'react'; // Importa la librería principal de React

const AmenazasCOM = ({ threats }) => { // Definición del componente principal
  // Recibe 'threats' (un array de objetos de amenazas) como prop.
  return (
    // Contenedor principal de la sección, con margen inferior
    <div className="mb-16">
      {/* Título de la sección, centrado y con tamaño de fuente grande */}
      <h2 className="text-center text-3xl mb-4">Amenazas Comunes</h2>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">{/* Grid responsivo: muestra las tarjetas en una o dos columnas */}
      {/* Mapea el array de amenazas para renderizar una tarjeta por cada una */}
        {threats.map((threat, index) => {
          const Icon = threat.icon;
          return (
            <div
              key={index} // Clave única para la lista
              className="card"  // Clase general de estilo para las tarjetas
              style={{ animationDelay: `${index * 0.1}s` }} // Aplica un retraso incremental para un efecto de animación 
            >
              <div className="flex items-start gap-4 mb-4">
                {/* Contenedor del Icono con efecto visual (sombra/brillo)*/}
                <div className="relative">
                  {/* El Icono en sí, estilizado en color rojo para connotación de peligro */}
                  <Icon className="w-10 h-10 text-red-400" />
                  {/* Sombra borrosa para un efecto de resplandor (blur-xl opacity-20) */}
                  <div className="absolute inset-0 bg-red-400 blur-xl opacity-20"></div>
                </div>
                <div className="flex-1">
                  {/* Título de la amenaza (ej: Malware, Phishing) */}
                  <h3 className="text-xl font-bold mb-2">{threat.title}</h3>
                </div>
              </div>
               {/* Descripción detallada de la amenaza */}
              <p className="text-slate-300 leading-relaxed mb-3">
                {threat.description}
              </p>
              {/* Sección de Ejemplos, separada por una línea divisoria */}
              <div className="pt-3 border-t border-cyan-500/20">
                {/* Muestra los ejemplos usando la etiqueta `code` para distinguirlos visualmente */}
                <span className="text-sm text-slate-400">Ejemplos: </span>
                <code className="text-sm">{threat.examples}</code>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AmenazasCOM; //Exporta