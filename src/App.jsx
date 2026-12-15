import { useState } from 'react';
import CONFIG from './config/config';
import {mock1} from './constants/users';
import Header from './Header';
import Resultados from './Resultados';
import './App.css'

function App() {
  const [resultado, setResultado] = useState(mock1.users); 
  const [query, setQuery] = useState('');
  const [error, setError] = useState(null);                

  async function cargar(url) {
    setError(null);
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (response.status === 200) {
        setResultado(data.users);
      } else {
        setError(`El servidor ha respondido con un error (${response.status}).`);
      }
    } catch (err) {
      setError(`No se han podido cargar los usuarios: ${err.message}`);
    }
  }

  function handleVerTodos() {
    if (CONFIG.use_server) {
      cargar(`${CONFIG.server_url}?limit=${CONFIG.num_items}`);
    } else {
      setResultado(mock1.users);
    }
  }

  function handleBuscar() {
    const texto = query.trim();
    if (CONFIG.use_server) {
      cargar(`${CONFIG.server_url}/search?q=${encodeURIComponent(texto)}`);
    } else {
      setResultado(
        mock1.users.filter((u) =>
          `${u.firstName} ${u.lastName}`.toLowerCase().includes(texto.toLowerCase())
        )
      );
    }
  }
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
