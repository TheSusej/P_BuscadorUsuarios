function Tarjeta({ user }) {
  return (
    <li className="tarjeta">
      <p>Nombre: <b>{user.firstName}</b> {user.lastName}</p>
      <p>Email: {user.email}</p>
      <img src={user.image} alt={`Avatar de ${user.firstName}`} />
    </li>
  );
}

export default Tarjeta;
