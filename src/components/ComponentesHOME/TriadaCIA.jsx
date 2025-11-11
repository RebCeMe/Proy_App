import React from 'react'; //Importa libreria de react
// Recibe 'principles' (un array de objetos con los principios: CIA)
const TriadaCIA = ({ principles }) => {// Definición del componente funcional TriadaCIA
  return (
    // Contenedor principal de la sección, con margen inferior
    <div className="mb-16">
      {/* Título principal de la sección */}
      <h2 className="text-center text-3xl mb-4">
        Principios Fundamentales: Tríada CIA
      </h2>
      {/* Descripción introductoria */}
      <p className="text-center text-slate-400 mb-10 max-w-3xl mx-auto">
        Los tres pilares sobre los que se construye toda estrategia de
        ciberseguridad
      </p>

       {/* Grid responsivo: muestra las tarjetas en tres columnas en escritorio (md:grid-cols-3) */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* Mapea el array de principios para renderizar una tarjeta por cada uno */}
        {principles.map((principle, index) => {
          const Icon = principle.icon;
          return (
            <div
              key={index} // Clave única para la lista
              className="card text-center" // Clases de estilo para la tarjeta, centrado de texto
              // Aplica un retraso incremental para un efecto de animación
              style={{ animationDelay: `${index * 0.1}s` }}
            >{/* Contenedor del Icono con efecto visual (sombra/brillo) */}
              <div className="relative inline-block mb-4">
                <Icon className="w-16 h-16 text-cyan-400 mx-auto" />
                <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-20"></div>
              </div>
               {/* Título del principio (ej: Confidencialidad) */}
              <h3 className="text-xl font-bold mb-3">{principle.title}</h3>
              {/* Descripción del principio */}
              <p className="text-slate-300 leading-relaxed">
                {principle.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TriadaCIA;//Exporta