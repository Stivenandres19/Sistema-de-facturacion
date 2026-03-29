import Navbar from '../components/Navbar';
import FilaFactura from '../components/FilaFactura';
import TarjetaEstadistica from '../components/TarjetaEstadistica';
import Boton from '../components/Boton';

const Home = () => {
  const facturas = [
    { id: 101, cliente: 'Empresa ABC', monto: 1500.00, estado: 'Pendiente' },
    { id: 102, cliente: 'Tienda XYZ', monto: 3250.50, estado: 'Pagada' },
    { id: 103, cliente: 'Servicios Múltiples', monto: 800.00, estado: 'Pendiente' },
  ];
  return (
    <div>
      <Navbar mostrarCerrarSesion />

      <div className="dashboard-container">
        <h1 style={{ marginBottom: '20px' }}>Panel de Control</h1>

        {/* Tarjetas de estadísticas */}
        <div className="stats-grid">
          <TarjetaEstadistica titulo="Facturas Creadas" valor="150" />
          <TarjetaEstadistica titulo="Clientes Activos" valor="24" />
          <TarjetaEstadistica titulo="Ingresos del Mes" valor="$5,550.50" />
        </div>

        {/* Tabla de facturas */}
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '5px', border: '1px solid #ddd' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <h2>Últimas Facturas</h2>
            <Boton texto="Crear Factura" estilo={{ width: '150px', marginTop: '0' }} />
          </div>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Monto ($)</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {facturas.map((f) => (
                <FilaFactura key={f.id} factura={f} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
