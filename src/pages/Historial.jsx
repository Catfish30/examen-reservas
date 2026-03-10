import { useEffect, useState } from "react"
import useAuthStore from "../store/authStore"
import { API_URL } from "../services/api"

function Historial() {

  const usuario = useAuthStore((state) => state.usuario)

  const [reservas, setReservas] = useState([])

  useEffect(() => {

    fetch(`${API_URL}/reservas?usuarioId=${usuario.id}`)
      .then(res => res.json())
      .then(data => setReservas(data))

  }, [])

  return (

    <div className="p-10">

      <h1 className="text-2xl mb-5">
        Mis Reservas
      </h1>

      {reservas.map((r) => (

        <div key={r.id} className="border p-4 mb-3">

          Habitación: {r.habitacionId}

          <br />

          Entrada: {r.fechaEntrada}

          <br />

          Salida: {r.fechaSalida}

        </div>

      ))}

    </div>
  )
}

export default Historial