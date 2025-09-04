export default function ClienteList({ clientes, setClientes }) {
  const eliminarCliente = async (id) => {
    await fetch(`http://127.0.0.1:8000/clientes/${id}`, {
      method: "DELETE",
    });
    setClientes(clientes.filter(c => c.id !== id));
  };

  return (
    <ul className="space-y-2">
      {clientes.map(c => (
        <li key={c.id} className="flex justify-between items-center border p-2 rounded">
          <span>{c.nombre} - {c.edad} años</span>
          <button
            onClick={() => eliminarCliente(c.id)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
}
