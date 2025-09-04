import { useState, useEffect } from "react";

export default function ClienteForm({ setClientes, editando, setEditando  }) {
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

  // Cuando cambie "editando", carga sus datos en el form
    useEffect(() => {
    if (editando) {
        setNombre(editando.nombre);
        setEdad(editando.edad);
    }
    }, [editando]);

    const agregarCliente = async (e) => {
    e.preventDefault();
    const res = await fetch("http://127.0.0.1:8000/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, edad: parseInt(edad) }),
    });
    const nuevo = await res.json();
    setClientes((prev) => [...prev, nuevo]);
    setNombre("");
    setEdad("");
    };

    const actualizarCliente = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://127.0.0.1:8000/clientes/${editando.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, edad: parseInt(edad) }),
    });
    const actualizado = await res.json();

    // Reemplazar en la lista el cliente actualizado
    setClientes((prev) =>
        prev.map((c) => (c.id === actualizado.id ? actualizado : c))
    );

    setEditando(null);
    setNombre("");
    setEdad("");
    };




    return (
    <form
        onSubmit={editando ? actualizarCliente : agregarCliente}
        className="mb-4 flex gap-2"
    >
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
        <button
        type="submit"
        className={`px-4 py-2 rounded text-white ${
            editando
            ? "bg-yellow-500 hover:bg-yellow-600"
            : "bg-green-500 hover:bg-green-600"
        }`}
        >
        {editando ? "Actualizar" : "Agregar"}
        </button>

        {editando && (
        <button
            type="button"
            onClick={() => {
            setEditando(null);
            setNombre("");
            setEdad("");
            }}
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
        >
            Cancelar
        </button>
        )}
</form>





    );
}
