import Tarjeta from "./Tarjeta";


function Resultados({ resultado }) {
  return (
    <ul id="resultados">
      {resultado.map((user) => (
        <Tarjeta key={user.id} user={user} />
      ))}
    </ul>
  );
}

export default Resultados;
