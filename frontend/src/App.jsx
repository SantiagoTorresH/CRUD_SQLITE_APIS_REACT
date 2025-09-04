import { useEffect, useState } from "react";
import ClienteForm from "./components/ClienteForm";
import ClienteList from "./components/ClienteList";
import './App.css'

function App() {
  const [clientes, setClientes] = useState([]);
  const [editando, setEditando] = useState(null);

 const obtenerClientes = async () => {
    const res = await fetch("http://127.0.0.1:8000/clientes");
    const data = await res.json();
    setClientes(data);
  };

  useEffect(() => {
    obtenerClientes();
  }, []);

  return (
    <div className="max-w-lg mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Gestión de Clientes</h1>
      <ClienteForm
        setClientes={setClientes}
        editando={editando}
        setEditando={setEditando}
      />
      <ClienteList
        clientes={clientes}
        setClientes={setClientes}
        setEditando={setEditando}
      />
    </div>
  );
}
export default App;
