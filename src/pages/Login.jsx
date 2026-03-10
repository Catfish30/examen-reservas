import { useState } from "react"
import { useNavigate } from "react-router-dom"
import useAuthStore from "../store/authStore"
import { API_URL } from "../services/api"
import Swal from "sweetalert2"
function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const loginStore = useAuthStore((state) => state.login)
  const navigate = useNavigate()

  const handleLogin = async (e) => {

    e.preventDefault()

    const res = await fetch(`${API_URL}/usuarios`)
    const usuarios = await res.json()

    const usuario = usuarios.find(
      (u) => u.email === email && u.password === password
    )

    if (!usuario) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Credenciales incorrectas"
        })
        return
    }

    loginStore(usuario)
    Swal.fire({
    icon: "success",
    title: "Bienvenido",
    timer: 1200,
    showConfirmButton: false
    })

    navigate("/")
  }

  return (

    <div className="flex items-center justify-center min-h-screen">

      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-3 w-80 border p-6 rounded shadow"
      >

        <h1 className="text-2xl text-center mb-2">Login</h1>

        <input
          placeholder="Email"
          className="border p-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-blue-500 text-white p-2 rounded">
          Ingresar
        </button>

      </form>

    </div>
  )
}

export default Login