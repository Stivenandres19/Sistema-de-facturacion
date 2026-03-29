import { Link } from 'react-router-dom';

const Navbar = ({ mostrarRegistro, mostrarLogin, mostrarCerrarSesion }) => {
  return (
    <nav className="navbar">
      {/* Logo y nombre de la aplicacion*/}
      <Link to="/home" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src="/logoblanco.png" alt="Logo InvoiceKali" style={{ width: '40px', height: '40px' }} />
        <h2>InvoiceKali</h2>
      </Link>

      {/* Enlaces según la página */}
      <div>
        {mostrarRegistro && (
          <Link to="/register" style={{ marginLeft: '20px' }}>Regístrate</Link>
        )}
        {mostrarLogin && (
          <Link to="/login" style={{ marginLeft: '20px' }}>¿Ya tienes cuenta? Inicia sesión</Link>
        )}
        {mostrarCerrarSesion && (
          <>
            <span>Bienvenido admin</span>
            <Link to="/login" style={{ marginLeft: '20px' }}>Cerrar Sesión</Link>
            <Link to="/home" style={{ marginLeft: '20px' }}>Inicio</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
