import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CampoFormulario from './CampoFormulario';
import LogoApp from './LogoApp';
import Boton from './Boton';

const FormularioRegistro = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nit, setNit] = useState('');
  const [empresa, setEmpresa] = useState('');
  const navigate = useNavigate();

  const handleRegistro = (e) => {
    e.preventDefault();
    if (nombre !== '' && email !== '' && password !== '') {
      alert('¡Registro exitoso!');
      navigate('/login');
    } else {
      alert('Error: todos los campos son obligatorios');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Registro</h1>
        <LogoApp />

        <form onSubmit={handleRegistro}>
          <CampoFormulario
            label="Nombre Completo"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Juan Pérez"
          />
          <CampoFormulario
            label="Correo Electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="juan@correo.com"
          />
          <CampoFormulario
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingresa la contraseña"
          />
          <CampoFormulario
            label="Nit Empresa"
            type="text"
            value={nit}
            onChange={(e) => setNit(e.target.value)}
            placeholder="Ingresa el nit de la empresa"
          />
          <CampoFormulario
            label="Nombre Empresa"
            type="text"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
            placeholder="Ingresa el nombre de la empresa"
          />
          <Boton texto="Guardar Usuario" type="submit" />
        </form>

        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          ¿Ya tienes una cuenta? <Link to="/login">Volver a Login</Link>
        </p>
      </div>
    </div>
  );
};

export default FormularioRegistro;
