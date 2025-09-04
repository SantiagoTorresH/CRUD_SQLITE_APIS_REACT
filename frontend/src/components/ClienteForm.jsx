import { useState } from "react";

export default function ClienteForm({ setClientes }) {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");

//   React envía un POST al backend.

// FastAPI recibe la petición en /clientes, la procesa y guarda en SQLite.

// FastAPI responde con un JSON ({ id: 1, nombre: "Juan", edad: 25 }).

// React recibe el JSON y lo muestra en la interfaz. 🎉



// Middleware CORS = puente que permite que React pueda pedir datos a FastAPI.

// Fetch/Axios en React = el mecanismo que realmente manda las peticiones al backend.

// FastAPI = responde con JSON.

// SQLite = guarda los datos que viajan entre frontend y backend.

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://127.0.0.1:8000/clientes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, edad: parseInt(edad) })
    });
    const nuevo = await res.json();
    setClientes(prev => [...prev, nuevo]);
    setNombre("");
    setEdad("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="border p-2 rounded w-1/2"
        required
      />
      <input
        type="number"
        placeholder="Edad"
        value={edad}
        onChange={(e) => setEdad(e.target.value)}
        className="border p-2 rounded w-1/4"
        required
      />
      <div       className='flex flex-col gap-4 '>
        <button type="submit" className="bg-neutral-600 hover:bg-lime-400 hover:text-stone-950 px-4 py-2 rounded" >
        Agregar
        </button>


      </div>

    </form>
  );
}
