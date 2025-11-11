import React from 'react';//Importa libreria de react

// Recibe 'typedText' como prop, que es el texto que se genera progresivamente 
// mediante el efecto de máquina de escribir
const Titulo = ({ typedText }) => { // Definición del componente funcional
  return (
    // Contenedor principal, centrado y con margen inferior grande
    <div className="text-center mb-16">
      {/* Badge / Etiqueta superior */}
      <div className="badge mb-6">
        {/* Indicador de "en vivo" o activo: un círculo cian que pulsa */}
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
        ARC
      </div>

        {/* Título principal de la página (estático) */}
      <h1 className="text-5xl md:text-6xl font-bold mb-6">
        ¿Qué es la Ciberseguridad?
      </h1>

      {/* Contenedor del efecto de escritura */}
      <div className="h-12 mb-8">
        <p
          className="text-xl md:text-2xl text-slate-300"
           // Se usa una fuente monoespaciada (Courier Prime) para un look de terminal/código
          style={{ fontFamily: 'Courier Prime, monospace' }}
        >
          {/* El texto que se va mostrando letra por letra */}
          {typedText}
          <span className="inline-block w-0.5 h-6 bg-cyan-400 ml-1 animate-pulse"></span>
        </p>
      </div>
    </div>
  );
};

export default Titulo;//Exporta

