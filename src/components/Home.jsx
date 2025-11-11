import React, { useState, useEffect } from 'react';
// Importación de íconos de 'lucide-react' para representar visualmente los conceptos
import {
  Shield,
  Lock,
  Eye,
  AlertTriangle,
  Wifi,
  Database,
  Bug,
  Key,
} from 'lucide-react';
//Imporaciones de los disitintos componentes
import Titulo from './ComponentesHOME/Titulo';
import BloqueDEF from './ComponentesHOME/BloqueDEF';
import TriadaCIA from './ComponentesHOME/TriadaCIA';
import AmenazasCOM from './ComponentesHOME/AmenazasCOM';
import Import_Pract from './ComponentesHOME/Import_Pract';

const Home = () => { //Define componjente principal
  const [typedText, setTypedText] = useState(''); // // Estado que almacena el texto que se va mostrando gradualmente
  const fullText = 'La seguridad digital comienza con el conocimiento'; // Texto completo a mostrar en el efecto

  // Lógica del efecto de escritura (Typewriter effect)
  useEffect(() => {
    let index = 0; // Define un temporizador para agregar una letra cada 80 milisegundos
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        // Actualiza el estado para mostrar un substring creciente del texto completo
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        // Detiene el intervalo una vez que todo el texto ha sido mostrado
        clearInterval(timer);
      }
    }, 80);
     // Función de limpieza que se ejecuta cuando el componente se desmonta  (o el efecto se vuelve a ejecutar)
    return () => clearInterval(timer);
  }, []); // El array vacío ([]) asegura que el efecto se ejecute solo una vez 

  // Datos para las amenazas
  const threats = [
    {
      icon: Bug,
      title: 'Malware',
      description:
        'Software malicioso diseñado para dañar o acceder sin autorización a sistemas informáticos.',
      examples: 'Virus, troyanos, gusanos',
    },
    {
      icon: Wifi,
      title: 'Phishing',
      description:
        'Técnica de ingeniería social que busca obtener información confidencial haciéndose pasar por entidades legítimas.',
      examples: 'Correos falsos, sitios web fraudulentos',
    },
    {
      icon: Key,
      title: 'Robo de Identidades',
      description:
        'Obtención no autorizada de nombres de usuario y contraseñas para acceder a cuentas.',
      examples: 'Keyloggers, fuerza bruta',
    },
  ];

  // Datos para los principios (Tríada CIA)
  const principles = [
    {
      icon: Shield,
      title: 'Confidencialidad',
      description:
        'Garantiza que la información solo sea accesible para personas autorizadas.',
    },
    {
      icon: Database,
      title: 'Integridad',
      description:
        'Asegura que los datos no sean alterados o modificados sin autorización.',
    },
    {
      icon: Eye,
      title: 'Disponibilidad',
      description:
        'Garantiza que los sistemas y datos estén accesibles cuando se necesiten.',
    },
  ];

  return (
    // Contenedor principal de la página, con una clase para estilos
    <div className="page-container fade-in">
      <Titulo typedText={typedText} />  {/* Título principal, recibe el texto que se está escribiendo */}

      <BloqueDEF /> {/*Llama a BloqueDEF*/}

      <TriadaCIA principles={principles} /> {/* Llama a Tríada CIA, pasa los datos de los principios */}

      <AmenazasCOM threats={threats} /> {/* Llama a Amenazas Comunes, pasa los datos de las amenazas */}

      <Import_Pract /> {/* >Llama a Importancia y Prácticas */}

    </div>
  );
};

export default Home; //Exporta