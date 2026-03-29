import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CampoFormulario from './CampoFormulario';
import LogoApp from './LogoApp';
import MensajeError from './MensajeError';
import Boton from './Boton';

const FormularioLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === '' || password === '') {
      setError('Por favor, ingresa tu correo y contraseña.');
      return;
    }
    navigate('/home');
  };

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Iniciar Sesión</h2>
        <LogoApp />
        <MensajeError mensaje={error} />

        <form onSubmit={handleLogin}>
          <CampoFormulario
            label="Correo Electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@correo.com"
          />
          <CampoFormulario
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
          />
          <Boton texto="Entrar" type="submit" />
        </form>

        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          ¿No estás registrado? <Link to="/register">Crear cuenta</Link>
        </p>
      </div>
    </div>
  );
};

export default FormularioLogin;
