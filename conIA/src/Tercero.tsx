import { bancos } from './assets/bancos'

// componente 3 - muestra la lista de bancos con un map

// funcion para buscar un banco por su nombre usando find
function getBancoByName(name) {
  return bancos.find((banco) => banco.name === name)
}

export default function Tercero() {

  // pruebo la funcion de buscar banco
  console.log(getBancoByName("BBVA"))

  return (
    <div>
      <h2>Lista de Bancos</h2>
      <ul>
        {bancos.map((banco) => (
          <li key={banco.id}>
            {banco.name}
          </li>
        ))}
      </ul>
    </div>
  )
}
