import { useState } from "react"
import useAuthStore from "../store/authStore"
import { API_URL } from "../services/api"
import Swal from "sweetalert2"

function ReservaForm({ habitacion }) {

  const usuario = useAuthStore((state) => state.usuario)

  const [fechaEntrada, setEntrada] = useState("")
  const [fechaSalida, setSalida] = useState("")

  const reservar = async () => {

    if (!fechaEntrada || !fechaSalida) {
      Swal.fire({
        icon: "warning",
        title: "Fechas requeridas",
        text: "Debes seleccionar fecha de entrada y salida"
      })
      return
    }

    const res = await fetch(
      `${API_URL}/reservas?habitacionId=${habitacion.id}`
    )

    const reservas = await res.json()

    const conflicto = reservas.some(r => {

      const inicio = new Date(r.fechaEntrada)
      const fin = new Date(r.fechaSalida)

      const nuevaInicio = new Date(fechaEntrada)
      const nuevaFin = new Date(fechaSalida)

      return (
        nuevaInicio <= fin &&
        nuevaFin >= inicio
      )
    })

    if (conflicto) {
      Swal.fire({
        icon: "error",
        title: "Habitación no disponible",
        text: "La habitación ya está reservada en esas fechas"
      })
      return
    }

    await fetch(`${API_URL}/reservas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usuarioId: usuario.id,
        habitacionId: habitacion.id,
        fechaEntrada,
        fechaSalida
      })
    })

    Swal.fire({
      icon: "success",
      title: "Reserva confirmada",
      text: "Tu reserva se creó correctamente",
      timer: 1500,
      showConfirmButton: false
    })

    setEntrada("")
    setSalida("")
  }

  return (

    <div className="mt-3 flex flex-col gap-2">

      <input
        type="date"
        value={fechaEntrada}
        onChange={(e) => setEntrada(e.target.value)}
        className="border p-2 rounded"
      />

      <input
        type="date"
        value={fechaSalida}
        onChange={(e) => setSalida(e.target.value)}
        className="border p-2 rounded"
      />

      <button
        onClick={reservar}
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Confirmar Reserva
      </button>

    </div>
  )
}

export default ReservaForm