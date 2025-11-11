import React from 'react';// Importa la librería principal de React

const Import_Pract = () => { // Definición del componente funcional 
  return (
    // Usa un fragmento de React para agrupar las tres secciones principales
    <>
      {/* Por qué es importante */}
      <div
        className="card max-w-4xl mx-auto mb-16" // Estilos base de tarjeta y centrado
        style={{
          // Fondo degradado para darle un aspecto visual destacado y premium
          background:
            'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
            // Borde sutil que coincide con los colores del degradado
          borderColor: 'rgba(6, 182, 212, 0.4)',
        }}
      > {/* Grid para dividir la información entre Organizaciones y Usuarios */}
        <h2 className="text-2xl mb-6 text-center">¿Por qué es importante?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Columna de Organizaciones */}
          <div>
            <h3 className="text-lg mb-3">🏢 Para las Organizaciones</h3>
            <ul className="space-y-2">
              <li> Protección de datos sensibles de clientes</li>
              <li> Continuidad del negocio</li>
              <li> Cumplimiento legal y regulatorio</li>
              <li> Reputación y confianza</li>
            </ul>
          </div>
          {/* Columna de Usuarios */}
          <div>
            <h3 className="text-lg mb-3">👤 Para los Usuarios</h3>
            <ul className="space-y-2">
              <li> Protección de información personal</li>
              <li> Seguridad financiera</li>
              <li> Privacidad en línea</li>
              <li> Prevención de robo de identidad</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Buenas Prácticas */}
      <div
        className="card max-w-4xl mx-auto" // Estilos base de tarjeta y centrado
        // Borde izquierdo para destacar el bloque como un set de reglas/guías
        style={{ borderLeft: '4px solid #22d3ee' }}
      >
        <h2 className="text-2xl mb-6">🛡️ Buenas Prácticas Básicas</h2>
        {/* Grid para dividir las acciones en Positivas y Negativas*/}
        <div className="grid md:grid-cols-2 gap-6">
          <div> {/* Columna de Cosas que SÍ hacer */}
            <h3 className="text-lg mb-3 text-green-400">✓ Hacer</h3>
            <ul className="space-y-2">
              <li> Usar contraseñas fuertes y únicas</li>
              <li> Activar autenticación de dos factores</li>
              <li> Mantener software actualizado</li>
              <li> Realizar copias de seguridad regulares</li>
              <li> Verificar la legitimidad de correos</li>
            </ul>
          </div>
          <div>{/* Columna de Cosas que NO hacer */}
            <h3 className="text-lg mb-3 text-red-400">✗ Evitar</h3>
            <ul className="space-y-2">
              <li> Reutilizar contraseñas</li>
              <li> Hacer clic en enlaces sospechosos</li>
              <li> Conectarse a WiFi público sin VPN</li>
              <li> Compartir información sensible</li>
              <li> Ignorar actualizaciones de seguridad</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Dato Curioso */}
      <div className="alert alert-info max-w-4xl mx-auto mt-10">
        <p className="text-lg">
          💡 <strong>Dato curioso:</strong> Sabia que en el 2024, Pepco Group
          perdio 15.5 millones de euros por un ataque de phishing dirigido a su
          filial de Hungría.
        </p>
      </div>
    </>
  );
};

export default Import_Pract;//Exporta
