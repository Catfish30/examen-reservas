import { Link } from "react-router-dom";

const Inicio = () => {

  return (

    <div className="flex flex-col items-center justify-center h-[80vh] text-center">

      <h1 className="text-5xl font-bold mb-4">

        Sistema de Reservas de Hotel

      </h1>

      <p className="text-gray-600 mb-6">

        Reserva habitaciones de manera rápida y sencilla

      </p>

      <Link
        to="/dashboard"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >

        Ver Habitaciones

      </Link>

    </div>

  );

};

export default Inicio;