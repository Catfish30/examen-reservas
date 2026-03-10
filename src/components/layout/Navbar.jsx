import { Link, useNavigate } from "react-router-dom"
import useAuthStore from "../../store/authStore"

function Navbar() {

  const usuario = useAuthStore((state) => state.usuario)
  const logout = useAuthStore((state) => state.logout)

  const navigate = useNavigate()

  const salir = () => {
    logout()
    navigate("/")
  }

  return (
    <nav className="bg-slate-800 text-white p-4 flex justify-between">

      <div className="flex gap-4">

        <Link to="/">Inicio</Link>

        {usuario && <Link to="/dashboard">Habitaciones</Link>}

        {usuario && <Link to="/historial">Historial</Link>}

        {usuario?.rol === "admin" && (
          <Link to="/panel-admin">Panel Admin</Link>
        )}

      </div>

      <div className="flex gap-3 items-center">

        {!usuario && (
          <Link to="/login">Login</Link>
        )}

        {usuario && (
          <>
            <span>{usuario.nombre}</span>

            <button
              onClick={salir}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Salir
            </button>
          </>
        )}

      </div>

    </nav>
  )
}

export default Navbar