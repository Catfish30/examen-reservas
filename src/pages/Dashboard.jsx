import { useEffect, useState } from "react"
import { API_URL } from "../services/api"
import HabitacionCard from "../components/HabitacionCard"

function Dashboard() {

  const [habitaciones, setHabitaciones] = useState([])

  useEffect(() => {

    fetch(`${API_URL}/habitaciones`)
      .then(res => res.json())
      .then(data => setHabitaciones(data))

  }, [])

  return (

    <div className="p-10">

      <h1 className="text-2xl mb-6">
        Habitaciones Disponibles
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {habitaciones.map((h) => (
          <HabitacionCard
            key={h.id}
            habitacion={h}
          />
        ))}

      </div>

    </div>

  )
}

export default Dashboard