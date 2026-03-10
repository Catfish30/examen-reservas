import { useEffect, useState } from "react"
import { API_URL } from "../services/api"

function PanelAdmin() {

  const [reservas, setReservas] = useState([])

  useEffect(() => {

    fetch(`${API_URL}/reservas`)
      .then(res => res.json())
      .then(data => setReservas(data))

  }, [])

  return (

    <div className="p-10 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-8">
        Panel Administrador
      </h1>

      <div className="bg-white shadow rounded-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Usuario</th>
              <th className="p-3 text-left">Habitación</th>
              <th className="p-3 text-left">Entrada</th>
              <th className="p-3 text-left">Salida</th>

            </tr>

          </thead>

          <tbody>

            {reservas.map((r) => (

              <tr
                key={r.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-3">{r.id}</td>
                <td className="p-3">{r.usuarioId}</td>
                <td className="p-3">{r.habitacionId}</td>
                <td className="p-3">{r.fechaEntrada}</td>
                <td className="p-3">{r.fechaSalida}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default PanelAdmin