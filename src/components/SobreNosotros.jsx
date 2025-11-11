import React from 'react'; // Importa la librería principal de React
//Importa distintos componentes
import NuestroEqui from './ComponentesINFO/NuestroEqui';
import SobrNos from './ComponentesINFO/SobrNos';
import MasInfo from './ComponentesINFO/MasInfo';

const SobreNosotros = () => { //Define componente principal
  return (
    <div className="page-container">
      <SobrNos /> {/* Llama a SobreNos*/}
      <NuestroEqui /> {/* Llama a NustroEqui */}
      <MasInfo /> {/* Llma a MasInfo*/}
    </div>
  );
};


export default SobreNosotros; //Exporta
