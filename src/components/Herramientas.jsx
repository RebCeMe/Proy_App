import React from 'react';

import TituloHerra from './ComponentesHERR/TituloHerra';
import Principales from './ComponentesHERR/Principales';
import Comandos from './ComponentesHERR/Comandos';

const Herramientas = () => {
  return (
    <div className="page-container">
      <div className="fade-in">
        <TituloHerra />
        <Principales />
        <Comandos />
      </div>
    </div>
  );
};

export default Herramientas;
