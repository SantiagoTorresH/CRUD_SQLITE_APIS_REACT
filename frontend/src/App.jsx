import { useEffect, useState } from "react";
import ClienteForm from "./components/ClienteForm";
import ClienteList from "./components/ClienteList";
import './App.css'

function App() {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/clientes")
      .then(res => res.json())
      .then(data => setClientes(data));
  }, []);

  return (
    
    <div>
      <div className="bg-stone-950 p-6 max-w-2x1 mx-auto">
        <h1 className="text-2xl font-bold mb-4 bg-zinc-800 text-white rounded-lg ">Gestión de Clientes</h1>
        <ClienteForm setClientes={setClientes} />
        <ClienteList clientes={clientes} setClientes={setClientes} />
      </div>   
    </div>


  );

}
export default App;
