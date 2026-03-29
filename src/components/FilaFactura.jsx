const FilaFactura = ({ factura }) => {
  const colorEstado = factura.estado === 'Pagada' ? 'green' : 'orange';

  return (
    <tr>
      <td>FACT-{factura.id}</td>
      <td>{factura.cliente}</td>
      <td>${factura.monto}</td>
      <td style={{ color: colorEstado, fontWeight: 'bold' }}>
        {factura.estado}
      </td>
      <td>
        <button style={{ padding: '5px', cursor: 'pointer', marginRight: '5px' }}>Ver</button>
        <button style={{ padding: '5px', cursor: 'pointer' }}>Editar</button>
      </td>
    </tr>
  );
};

export default FilaFactura;
