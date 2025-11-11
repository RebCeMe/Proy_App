import React from 'react'; //Importa librerio de react
import { Shield, Users, Lock } from 'lucide-react'; //Importa iconos de lucide

const NuestroEqui = () => { // Definición del componente funcional
  const miembros = [ // Array de objetos
    {
      nombre: 'Amelie Martres',
      rol: 'Atención al cliente',
      descripcion:
        'Escucha atentamente los problemas y los comunica al grupo para solucionarlo lo antes posible',
      especialidad: 'Escuchar y analizar el problema.',
    },
    {
      nombre: 'Rebeca Morais',
      rol: 'Analista de seguridad',
      descripcion: 'Interpreta datos, es responsable y atenta a los detalles',
      especialidad:
        'Monitorea sistemas, responde a incidentes y realiza evaluaciones de vulnerabilidad.',
    },
    {
      nombre: 'Cecilia Lescinskas',
      rol: 'Forense digital',
      descripcion:
        'Habilidades técnicas y analíticas, ética profesional, y habilidad de comunicación',
      especialidad:
        'Investigar ataques para recopilar evidencia y reconstruir lo sucedido',
    },
  ];

  return (// Contenedor principal del equipo
    <div>
      {/* Título de la sección */}
      <h2 style={{ marginTop: '3rem', marginBottom: '2rem' }}>
        Nuestro Equipo
      </h2>

      {/* Contenedor de la cuadrícula responsiva */}
      <div
        style={{
          display: 'grid', // Cuadrícula que se adapta automáticamente, asegurando columnas de al menos 300px
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
        }}
      > {/* Mapea la lista de miembros para crear una tarjeta por cada uno */}
        {miembros.map((miembro, index) => (
          <div key={index} className="card" style={{ marginBottom: 0 }}>  {/* Círculo decorativo con la inicial del nombre */}
            <div
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background:
                  'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)', // Degradado cian/azul
                margin: '0 auto 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                fontWeight: 'bold',
                color: 'white',
              }}
            > {/* Muestra la primera letra del nombre */}
              {miembro.nombre === 'Agregar info'
                ? '?'
                : miembro.nombre.charAt(0)}
            </div>

           {/* Nombre y Rol */}
            <h3 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
              {miembro.nombre}
            </h3>

             {/* Etiqueta de Rol (Badge) */}
            <div
              className="badge"
              style={{ margin: '0 auto 1rem', justifyContent: 'center' }}
            >
              {miembro.rol}
            </div>

           {/* Descripción general */}
            <p
              style={{
                textAlign: 'center',
                marginBottom: '1rem',
                fontSize: '0.95rem',
              }}
            >
              {miembro.descripcion}
            </p>

           {/* Bloque de Especialidad (Destacado como alerta informativa) */}
            <div className="alert alert-info" style={{ marginBottom: 0 }}>
              <strong style={{ color: '#22d3ee' }}>Especialidad:</strong>
              <br />
              {miembro.especialidad}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NuestroEqui; //Exporta