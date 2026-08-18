// componente 2 - variables simples mostradas en el jsx

const nombre = "Camila"
const edad = 20
const carrera = "Ingenieria en Sistemas"

export default function Segundo() {

  // esto es para probar que la variable si tiene el valor correcto
  console.log(nombre)

  return (
    <div>
      <h2>Datos del estudiante</h2>
      <p>Nombre: {nombre}</p>
      <p>Edad: {edad}</p>
      <p>Carrera: {carrera}</p>
    </div>
  )
}
