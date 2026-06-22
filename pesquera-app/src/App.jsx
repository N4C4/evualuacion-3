import { useState, useEffect } from 'react';
import { ListaDesembarques } from './components/ListaDesembarques';
import { sanitizeInput } from './utils/sanitize';

function App() {
  const [desembarques, setDesembarques] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtroTexto, setFiltroTexto] = useState("");
  
  // R4: Persistencia con Local Storage
  const [prioritarios, setPrioritarios] = useState(() => {
    const guardados = localStorage.getItem('prioritarios');
    return guardados ? JSON.parse(guardados) : [];
  });

  // R3: Consumo de la API usando async/await
  useEffect(() => {
    const fetchDesembarques = async () => {
      try {
        setLoading(true);
        // R6: Uso de variable de entorno para la URL
        const apiUrl = import.meta.env.VITE_API_URL;
        
        if (!apiUrl) throw new Error("La URL de la API no está definida.");

        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`Error en el servidor: ${response.status}`);
        }
        
        const data = await response.json();
        setDesembarques(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDesembarques();
  }, []);

  // Sincronizar estado de prioritarios con localStorage cada vez que cambia
  useEffect(() => {
    localStorage.setItem('prioritarios', JSON.stringify(prioritarios));
  }, [prioritarios]);

  const togglePrioridad = (id) => {
    setPrioritarios((prev) => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleFiltroChange = (e) => {
    // R5: Saneamiento de entrada del usuario
    const entradaSegura = sanitizeInput(e.target.value);
    setFiltroTexto(entradaSegura);
  };

  // Filtrado de lotes (por especie o estado)
  const desembarquesFiltrados = desembarques.filter((lote) => {
    const busqueda = filtroTexto.toLowerCase();
    return (
      lote.especie.toLowerCase().includes(busqueda) ||
      lote.estado.toLowerCase().includes(busqueda)
    );
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Panel de Control de Desembarques</h1>
      <h2>Pesquera Talcahuano Sur SpA</h2>

      {/* R5: Campo para filtrar */}
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="filtro">Filtrar por especie o estado: </label>
        <input 
          id="filtro"
          type="text" 
          value={filtroTexto} 
          onChange={handleFiltroChange} 
          placeholder="Ej: Jurel, Procesado..."
        />
      </div>

      {/* Manejo de estados de carga y error */}
      {loading && <p>Cargando información del servidor...</p>}
      {error && <p style={{ color: 'red' }}>Error al obtener datos: {error}</p>}
      
      {!loading && !error && (
        <ListaDesembarques 
          desembarques={desembarquesFiltrados} 
          prioritarios={prioritarios} 
          togglePrioridad={togglePrioridad} 
        />
      )}
    </div>
  );
}

export default App;