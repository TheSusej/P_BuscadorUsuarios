import { useState } from 'react';
import CONFIG from './config/config';
import {mock1} from './constants/users';
import Header from './Header';
import Resultados from './Resultados';
import './App.css'

function App() {
  return (
    <div id="app">
      <Header />
      <h2 id="buscador">Buscador de usuarios</h2>

      <div id="controles">

        <input id="query" type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Texto a buscar"/>
        <div>
          <button id="botonsearch" onClick={handleBuscar}>Buscar</button>
          <button id="botonall" onClick={handleVerTodos}>Ver Todos</button>
        </div>
      </div>

      {error && <p id="error">{error}</p>}

      <Resultados resultado={resultado} />
    </div>
  );
}

export default App
