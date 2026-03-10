export const API_URL = "https://3dc0c8454d680987.mokky.dev";

export const obtenerHabitaciones = async () => {
  const res = await fetch(`${API_URL}/habitaciones`);
  return await res.json();
};

export const obtenerReservas = async () => {
  const res = await fetch(`${API_URL}/reservas`);
  return await res.json();
};

export const crearReserva = async (reserva) => {
  const res = await fetch(`${API_URL}/reservas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(reserva)
  });

  return await res.json();
};

export const loginUsuario = async (email, password) => {
  const res = await fetch(`${API_URL}/usuarios`);
  const data = await res.json();

  return data.find(
    (u) => u.email === email && u.password === password
  );
};