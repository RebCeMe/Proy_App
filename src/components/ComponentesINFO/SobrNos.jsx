import React from 'react'; //Importa libreria de react
import { Shield, Users, Lock } from 'lucide-react'; //Importa iconos de lucide

const SobrNos = () => { // Definición del componente funcional
  return (
    <div className="fade-in">
      <h1>Sobre Nosotros</h1>
      <div className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}
        >
          <Shield size={48} color="#06b6d4" />
          <h2 style={{ margin: 0 }}>Grupo ARC</h2>
        </div> {/* Párrafo de presentación */}
        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
          Somos un grupo de estudiantes que buscan combatir las amenazas del
          internet dedicados a promover las buenas prácticas de seguridad
          informática y concientizar sobre los riesgos digitales en nuestra
          comunidad.
        </p>
        {/* Contenedor para la Misión y Orígenes (diseño responsivo de 2 columnas) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginTop: '2rem',
          }}
        >{/* Bloque de Nuestra Misión */}
          <div className="alert alert-info">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.5rem',
              }}
            >
              <Lock size={24} />
              <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
                Nuestra Misión
              </h3>
            </div>
            <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
              Proteger a los usuarios de todas las edades sobre amenazas
              cibernéticas y que mejoren su seguridad digital.
            </p>
          </div>

          {/* Bloque de ¿Cómo empezamos? (Orígenes) */}
          <div className="alert alert-info">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.5rem',
              }}
            >
              <Users size={24} />
              <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
                ¿Cómo empezamos?
              </h3>
            </div>
            <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
              Comenzamos estudiando en ITFA, gracias a nuestras materias
              entendimos la importancia de la ciberseguridad, llegando a
              nuestro intento de comunicárselos a todos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SobrNos; //Exporta