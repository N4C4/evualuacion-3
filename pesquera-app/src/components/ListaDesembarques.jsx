import { FilaDesembarque } from './FilaDesembarque';

// Componente que recibe la lista y coordina el renderizado
export const ListaDesembarques = ({ desembarques, prioritarios, togglePrioridad }) => {
  if (desembarques.length === 0) {
    return <p>No se encontraron lotes que coincidan con la búsqueda.</p>;
  }

  return (
    <table border="1" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Especie</th>
          <th>Embarcación</th>
          <th>Fecha</th>
          <th>Kilos</th>
          <th>Estado</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        {desembarques.map((lote) => (
          <FilaDesembarque 
            key={lote.id} 
            lote={lote} 
            esPrioritario={prioritarios.includes(lote.id)}
            togglePrioridad={togglePrioridad}
          />
        ))}
      </tbody>
    </table>
  );
};