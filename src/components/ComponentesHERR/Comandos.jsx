import React, { useState } from 'react'; //Importa libreria de react
import { Copy, Check } from 'lucide-react'; // Importa los íconos Copy (copiar) y Check (verificar) de Lucide

const Comandos = () => { //Define componente principal
   // Estado para rastrear el ID del comando que ha sido copiado recientemente. Se usa para mostrar temporalmente el ícono "Copiado!" (Check).
  const [copiedCode, setCopiedCode] = useState(null);

  //Funcionalidad de Copiado
  //Copia el texto del comando al portapapeles y actualiza el estado 'copiedCode'
  //{string} code - El texto del comando a copiar.
  //{number} id - El ID único del comando.
  const copyToClipboard = (code, id) => {
    // Usa la API del navegador para escribir el texto
    navigator.clipboard.writeText(code);
    setCopiedCode(id); // Establece el ID del comando copiado
    // Configura un temporizador para revertir el estado 'copiedCode' a null después de 2 segundos,
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const comandosBasicos = [ // Array de objetos que contiene la información para la lista de comandos.
    {
      id: 19,
      titulo: 'Ver conexiones de red activas',
      comando: 'netstat -tuln',
      explicacion: 'Muestra todos los puertos TCP/UDP en escucha',
    },
    {
      id: 20,
      titulo: 'Ver procesos en ejecución',
      comando: 'ps aux | grep <proceso>',
      explicacion: 'Lista procesos y permite buscar uno específico',
    },
    {
      id: 21,
      titulo: 'Ver últimos logs del sistema',
      comando: 'tail -f /var/log/syslog',
      explicacion: 'Monitorea en tiempo real los logs del sistema',
    },
    {
      id: 22,
      titulo: 'Verificar integridad de archivos',
      comando: 'sha256sum archivo.txt',
      explicacion:
        'Genera un hash SHA256 del archivo para verificar su integridad',
    },
    {
      id: 23,
      titulo: 'Ver intentos de login fallidos',
      comando: 'sudo grep "Failed password" /var/log/auth.log',
      explicacion: 'Busca intentos de autenticación fallidos en los logs',
    },
    {
      id: 24,
      titulo: 'Actualizar sistema',
      comando: 'sudo apt update && sudo apt upgrade -y',
      explicacion: 'Actualiza todos los paquetes del sistema (Debian/Ubuntu)',
    },
  ];

  return (
    <div style={{ marginTop: '4rem' }}>
      {/* Títulos y descripción usando clases de Tailwind CSS*/}
      <h2 className="text-center text-3xl mb-4">
        Comandos Básicos de Linux para Seguridad
      </h2>
      <p className="text-center text-slate-400 mb-10 max-w-3xl mx-auto">
        Comandos esenciales que debes de conocer
      </p>

      <div className="card">
        <div
          style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
        > 
          {comandosBasicos.map((cmd) => ( //Mapeo de la lista de comandos para renderizar cada elemento 
            <div
              key={cmd.id}
              // Estilos en línea para el contenedor de cada comando (fondo oscuro y borde)
              style={{
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid rgba(6, 182, 212, 0.2)',
                borderRadius: '8px',
                padding: '1rem',
              }}
            >{/* Contenedor del Título y Botón de Copiar */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                }}
              >{/* Título del comando */}
                <strong style={{ color: '#22d3ee', fontSize: '0.95rem' }}>
                  {cmd.titulo}
                </strong>
                <button  //Botón de Copiar 
                  onClick={() => copyToClipboard(cmd.comando, cmd.id)}
                  style={{ // Estilos del botón
                    background: 'transparent',
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: '6px',
                    padding: '0.5rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#06b6d4',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      'rgba(6, 182, 212, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >{/* Lógica condicional para mostrar el estado de copiado */}
                  {copiedCode === cmd.id ? (// Muestra "Copiado!" si el ID coincide con el estado
                    <>
                      <Check size={16} />
                      <span style={{ fontSize: '0.85rem' }}>Copiado!</span>
                    </>
                  ) : (
                    <>  {/* Muestra "Copiar" y el ícono si no se ha copiado o ya pasó el tiempo*/}
                      <Copy size={16} />
                      <span style={{ fontSize: '0.85rem' }}>Copiar</span>
                    </>
                  )}
                </button>
              </div>
              
              {/* Bloque de Código (el comando en sí) */}
              <code 
                style={{
                  display: 'block',
                  background: '#0f172a', // Color de fondo del bloque de código
                  padding: '0.75rem',
                  borderRadius: '6px',
                  fontFamily: 'Courier Prime, monospace',
                  fontSize: '0.95rem',
                  color: '#22d3ee', // Color del texto del comando
                  marginBottom: '0.5rem',
                  overflowX: 'auto', // Permite scroll horizontal si el comando es largo
                }}
              >
                $ {cmd.comando}
              </code>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.9rem',
                  color: '#94a3b8',
                  fontStyle: 'italic',
                }}
              >
                💡 {cmd.explicacion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Comandos; //Exporta