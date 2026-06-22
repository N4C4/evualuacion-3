// Componente para renderizar individualmente cada fila
export const FilaDesembarque = ({ lote, esPrioritario, togglePrioridad }) => {
  return (
    <tr>
      <td>{lote.id}</td>
      <td>{lote.especie}</td>
      <td>{lote.embarcacion}</td>
      <td>{lote.fecha}</td>
      <td>{lote.kilos}</td>
      <td>{lote.estado}</td>
      <td>
        <button 
          onClick={() => togglePrioridad(lote.id)}
          style={{
            backgroundColor: esPrioritario ? '#ff4d4d' : '#4CAF50',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            cursor: 'pointer',
            borderRadius: '4px'
          }}
        >
          {esPrioritario ? 'Quitar Prioridad' : 'Marcar Prioritario'}
        </button>
      </td>
    </tr>
  );
};