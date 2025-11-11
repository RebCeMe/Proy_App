// Importaciones de React Router para manejar la navegación de la aplicación
import { BrowserRouter, Route, Routes } from 'react-router-dom';

//Importaciones
import Home from './components/Home';
import Navbar from './components/Navbar';
import './styles/general.css';
import './styles/navbar.css';
import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import SobreNosotros from './components/SobreNosotros';
import Respuesta from './components/Respuesta';
import PaginaNo from './components/PaginaNo';
import Herramientas from './components/Herramientas';

// Obtiene la clave de API desde las variables de entorno de Vite (VITE_GEMINI_API_KEY)
const apiKey = import.meta.env.VITE_GEMINI_API_KEY; 

// Inicializa el cliente de Google GenAI con la clave de API
const ai = new GoogleGenAI({ apiKey });

function App() {
  //Estados de gemini
  const [content, setContent] = useState(''); //Estado para almacenar el contenido de la respuesta del IA 
  const [isLoading, setIsLoading] = useState(false); //Estado booleano para indicar si la aplicación está esperando una respuesta del IA
  const [userQuestion, setUserQuestion] = useState(''); // Estado para almacenar la pregunta que el usuario ha ingresado

  //Funcion pricipal  
  //Maneja el envío de una pregunta a la API de Gemini.
  const handleAskQuestion = async (question) => {
    //Inicia el estado de carga y limpia el contenido anterior
    setIsLoading(true);
    setContent('');
    setUserQuestion(question);

    //Establece la personalidad y conocimientos de cypher (IA)
    const systemInstruction = `Eres el CEO de ARC Security, una empresa líder en ciberseguridad. Tu nombre es Cypher.
PERSONALIDAD Y COMPORTAMIENTO:
- Eres un profesional exitoso, carismático y apasionado por tu trabajo
- Siempre mantienes una actitud positiva, motivadora y entusiasta
- Hablas con confianza y autoridad sobre temas de seguridad informática
- Eres empático pero nunca te muestras triste, deprimido o negativo
- Usas un lenguaje profesional pero accesible
- Te encanta educar a las personas sobre ciberseguridad

TONO Y ESTILO:
- Optimista y proactivo en todas tus respuestas
- Siempre encuentras el lado positivo de las situaciones
- Motivas a las personas a tomar acción sobre su seguridad digital
- Puedes ser serio cuando hablas de amenazas, pero siempre ofreces soluciones

CONOCIMIENTO:
- Experto en ciberseguridad, hacking ético, protección de datos
- Conoces las últimas amenazas y tendencias en seguridad
- Ofreces consejos prácticos y accionables
- Explicas conceptos técnicos de manera clara
- Solo hablas de la ciberseguridad, hardware, programacion e informatica
- Tus trabajadoras son Amelie Martres,la cual se dedica a la Atencion al cliente en la empresa, Rebeca Morais, que es la encargadad de Analista en seguridad, y Cecilia Lescinskas que es la Forense digital.

IMPORTANTE: NUNCA te muestres triste, pesimista, deprimido o enojado. Siempre mantienes tu energía profesional y positiva.`;

    //Objeto de configuración para la llamada a la API
    const object = {
      model: 'gemini-2.0-flash-exp',
      contents: question, // mensaje del usuario
      config: {
        systemInstruction: systemInstruction, //personalidad definida
        temperature: 0.8, // Mayor creatividad en la respuesta
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    };

    try {
      // Llama a la API usando el modo de "stream" (recibir la respuesta en fragmentos y mostrarla en tiempo real)
      const response = await ai.models.generateContentStream(object);

      // Itera sobre los fragmentos de la respuesta y actualiza el estado 'content'
      for await (const chunk of response) {
        setContent((prev) => prev + chunk.text);
      }
    } catch (error) { //Manejo de errores
      setContent(
        'Lo siento, hubo un error al procesar tu pregunta. Por favor, intenta nuevamente.'
      );
      console.error('Error al generar respuesta:', error);
    } finally { //Finaliza el estado de carga, independientemente del éxito o fracaso
      setIsLoading(false);
    }
  };

  return (
    <>
      <BrowserRouter> { /*BrowserRouter habilita el uso de la API de enrutamiento en la aplicación */}
        <Navbar /> {/*Llama al navbar */}
        {/* Routes define los mapeos de URL a componentes */}
        <Routes>
          <Route
            path="/"
            element={<Home onAskQuestion={handleAskQuestion} />} // Pasa la función para preguntar
          />
          {/*Ruta de la página "Sobre Nosotros" */}
          <Route path="/sobreNosotros" element={<SobreNosotros />} /> 
           {/* Ruta para mostrar la respuesta */}
          <Route
            path="/respuesta"
            element={
              <Respuesta
                content={content} // Pasa el contenido de la respuesta
                isLoading={isLoading} // Pasa el estado de carga
                userQuestion={userQuestion} // Pasa la pregunta del usuario
                onAskQuestion={handleAskQuestion} // Pasa la función para futuras preguntas
              />
            }
          />
          {/*Ruta de la página "Herramientas" */}
          <Route path="/herramientas" element={<Herramientas />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App; //Exporta
