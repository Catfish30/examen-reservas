import { useState } from "react"
import ReservaForm from "./ReservaForm"

function HabitacionCard({ habitacion }) {

  const [mostrar, setMostrar] = useState(false)

  return (

    <div className="border rounded shadow">

      <img
        src={habitacion.imagen}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">

        <h2 className="font-bold">
          {habitacion.nombre}
        </h2>

        <p>
          Precio: ${habitacion.precio}
        </p>

        <button
          className="bg-green-500 text-white px-3 py-1 mt-3"
          onClick={() => setMostrar(true)}
        >
          Reservar
        </button>

        {mostrar && (
          <ReservaForm habitacion={habitacion} />
        )}

      </div>

    </div>
  )
}

export default HabitacionCard